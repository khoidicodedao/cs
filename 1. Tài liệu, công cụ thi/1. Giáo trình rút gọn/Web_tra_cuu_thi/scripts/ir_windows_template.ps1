$ErrorActionPreference='SilentlyContinue'; $ProgressPreference='SilentlyContinue'; $FormatEnumerationLimit=-1
$ci=[Globalization.CultureInfo]::InvariantCulture
$F=[datetime]::SpecifyKind([datetime]::Parse('{{FROM}}',$ci),'Utc'); $T=[datetime]::SpecifyKind([datetime]::Parse('{{TO}}',$ci),'Utc')
$FLo=$F.ToLocalTime(); $TLo=$T.ToLocalTime(); $ATK='{{ATK}}'; $C2='{{C2}}'; $H=$env:COMPUTERNAME
$O="$env:PUBLIC\ir_$($H)_$((Get-Date).ToUniversalTime().ToString('MMdd_HHmm')).txt"
Start-Transcript -Path $O -Force | Out-Null
$TLx=New-Object System.Collections.ArrayList; $IOC=New-Object System.Collections.ArrayList
function S($t){Write-Host ("`n========== "+$t+" ==========") -ForegroundColor Cyan}
function U($d){if($d){([datetime]$d).ToUniversalTime().ToString('yyyy-MM-dd HH:mm:ss')}}
function InW($d){($d -ge $F) -and ($d -le $T)}
function P($o){if($o){$o | Format-Table -AutoSize -Wrap | Out-String -Width 400 | Write-Host}}
function ED($e){$x=[xml]$e.ToXml();$h=@{};foreach($d in $x.Event.EventData.Data){$h[[string]$d.Name]=[string]$d.'#text'};$h}
function EV($log,$ids,$max=5000){@(Get-WinEvent -FilterHashtable @{LogName=$log;Id=$ids;StartTime=$FLo;EndTime=$TLo} -MaxEvents $max -ErrorAction SilentlyContinue)}
function AddT($t,$src,$d){[void]$TLx.Add([pscustomobject]@{TimeUTC=(U $t);Host=$H;Source=$src;Detail=$d})}
function Line($t,$src,$m){Write-Host ("{0}  {1}  {2}" -f (U $t),$src,$m); AddT $t $src $m}
$rx='(?i)powershell|pwsh|cmd(\.exe)?"? /[cqk]|whoami|net1?(\.exe)? (user|group|localgroup|use)|nltest|dsquery|schtasks|wmic|certutil|bitsadmin|rundll32|regsvr32|mshta|psexe|\\ADMIN\$|\\C\$|-enc|Invoke-|DownloadString|DownloadFile|IEX|vssadmin|ntdsutil|mimikatz|sekurlsa|lsadump|procdump|comsvcs|reg(\.exe)? (save|add)|netdom|curl|wget|\.ps1|\\Temp\\|\\Public\\|ProgramData\\[^\\]+\.exe|sc(\.exe)? (create|config)|New-Service|Add-MpPreference|Set-MpPreference'

S 'HOST'
Write-Host "host=$H now_utc=$(U (Get-Date)) tz=$((Get-TimeZone).Id) window_utc=[$(U $F) -> $(U $T)] user=$env:USERDOMAIN\$env:USERNAME"
P (Get-NetIPAddress -AddressFamily IPv4 | Where-Object {$_.IPAddress -ne '127.0.0.1'} | Select-Object InterfaceAlias,IPAddress)
$isDC=((Get-CimInstance Win32_ComputerSystem).DomainRole -ge 4); Write-Host "DomainController=$isDC  Boot=$(U (Get-CimInstance Win32_OperatingSystem).LastBootUpTime)"

