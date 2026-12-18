param(
    [switch]$NoBrowser
)

$root = $PSScriptRoot
$listener = $null
$activePort = $null

foreach ($p in 8090..8099) {
    $tryListener = New-Object System.Net.HttpListener
    $tryListener.Prefixes.Add("http://127.0.0.1:$p/")
    try {
        $tryListener.Start()
        $listener = $tryListener
        $activePort = $p
        break
    } catch {
        $tryListener.Close()
    }
}

if (-not $listener) {
    Write-Error "Could not start local server on ports 8090-8099."
    exit 1
}

$url = "http://127.0.0.1:$activePort/"
Write-Host "Serving $root at $url" -ForegroundColor Green
Write-Host "Press Ctrl+C to stop the server." -ForegroundColor Yellow

if (-not $NoBrowser) {
    Start-Process $url
}

$mimeTypes = @{
    ".html" = "text/html; charset=utf-8"
    ".css"  = "text/css; charset=utf-8"
    ".js"   = "application/javascript; charset=utf-8"
    ".png"  = "image/png"
    ".jpg"  = "image/jpeg"
    ".jpeg" = "image/jpeg"
    ".svg"  = "image/svg+xml"
    ".pdf"  = "application/pdf"
}

try {
    while ($listener.IsListening) {
        $ctx = $listener.GetContext()
        $relPath = $ctx.Request.Url.AbsolutePath.TrimStart('/')
        if ([string]::IsNullOrEmpty($relPath)) { $relPath = "index.html" }
        $relPath = $relPath -replace '/', '\'
        $filePath = Join-Path $root $relPath

        if ((Test-Path $filePath) -and -not (Get-Item $filePath).PSIsContainer) {
            $ext = [System.IO.Path]::GetExtension($filePath).ToLower()
            $ctx.Response.ContentType = if ($mimeTypes.ContainsKey($ext)) { $mimeTypes[$ext] } else { "application/octet-stream" }
            $bytes = [System.IO.File]::ReadAllBytes($filePath)
            $ctx.Response.ContentLength64 = $bytes.Length
            $ctx.Response.OutputStream.Write($bytes, 0, $bytes.Length)
        } else {
            $ctx.Response.StatusCode = 404
        }
        $ctx.Response.Close()
    }
} finally {
    $listener.Stop()
    $listener.Close()
}
