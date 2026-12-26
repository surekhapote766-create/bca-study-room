param(
  [string]$Source = (Join-Path $PSScriptRoot '..\..\outputs')
)
$ErrorActionPreference = 'Stop'
$sourceRoot = (Resolve-Path -LiteralPath $Source).Path
$repoRoot = (Resolve-Path -LiteralPath (Join-Path $PSScriptRoot '..')).Path
$library = Join-Path $repoRoot 'library'
$courses = @{
  'Computer Essentials' = 'computer'
  'Problem Solving and Algorithmic Thinking' = 'problem'
  'Principles of Management' = 'management'
  'Communicative English' = 'english'
  'Mathematics' = 'math'
}
$index = @{}
foreach ($course in $courses.Keys) {
  $coursePath = Join-Path $sourceRoot $course
  if (-not (Test-Path -LiteralPath $coursePath -PathType Container)) { continue }
  foreach ($week in 2..6) {
    $weekPath = Join-Path $coursePath ("Week " + $week)
    if (-not (Test-Path -LiteralPath $weekPath -PathType Container)) { continue }
    $files = Get-ChildItem -LiteralPath $weekPath -File | Where-Object { $_.Extension -in '.pdf', '.pptx' }
    if (-not $files) { continue }
    $id = $courses[$course]
    $target = Join-Path $library ("$id\week-$week")
    New-Item -ItemType Directory -Force -Path $target | Out-Null
    $entries = @()
    foreach ($file in $files) {
      Copy-Item -LiteralPath $file.FullName -Destination (Join-Path $target $file.Name) -Force
      $entries += @{ name = $file.Name; url = "library/$id/week-$week/" + [uri]::EscapeDataString($file.Name) }
    }
    $index["$id/$week"] = @($entries)
  }
}
New-Item -ItemType Directory -Force -Path $library | Out-Null
$json = ConvertTo-Json -InputObject $index -Depth 8
[System.IO.File]::WriteAllText((Join-Path $library 'index.js'), ("window.LOCAL_LIBRARY = " + $json + ";"), [System.Text.UTF8Encoding]::new($false))
Write-Output ("Imported " + $index.Count + " subject weeks into the private local library.")