S 'USERS / ADMINS'
P (Get-LocalUser | Select-Object Name,Enabled,@{n='LastLogonUTC';e={U $_.LastLogon}},@{n='PwdSetUTC';e={U $_.PasswordLastSet}},Description)
P (Get-LocalGroupMember Administrators | Select-Object Name,ObjectClass,PrincipalSource)
if($isDC){
 Import-Module ActiveDirectory
 Write-Host '-- AD users created/changed in window'
 P (Get-ADUser -Filter * -Properties whenCreated,whenChanged,pwdLastSet | Where-Object {($_.whenCreated -ge $FLo) -or ($_.whenChanged -ge $FLo)} | Select-Object SamAccountName,Enabled,@{n='CreatedUTC';e={U $_.whenCreated}},@{n='ChangedUTC';e={U $_.whenChanged}},@{n='PwdSetUTC';e={U ([datetime]::FromFileTime($_.pwdLastSet))}})
 foreach($g in 'Domain Admins','Enterprise Admins','Administrators','Schema Admins','Backup Operators'){Write-Host "-- members of $g"; P (Get-ADGroupMember $g -Recursive | Select-Object SamAccountName,objectClass)}
 Write-Host '-- who has DCSync rights on domain root (non-default = suspicious)'
 $dn=(Get-ADDomain).DistinguishedName
 P ((Get-Acl "AD:\$dn").Access | Where-Object {"$($_.ObjectType)" -in '1131f6aa-9c07-11d1-f79f-00c04fc2dcd2','1131f6ad-9c07-11d1-f79f-00c04fc2dcd2','89e95b76-444d-4c62-991a-0facbeda640c'} | Select-Object IdentityReference,ObjectType,AccessControlType)
 P (Get-ADUser krbtgt -Properties pwdLastSet | Select-Object @{n='krbtgt_PwdSetUTC';e={U ([datetime]::FromFileTime($_.pwdLastSet))}})
}

S 'SCHEDULED TASKS (non-Microsoft)'
P (Get-ScheduledTask | Where-Object {$_.TaskPath -notlike '\Microsoft\*'} | ForEach-Object { $i=$_ | Get-ScheduledTaskInfo; [pscustomobject]@{Name=$_.TaskName;Path=$_.TaskPath;State=$_.State;Author=$_.Author;Registered=$_.Date;LastRunUTC=(U $i.LastRunTime);RunAs=$_.Principal.UserId;Action=(($_.Actions | ForEach-Object {"$($_.Execute) $($_.Arguments)"}) -join ' | ')} })
Write-Host '-- task files created/changed in window'
P (Get-ChildItem C:\Windows\System32\Tasks -Recurse -File -Force | Where-Object {(InW $_.CreationTimeUtc) -or (InW $_.LastWriteTimeUtc)} | Select-Object @{n='CreatedUTC';e={U $_.CreationTimeUtc}},FullName)

S 'SERVICES (unusual path or command)'
P (Get-CimInstance Win32_Service | Where-Object {$_.PathName -and (($_.PathName -notmatch '(?i)\\Windows\\System32\\|\\Windows\\SysWOW64\\|\\Program Files|\\Windows\\Microsoft\.NET\\|\\ProgramData\\Microsoft\\Windows Defender|\\Windows\\servicing\\') -or ($_.PathName -match '(?i)cmd(\.exe)? /c|powershell|%COMSPEC%|\\Temp\\|\\Users\\|\\ProgramData\\[^\\]+\.exe'))} | Select-Object Name,State,StartMode,StartName,PathName)

