param(
    [Parameter(Mandatory)]
    [ValidatePattern('^T[0-9]+$')]
    [string] $ParentTask,
    [switch] $Execute
)

$ErrorActionPreference = 'Stop'
Set-StrictMode -Version Latest
$helper = 'C:/Users/DaveMcLean/.codex/skills/forecast-task-manager/scripts/invoke-forecast-api.ps1'
$planPath = Join-Path $PSScriptRoot '../docs/phase 2/supplier-relationship-management/solution_specification/object_model/implementation-plan.json'
$plan = Get-Content -Raw -LiteralPath $planPath | ConvertFrom-Json
$projectId = 594236

function Read-Forecast([string] $ApiPath) {
    $raw = & $helper -Method GET -Path $ApiPath
    if (-not [string]::IsNullOrWhiteSpace(($raw -join ''))) {
        $raw | ConvertFrom-Json
    }
}

function ConvertTo-DescriptionHtml($Task, $Previous) {
    $body = [System.Collections.Generic.List[string]]::new()
    function Add-DescriptionSection([string] $Name, [string[]] $Lines) {
        if ($Lines.Count -eq 0) { return }
        $escaped = $Lines | ForEach-Object { [System.Net.WebUtility]::HtmlEncode($_) }
        $body.Add('<strong>' + [System.Net.WebUtility]::HtmlEncode($Name) + '</strong><br/>' + ($escaped -join '<br/>'))
    }
    Add-DescriptionSection 'Source' @("ADR-141 / $($Task.id) — SRM Supplier Profile implementation plan")
    Add-DescriptionSection 'Objective' @($Task.objective)
    Add-DescriptionSection 'Scope' @($Task.scope)
    Add-DescriptionSection 'Deliverable' @($Task.deliverable)
    Add-DescriptionSection 'Work needed first' @(
        if ($Task.prerequisites.Count -eq 0) { 'None' }
        foreach ($prerequisite in $Task.predecessorOutputs) {
            $prior = $Previous[[string] $prerequisite.id]
            if ($null -eq $prior) { throw "Predecessor must be resolved before $($Task.id)." }
            "T$($prior.company_task_id) ($($prerequisite.id)) — $($prerequisite.description)"
        }
    )
    Add-DescriptionSection 'Fields and features to set up' @(
        foreach ($row in $Task.configurationRows) { "$($row[0]) — $($row[1])" }
    )
    Add-DescriptionSection 'Changes to the existing setup' @(
        foreach ($change in $Task.modifications) { "$($change.element) — $($change.change)" }
    )
    $stepNumber = 0
    Add-DescriptionSection 'Build instructions' @(
        foreach ($step in $Task.steps) { $stepNumber++; "$stepNumber. $step" }
    )
    Add-DescriptionSection 'How to check the result' @($Task.accept | ForEach-Object { "- $_" })
    Add-DescriptionSection 'What is waiting' @($Task.blockedStatus)
    Add-DescriptionSection 'Information needed' @(
        foreach ($input in $Task.suppliedInputDescriptions) { "$($input.id) — $($input.description)" }
    )
    if ($Task.assumptions -ne 'None') { Add-DescriptionSection 'Assumptions and open questions' @($Task.assumptions) }
    Add-DescriptionSection 'Recommended roles' @("Implementer — $($Task.implementer)","Reviewer — $($Task.reviewer)")
    return '<div>' + ($body -join '<br/><br/>') + '</div>'
}

