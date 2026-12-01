[CmdletBinding()]
param([switch] $Execute)

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'
$helper = 'C:/Users/DaveMcLean/.codex/skills/forecast-task-manager/scripts/invoke-forecast-api.ps1'
$taskNumbers = 27207..27214

function Read-Forecast([string] $ApiPath) {
    $raw = & $helper -Method GET -Path $ApiPath
    if (-not [string]::IsNullOrWhiteSpace(($raw -join ''))) {
        $raw | ConvertFrom-Json
    }
}

$projects = @(Read-Forecast '/v1/projects' | Where-Object { $_.company_project_id -eq 544 -and $_.custom_project_id -ceq 'P544' })
if ($projects.Count -ne 1 -or -not $projects[0].use_sub_tasks) {
    throw 'P544 did not resolve to exactly one project that supports subtasks.'
}
$project = $projects[0]
$source = Read-Forecast '/v3/tasks/company_task_id/25373'
$target = Read-Forecast '/v3/tasks/company_task_id/25374'
if ($source.project_id -ne $project.id -or $target.project_id -ne $project.id -or
    $source.company_task_id -ne 25373 -or $target.company_task_id -ne 25374) {
    throw 'The intended source or destination does not belong to P544.'
}

$tasks = @(
    foreach ($number in $taskNumbers) {
        $record = Read-Forecast "/v3/tasks/company_task_id/$number"
        $planId = 'IMP-{0:00}' -f ($number - $taskNumbers[0] + 1)
        $marker = "ADR-141 / $planId"
        if ($record.company_task_id -ne $number -or $record.project_id -ne $project.id -or
            -not ([string] $record.description).Contains($marker) -or
            $record.parent_task_id -notin @($source.id, $target.id)) {
            throw "T$number is outside the verified ADR-141 move scope."
        }
        $record
    }
)

if (-not $Execute) {
    [pscustomobject]@{
        project = $project.custom_project_id
        source = "T$($source.company_task_id) $($source.title)"
        destination = "T$($target.company_task_id) $($target.title)"
        countToMove = @($tasks | Where-Object parent_task_id -eq $source.id).Count
        tasks = @($tasks | Select-Object company_task_id,title,parent_task_id,workflow_column)
    } | ConvertTo-Json -Depth 6
    exit
}

$folder = (Resolve-Path -LiteralPath $PSScriptRoot).Path
$payloadPath = Join-Path $folder ([guid]::NewGuid().ToString() + '.forecast-parent.json')
try {
    @{ parent_task_id = [int] $target.id } | ConvertTo-Json -Compress |
        Set-Content -LiteralPath $payloadPath -Encoding utf8NoBOM
    foreach ($task in $tasks) {
        $action = 'already at destination'
        if ($task.parent_task_id -eq $source.id) {
            $null = & $helper -Method PUT -Path "/v3/tasks/$($task.id)" -BodyPath $payloadPath -Execute
            $action = 'moved'
        }
        $after = Read-Forecast "/v3/tasks/$($task.id)"
        if ($after.company_task_id -ne $task.company_task_id -or $after.project_id -ne $project.id -or
            $after.parent_task_id -ne $target.id -or $after.title -cne $task.title -or
            $after.description -cne $task.description -or $after.workflow_column -ne $task.workflow_column) {
            throw "The verified parent, title, description, or workflow status differs for T$($task.company_task_id)."
        }
        [pscustomobject]@{ task = "T$($task.company_task_id)"; parent = 'T25374'; action = $action } |
            ConvertTo-Json -Compress
    }
    $oldChildren = @(Read-Forecast "/v3/tasks/$($source.id)/children" | Where-Object { $_.company_task_id -in $taskNumbers })
    $newChildren = @(Read-Forecast "/v3/tasks/$($target.id)/children" | Where-Object { $_.company_task_id -in $taskNumbers })
    if ($oldChildren.Count -ne 0 -or (($newChildren.company_task_id | Sort-Object) -join ',') -cne ($taskNumbers -join ',')) {
        throw 'The two parent task lists do not show all eight ADR-141 tasks at the destination.'
    }
    "Verified $($newChildren.Count) ADR-141 subtasks under T25374."
}
finally {
    if ((Test-Path -LiteralPath $payloadPath -PathType Leaf) -and
        ([System.IO.Path]::GetDirectoryName((Resolve-Path -LiteralPath $payloadPath).Path) -eq $folder)) {
        Remove-Item -LiteralPath $payloadPath
    }
}