S 'AUTORUNS (Run keys, Winlogon, IFEO, Startup, WMI)'
$keys='HKLM:\Software\Microsoft\Windows\CurrentVersion\Run','HKLM:\Software\Microsoft\Windows\CurrentVersion\RunOnce','HKLM:\Software\WOW6432Node\Microsoft\Windows\CurrentVersion\Run','HKLM:\Software\Microsoft\Windows\CurrentVersion\Policies\Explorer\Run'
$keys+=@(Get-ChildItem Registry::HKEY_USERS | ForEach-Object {"Registry::$($_.Name)\Software\Microsoft\Windows\CurrentVersion\Run"; "Registry::$($_.Name)\Software\Microsoft\Windows\CurrentVersion\RunOnce"})
foreach($k in $keys){$p=Get-ItemProperty $k; if($p){$p.PSObject.Properties | Where-Object {$_.Name -notlike 'PS*'} | ForEach-Object {Write-Host "$k :: $($_.Name) = $($_.Value)"}}}
$w=Get-ItemProperty 'HKLM:\Software\Microsoft\Windows NT\CurrentVersion\Winlogon'; Write-Host "Winlogon Shell=$($w.Shell) | Userinit=$($w.Userinit)"
Get-ChildItem 'HKLM:\Software\Microsoft\Windows NT\CurrentVersion\Image File Execution Options' | ForEach-Object {$d=(Get-ItemProperty $_.PSPath).Debugger; if($d){Write-Host "IFEO $($_.PSChildName) Debugger=$d"}}
P (Get-ChildItem 'C:\ProgramData\Microsoft\Windows\Start Menu\Programs\StartUp','C:\Users\*\AppData\Roaming\Microsoft\Windows\Start Menu\Programs\Startup' -Force -File | Select-Object @{n='CreatedUTC';e={U $_.CreationTimeUtc}},FullName)
Write-Host '-- WMI subscriptions (SCM Event Log Filter is default)'
P (Get-CimInstance -Namespace root\subscription -ClassName __EventFilter | Select-Object Name,Query)
P (Get-CimInstance -Namespace root\subscription -ClassName CommandLineEventConsumer | Select-Object Name,CommandLineTemplate,ExecutablePath)
P (Get-CimInstance -Namespace root\subscription -ClassName ActiveScriptEventConsumer | Select-Object Name,ScriptText)

S 'PROCESSES (user-writable path or LOLBin)'
$pr=@(Get-CimInstance Win32_Process); $pn=@{}; foreach($x in $pr){$pn[[int]$x.ProcessId]=$x.Name}
P ($pr | Where-Object {($_.ExecutablePath -match '(?i)\\Temp\\|\\AppData\\|\\ProgramData\\|\\Users\\Public\\|\\PerfLogs\\|\\Downloads\\') -or ($_.Name -match '(?i)^(powershell|pwsh|cmd|wscript|cscript|mshta|rundll32|regsvr32|certutil|bitsadmin|nc|ncat|nc64|plink|socat|psexesvc|wmic)\.exe$')} | Select-Object ProcessId,@{n='Parent';e={"$($_.ParentProcessId) $($pn[[int]$_.ParentProcessId])"}},Name,@{n='StartUTC';e={U $_.CreationDate}},CommandLine)

S 'NETWORK'
P (Get-NetTCPConnection -State Established,Listen | Where-Object {$_.RemoteAddress -notin '127.0.0.1','::1'} | Select-Object State,LocalAddress,LocalPort,RemoteAddress,RemotePort,OwningProcess,@{n='Proc';e={$pn[[int]$_.OwningProcess]}} | Sort-Object State,RemoteAddress)
if($C2){Write-Host "-- connections to C2 $C2"; P (Get-NetTCPConnection | Where-Object {$_.RemoteAddress -eq $C2} | Select-Object State,RemotePort,OwningProcess,@{n='Proc';e={$pn[[int]$_.OwningProcess]}})}
P (Get-DnsClientCache | Select-Object Entry,Data -First 40)

