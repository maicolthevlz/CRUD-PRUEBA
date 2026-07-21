[CmdletBinding()]
param(
    [Parameter(Mandatory = $true)]
    [ValidateNotNullOrEmpty()]
    [string]$ApiBaseUrl
)

$ErrorActionPreference = 'Stop'
$script:Failures = 0
$createdId = $null
$endpoint = $ApiBaseUrl.TrimEnd('/') + '/api/empleados'

function Invoke-ApiRequest {
    param([string]$Method, [string]$Uri, $Body)

    $parameters = @{ Method = $Method; Uri = $Uri; UseBasicParsing = $true }
    if ($null -ne $Body) {
        $parameters.ContentType = 'application/json; charset=utf-8'
        $parameters.Body = $Body | ConvertTo-Json -Depth 5
    }

    try {
        $response = Invoke-WebRequest @parameters
        return [pscustomobject]@{ Status = [int]$response.StatusCode; Body = $response.Content }
    }
    catch {
        if ($null -ne $_.Exception.Response) {
            $response = $_.Exception.Response
            $status = [int]$response.StatusCode
            $content = ''
            try {
                $reader = New-Object System.IO.StreamReader($response.GetResponseStream())
                $content = $reader.ReadToEnd()
                $reader.Dispose()
            } catch { }
            return [pscustomobject]@{ Status = $status; Body = $content }
        }
        throw
    }
}

function Assert-Status {
    param([string]$Test, [int]$Expected, $Response)
    $ok = $Response.Status -eq $Expected
    Write-Host ("{0} | esperado: {1} | real: {2} | {3}" -f $Test, $Expected, $Response.Status, $(if ($ok) { 'OK' } else { 'FALLO' }))
    if (-not $ok) { $script:Failures++ }
    return $ok
}

$token = [Guid]::NewGuid().ToString('N')
$newEmployee = @{
    nombre = "TEMP-SMOKE-$token"
    correo = "temp-$token@example.test"
    cargo = 'Temporal de verificacion'
    fechaIngreso = (Get-Date).ToString('yyyy-MM-dd')
}

try {
    $list = Invoke-ApiRequest GET $endpoint $null
    [void](Assert-Status 'GET lista' 200 $list)

    $created = Invoke-ApiRequest POST $endpoint $newEmployee
    if (Assert-Status 'POST valido' 201 $created) {
        $createdObject = $created.Body | ConvertFrom-Json
        $createdId = [int]$createdObject.id
        if ($createdId -le 0) { Write-Host 'POST no devolvio un Id valido'; $script:Failures++ }
    }

    if ($null -ne $createdId) {
        $byId = Invoke-ApiRequest GET "$endpoint/$createdId" $null
        if (Assert-Status 'GET por Id creado' 200 $byId) {
            $value = $byId.Body | ConvertFrom-Json
            if ($value.nombre -ne $newEmployee.nombre) { Write-Host 'GET no coincide con el registro creado'; $script:Failures++ }
        }

        $updatedEmployee = $newEmployee.Clone()
        $updatedEmployee.nombre = "TEMP-ACTUALIZADO-$token"
        $updatedEmployee.cargo = 'Temporal actualizado'
        $updated = Invoke-ApiRequest PUT "$endpoint/$createdId" $updatedEmployee
        if (Assert-Status 'PUT valido' 200 $updated) {
            $afterUpdate = Invoke-ApiRequest GET "$endpoint/$createdId" $null
            [void](Assert-Status 'GET confirma actualizacion' 200 $afterUpdate)
            if (($afterUpdate.Body | ConvertFrom-Json).nombre -ne $updatedEmployee.nombre) { Write-Host 'La persistencia del PUT no coincide'; $script:Failures++ }
        }
    }

    $invalidEmail = $newEmployee.Clone(); $invalidEmail.correo = 'correo-invalido'
    [void](Assert-Status 'POST email invalido' 400 (Invoke-ApiRequest POST $endpoint $invalidEmail))
    [void](Assert-Status 'POST campos faltantes' 400 (Invoke-ApiRequest POST $endpoint @{ correo = 'x@example.test' }))

    $missingId = 2147483647
    [void](Assert-Status 'GET inexistente' 404 (Invoke-ApiRequest GET "$endpoint/$missingId" $null))
    [void](Assert-Status 'PUT inexistente' 404 (Invoke-ApiRequest PUT "$endpoint/$missingId" $newEmployee))
    [void](Assert-Status 'DELETE inexistente' 404 (Invoke-ApiRequest DELETE "$endpoint/$missingId" $null))
}
catch {
    Write-Host "ERROR NO CONTROLADO: $($_.Exception.Message)"
    $script:Failures++
}
finally {
    if ($null -ne $createdId) {
        try {
            $deleted = Invoke-ApiRequest DELETE "$endpoint/$createdId" $null
            [void](Assert-Status 'DELETE temporal' 200 $deleted)
            $confirmDeleted = Invoke-ApiRequest GET "$endpoint/$createdId" $null
            [void](Assert-Status 'GET confirma eliminacion' 404 $confirmDeleted)
        }
        catch {
            Write-Host "FALLO AL LIMPIAR empleado temporal Id $createdId`: $($_.Exception.Message)"
            $script:Failures++
        }
    }
}

if ($script:Failures -gt 0) {
    Write-Host "Resultado: $($script:Failures) prueba(s) fallida(s)."
    exit 1
}

Write-Host 'Resultado: todas las pruebas pasaron y no quedaron datos temporales.'
exit 0