$parent = Read-Forecast ('/v3/tasks/company_task_id/' + $ParentTask.Substring(1))
if ($parent.project_id -ne $projectId -or "T$($parent.company_task_id)" -cne $ParentTask) { throw 'The parent does not belong to verified project P544.' }
$childrenPath = "/v3/tasks/$($parent.id)/children"
$children = @(Read-Forecast $childrenPath)
$expectedIds = @('IMP-01','IMP-02','IMP-03','IMP-04','IMP-05','IMP-06','IMP-07','IMP-08')
if (($plan.tasks.id -join ',') -cne ($expectedIds -join ',')) { throw 'Expected the eight ADR-141 build tasks only.' }
$graph = @($plan.tasks | ForEach-Object { $task = $_; foreach ($pre in $task.prerequisites) { "$pre>$($task.id)" } })
if (($graph -join ',') -cne 'IMP-03>IMP-04,IMP-01>IMP-06,IMP-02>IMP-06,IMP-04>IMP-06,IMP-06>IMP-07,IMP-05>IMP-08') {
    throw 'Plan dependencies differ from the expected six relationships.'
}

function Find-Child($Task, $Records) {
    $marker = "ADR-141 / $($Task.id)"
    return @($Records | Where-Object { $null -ne $_ -and ($_.title -ceq "[$marker] $($Task.title)" -or ([string] $_.description).Contains($marker)) })
}

if (-not $Execute) {
    [pscustomobject]@{
        project = 'P544'
        parent = $ParentTask
        parentTitle = $parent.title
        tasks = @($plan.tasks | ForEach-Object {
            [pscustomobject]@{ id = $_.id; title = $_.title; prerequisites = $_.prerequisites; matches = @(Find-Child $_ $children).Count }
        })
    } | ConvertTo-Json -Depth 7
    exit 0
}

$results = @{}
$payloadFolder = (Resolve-Path -LiteralPath $PSScriptRoot).Path
foreach ($task in $plan.tasks) {
    $marker = "ADR-141 / $($task.id)"
    $title = "[$marker] $($task.title)"
    $description = ConvertTo-DescriptionHtml $task $results
    $matches = @(Find-Child $task $children)
    if ($matches.Count -gt 1) { throw "Duplicate matches for $marker. Stopped before further changes." }
    $operation = 'reused'
    if ($matches.Count -eq 1) {
        $actual = Read-Forecast "/v3/tasks/$($matches[0].id)"
    }
    else {
        $payloadPath = Join-Path $payloadFolder ([guid]::NewGuid().ToString() + '.forecast-adr141.json')
        try {
            @{project_id = $projectId; parent_task_id = [int] $parent.id; title = $title; description = $description} |
                ConvertTo-Json -Depth 5 | Set-Content -LiteralPath $payloadPath -Encoding utf8NoBOM
            $created = & $helper -Method POST -Path '/v3/tasks' -BodyPath $payloadPath -Execute | ConvertFrom-Json
            $operation = 'created'
            $actual = Read-Forecast "/v3/tasks/$($created.id)"
        }
        finally {
            if ((Test-Path -LiteralPath $payloadPath -PathType Leaf) -and
                ([System.IO.Path]::GetDirectoryName((Resolve-Path -LiteralPath $payloadPath).Path) -eq $payloadFolder)) {
                Remove-Item -LiteralPath $payloadPath
            }
        }
    }
    if ($actual.title -cne $title -or $actual.project_id -ne $projectId -or $actual.parent_task_id -ne $parent.id -or
        -not ([string] $actual.description).Contains($marker)) {
        throw "Task identity, description or parent failed verification for $marker."
    }
    foreach ($pre in $task.prerequisites) {
        if (-not ([string] $actual.description).Contains("T$($results[[string] $pre].company_task_id)")) {
            throw "Task description did not preserve predecessor $pre for $marker."
        }
    }
    $results[[string] $task.id] = $actual
    [pscustomobject]@{plan_id=$task.id; forecast_task="T$($actual.company_task_id)"; internal_id=$actual.id; operation=$operation} | ConvertTo-Json -Compress
}

$verified = @(Read-Forecast $childrenPath)
foreach ($task in $plan.tasks) {
    $matches = @(Find-Child $task $verified)
    if ($matches.Count -ne 1 -or $matches[0].id -ne $results[[string] $task.id].id) {
        throw "Subtask verification failed for $($task.id)."
    }
}