S 'NEW/CHANGED FILES IN WINDOW (UTC)'
$noise='(?i)\\AppData\\Local\\(Microsoft|Packages|Google|Mozilla|Temp\\(chrome|msedge|Diagnostics))|\\INetCache\\|\\WinSxS\\|\\SoftwareDistribution\\|\\Windows Defender\\(Definition|Scans|Support)|\\assembly\\|\\WER\\|\\Microsoft\\Search\\|\\ServiceProfiles\\|\\Splunk(UniversalForwarder)?\\var\\|\\Microsoft\\(Network|Crypto|Diagnosis|Windows\\(Caches|AppRepository|DeviceSoftwareInstallationClient))|\\Package Cache\\|\\USOShared\\|\\regid\.'
$roots=@(@('C:\Users',$true),@('C:\ProgramData',$true),@('C:\Windows\Temp',$true),@('C:\Windows\Tasks',$true),@('C:\PerfLogs',$true),@('C:\inetpub',$true),@('C:\Temp',$true),@('C:\',$false),@('C:\Windows',$false),@('C:\Windows\System32',$false),@('C:\Windows\SysWOW64',$false),@('C:\Windows\System32\drivers',$false))
$nf=@(foreach($r in $roots){ if(Test-Path $r[0]){ Get-ChildItem -LiteralPath $r[0] -File -Force -Recurse:$r[1] -ErrorAction SilentlyContinue | Where-Object {($_.FullName -notmatch $noise) -and ((InW $_.CreationTimeUtc) -or (InW $_.LastWriteTimeUtc))} } }) | Sort-Object CreationTimeUtc
P ($nf | Select-Object -First 400 @{n='CreatedUTC';e={U $_.CreationTimeUtc}},@{n='ModifiedUTC';e={U $_.LastWriteTimeUtc}},Length,FullName)
$exe='(?i)\.(exe|dll|sys|scr|ps1|psm1|bat|cmd|vbs|vbe|js|jse|hta|wsf|lnk|jar|py|msi|zip|7z|rar|iso|php|aspx?|jsp|dmp|kirbi|ccache|txt|csv)$'
foreach($f in $nf){ if(($f.Name -match $exe) -and ($f.Length -gt 0) -and ($f.Length -lt 50MB)){ AddT $f.CreationTimeUtc 'file created' $f.FullName; [void]$IOC.Add([pscustomobject]@{Path=$f.FullName;Host=$H;MD5=(Get-FileHash -LiteralPath $f.FullName -Algorithm MD5).Hash.ToLower();SHA256=(Get-FileHash -LiteralPath $f.FullName -Algorithm SHA256).Hash.ToLower();CreatedUTC=(U $f.CreationTimeUtc);Size=$f.Length}) } }

S 'PREFETCH (program first/last run in window; often off on servers)'
$pf=@(Get-ChildItem C:\Windows\Prefetch\*.pf -Force | Where-Object {(InW $_.CreationTimeUtc) -or (InW $_.LastWriteTimeUtc)} | Sort-Object CreationTimeUtc)
P ($pf | Select-Object @{n='FirstRunUTC';e={U $_.CreationTimeUtc}},@{n='LastRunUTC';e={U $_.LastWriteTimeUtc}},Name)
foreach($p in $pf){AddT $p.CreationTimeUtc 'prefetch first run' ($p.Name -replace '-[0-9A-F]{8}\.pf$','')}

S 'POWERSHELL HISTORY (all users, last 60 lines)'
Get-ChildItem 'C:\Users\*\AppData\Roaming\Microsoft\Windows\PowerShell\PSReadLine\ConsoleHost_history.txt' -Force | ForEach-Object {Write-Host "--- $($_.FullName) (modified $(U $_.LastWriteTimeUtc) UTC)"; Get-Content -LiteralPath $_.FullName -Tail 60 | Write-Host}

S 'EVENT LOGS IN WINDOW'
Write-Host '-- 4625 failed logons (IP, user)'
$l=@(EV 'Security' 4625 30000 | ForEach-Object {$d=ED $_; [pscustomobject]@{T=$_.TimeCreated;IP=$d['IpAddress'];User=$d['TargetUserName']}})
P ($l | Group-Object IP,User | Sort-Object Count -Descending | Select-Object -First 20 Count,Name,@{n='FirstUTC';e={U ($_.Group | Sort-Object T | Select-Object -First 1).T}},@{n='LastUTC';e={U ($_.Group | Sort-Object T | Select-Object -Last 1).T}})
foreach($g in ($l | Group-Object IP)){ if($g.Count -ge 5){ $s=$g.Group | Sort-Object T; AddT $s[0].T 'Security 4625' "$($g.Count) failed logons from $($g.Name) ($(@($g.Group | Select-Object -ExpandProperty User -Unique).Count) users), last $(U $s[-1].T)" } }
Write-Host '-- 4624 logons type 3/10 (no machine accounts)'
$l=@(EV 'Security' 4624 30000 | ForEach-Object {$d=ED $_; if(($d['LogonType'] -in '3','10') -and ($d['TargetUserName'] -notmatch '\$$|^ANONYMOUS')){[pscustomobject]@{T=$_.TimeCreated;Type=$d['LogonType'];User="$($d['TargetDomainName'])\$($d['TargetUserName'])";IP=$d['IpAddress'];Auth=$d['AuthenticationPackageName'];LogonId=$d['TargetLogonId']}}})
P ($l | Group-Object Type,User,IP,Auth | Sort-Object Count -Descending | Select-Object -First 25 Count,Name,@{n='FirstUTC';e={U ($_.Group | Sort-Object T | Select-Object -First 1).T}})
foreach($g in ($l | Group-Object Type,User,IP)){ $f=$g.Group | Sort-Object T | Select-Object -First 1; AddT $f.T "4624 type $($f.Type)" "$($f.User) from $($f.IP) via $($f.Auth) (x$($g.Count), LogonId $($f.LogonId))" }
Write-Host '-- account / group changes'
foreach($x in (EV 'Security' 4720,4722,4724,4726,4728,4732,4738,4756)){$d=ED $x; Line $x.TimeCreated "Security $($x.Id)" "target=$($d['TargetUserName']) member=$($d['MemberName']) by=$($d['SubjectUserName'])"}
Write-Host '-- scheduled task / service created'
foreach($x in (EV 'Security' 4698,4702)){$d=ED $x; $c=[regex]::Match($d['TaskContent'],'<Command>(.*?)</Command>').Groups[1].Value; $a=[regex]::Match($d['TaskContent'],'<Arguments>(.*?)</Arguments>').Groups[1].Value; Line $x.TimeCreated "Security $($x.Id)" "task=$($d['TaskName']) cmd=$c $a by=$($d['SubjectUserName'])"}
foreach($x in (EV 'System' 7045)){$d=ED $x; Line $x.TimeCreated 'System 7045' "service=$($d['ServiceName']) path=$($d['ImagePath']) account=$($d['AccountName'])"}
foreach($x in (EV 'Security' 4697)){$d=ED $x; Line $x.TimeCreated 'Security 4697' "service=$($d['ServiceName']) path=$($d['ServiceFileName']) by=$($d['SubjectUserName'])"}
Write-Host '-- DCSync (4662 replication GUIDs, non-machine accounts)'
$l=@(EV 'Security' 4662 50000 | ForEach-Object {$d=ED $_; if(($d['Properties'] -match '1131f6aa|1131f6ad|89e95b76') -and ($d['SubjectUserName'] -notmatch '\$$')){[pscustomobject]@{T=$_.TimeCreated;User="$($d['SubjectDomainName'])\$($d['SubjectUserName'])";LogonId=$d['SubjectLogonId']}}})
foreach($g in ($l | Group-Object User)){ $s=$g.Group | Sort-Object T; Write-Host "$($g.Name): $($g.Count) events, first $(U $s[0].T), last $(U $s[-1].T), LogonId $($s[0].LogonId)"; AddT $s[0].T 'Security 4662 DCSync' "$($g.Name) replication rights x$($g.Count) (LogonId $($s[0].LogonId))" }
Write-Host '-- 4688 suspicious command lines'
foreach($x in (EV 'Security' 4688 40000)){$d=ED $x; if($d['CommandLine'] -match $rx){Line $x.TimeCreated 'Security 4688' "$($d['SubjectUserName']): $($d['ParentProcessName']) -> $($d['CommandLine'])"}}
Write-Host '-- log cleared'
foreach($x in (@(EV 'Security' 1102) + @(EV 'System' 104))){Line $x.TimeCreated "log cleared $($x.Id)" "$($x.LogName)"}
Write-Host '-- PowerShell 4104 suspicious script blocks'
foreach($x in (EV 'Microsoft-Windows-PowerShell/Operational' 4104 5000)){$d=ED $x; $sb=($d['ScriptBlockText'] -replace '\s+',' '); if(($sb -match $rx) -and ($sb -notmatch 'ConsoleHost_history|ir_\$\(\$H\)')){Line $x.TimeCreated 'PowerShell 4104' $sb.Substring(0,[Math]::Min(250,$sb.Length))}}
$sl='Microsoft-Windows-Sysmon/Operational'
if(Get-WinEvent -ListLog $sl){
 Write-Host '-- Sysmon 1 suspicious'
 foreach($x in (EV $sl 1 40000)){$d=ED $x; if($d['CommandLine'] -match $rx){Line $x.TimeCreated 'Sysmon 1' "$($d['User']): $($d['ParentImage']) -> $($d['CommandLine']) [$($d['Hashes'])]"}}
 Write-Host '-- Sysmon 3 outbound (public or C2)'
 $l=@(EV $sl 3 40000 | ForEach-Object {$d=ED $_; if(($d['DestinationIp'] -eq $C2) -or ($d['DestinationIp'] -notmatch '^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|127\.|::1|fe80|0:0)')){[pscustomobject]@{T=$_.TimeCreated;Img=$d['Image'];Dst="$($d['DestinationIp']):$($d['DestinationPort'])"}}})
 foreach($g in ($l | Group-Object Img,Dst)){ $s=$g.Group | Sort-Object T; Write-Host "$($g.Count)x $($g.Name) first $(U $s[0].T)"; AddT $s[0].T 'Sysmon 3' "$($g.Name) x$($g.Count)" }
 Write-Host '-- Sysmon 10 LSASS access'
 foreach($x in (EV $sl 10 20000)){$d=ED $x; if($d['TargetImage'] -match 'lsass\.exe$'){Line $x.TimeCreated 'Sysmon 10' "$($d['SourceImage']) -> lsass ($($d['GrantedAccess']))"}}
}
Write-Host '-- Defender detections'
P (Get-MpThreatDetection | Select-Object @{n='UTC';e={U $_.InitialDetectionTime}},ThreatID,ProcessName,@{n='Resources';e={$_.Resources -join '; '}})

S 'IOC_FILES (TSV) - Word: paste, select, Insert > Table > Convert Text to Table (Tabs)'
$IOC | ConvertTo-Csv -Delimiter "`t" -NoTypeInformation | ForEach-Object {$_ -replace '"',''} | Write-Host
S 'TIMELINE_CANDIDATES (TSV, UTC) - verify before pasting'
$TLx | Sort-Object TimeUTC | ConvertTo-Csv -Delimiter "`t" -NoTypeInformation | ForEach-Object {$_ -replace '"',''} | Write-Host
$IOC | Export-Csv "$env:PUBLIC\ir_$($H)_ioc.csv" -NoTypeInformation -Encoding UTF8
$TLx | Sort-Object TimeUTC | Export-Csv "$env:PUBLIC\ir_$($H)_timeline.csv" -NoTypeInformation -Encoding UTF8
Stop-Transcript | Out-Null
S 'DONE'; Write-Host "Saved: $O and ir_$($H)_ioc.csv / ir_$($H)_timeline.csv in $env:PUBLIC"
