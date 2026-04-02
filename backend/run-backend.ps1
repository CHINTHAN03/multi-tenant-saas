$port = 49132

Write-Host "Checking for any zombie processes holding port $port..."
$pidInfo = netstat -ano | Select-String ":$port "

if ($pidInfo) {
    # Extract the PID from the netstat output
    $processId = ($pidInfo -split '\s+')[-1]
    if ($processId -ne "0") {
        Write-Host "Found zombie process (PID: $processId) holding port $port. Terminating it..."
        Stop-Process -Id $processId -Force -ErrorAction SilentlyContinue
        Write-Host "Process terminated successfully."
    }
} else {
    Write-Host "Port $port is free."
}

Write-Host "Starting Spring Boot..."
.\mvnw.cmd spring-boot:run
