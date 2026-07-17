$port = 3003
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$port/")
$listener.Start()
Write-Host "Server running at http://localhost:$port/"
Write-Host "Open: http://localhost:$port/"

$root = Split-Path -Parent $MyInvocation.MyCommand.Path

try {
    while ($listener.IsListening) {
        $context = $listener.GetContext()
        $request = $context.Request
        $response = $context.Response

        $urlPath = $request.Url.LocalPath
        if ($urlPath -eq "/" -or $urlPath -eq "") { $urlPath = "/index.html" }
        if ($urlPath.EndsWith("/")) { $urlPath = $urlPath + "index.html" }

        $urlPath = $urlPath.TrimStart("/").Replace("/", "\")
        $filePath = [System.IO.Path]::GetFullPath([System.IO.Path]::Combine($root, $urlPath))

        # Ensure we stay within root folder for security
        if (-not $filePath.StartsWith($root)) {
            $response.StatusCode = 403; $response.Close(); continue
        }

        $ext = [System.IO.Path]::GetExtension($filePath).ToLower()
        $mimeType = switch ($ext) {
            ".html" { "text/html; charset=utf-8" }
            ".css"  { "text/css" }
            ".js"   { "text/javascript" }
            ".jpg"  { "image/jpeg" }
            ".jpeg" { "image/jpeg" }
            ".png"  { "image/png" }
            ".svg"  { "image/svg+xml" }
            default { "application/octet-stream" }
        }

        if (Test-Path $filePath -PathType Leaf) {
            $bytes = [System.IO.File]::ReadAllBytes($filePath)
            $response.ContentType = $mimeType
            $response.ContentLength64 = $bytes.Length
            # Prevent caching in dev or add standard cache control
            $response.Headers.Add("Cache-Control", "no-cache, no-store, must-revalidate")
            $response.OutputStream.Write($bytes, 0, $bytes.Length)
        } else {
            $response.StatusCode = 404
            $body = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found: $urlPath")
            $response.ContentLength64 = $body.Length
            $response.OutputStream.Write($body, 0, $body.Length)
        }
        $response.Close()
    }
} catch { Write-Error $_ } finally { $listener.Stop() }
