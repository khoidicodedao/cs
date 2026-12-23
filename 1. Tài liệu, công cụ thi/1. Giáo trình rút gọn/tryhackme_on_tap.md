# Phòng TryHackMe ôn lại theo web "Ôn thi SOC/DFIR"

10/12/2026 · Harry Nguyen

Khôi đã làm các dạng này một lần, nên lần này **không làm lại cả phòng**. Mỗi phòng chỉ vào đúng task ghi bên dưới, gõ lại lệnh bằng tay (không copy), rồi đối chiếu với chương tương ứng trong web. Mục tiêu: thuộc lệnh và giải thích được "vì sao log này là dấu hiệu tấn công".

Tất cả link đã mở thử ngày 10/12/2026 và đều còn. Phòng ghi **(P)** cần gói Premium. Không có phòng nào riêng cho pfSense, nên phần pfSense tập bằng trình giả lập trong web.

## Cách ôn mỗi phòng (15–40 phút)

1. Đọc câu hỏi trước, tự viết lệnh ra giấy khi chưa nhìn hướng dẫn.
2. Chạy lệnh, sửa đến khi ra đáp án.
3. Ghi 1 dòng: "Event/trường nào → kết luận gì" vào sổ tay lệnh.
4. Mở chương tương ứng trong web, làm phần "Tự kiểm tra" và "Gõ lệnh".

## Thứ tự học gợi ý (7 buổi)

| Buổi | Trọng tâm | Phòng | Lý do |
| --- | --- | --- | --- |
| 1 | SPL (chương 8) | Splunk: Exploring SPL → Splunk: Data Manipulation → Investigating with Splunk | 10 câu SPL là chỗ mất 25 điểm ở Case 1 |
| 2 | Event ID Windows (chương 2) | Windows Event Logs → Sysmon → Windows Logging for SOC | Nền cho mọi câu AD và Employee-PC |
| 3 | AD (chương 3) | Attacking Kerberos → Lateral Movement and Pivoting → Persisting AD (DCSync) → Credentials Harvesting | DCSync, WMI, PsExec, PtH là phase 4–5 của đề |
| 4 | Web và Linux DMZ (chương 4, 13) | Detecting Web Attacks → Linux Logging for SOC → Disgruntled → Tardigrade | Phase 1–2: IP, SQLi, webshell, persistence |
| 5 | Mạng (chương 7, 10) | Snort → Snort Challenge - The Basics → Zeek Exercises → Carnage → Firewall Fundamentals | Viết rule Snort, đọc C2 beacon |
| 6 | Tổng hợp case (chương 11) | Benign → Incident Handling with Splunk → Tempest → Boogeyman 1 → MITRE | Luyện viết Timeline + IOC + MITRE như phòng thi |
| 7 | Phân tích động malware, săn IOC (chương 9b) | Sysinternals → Basic Dynamic Analysis → Core Windows Processes → MalBuster | Phần IOC có trọng số điểm cao; tập quy trình 30 phút cho đến khi làm không cần nhìn |

Còn thời gian thì làm thêm phòng ở mục "Phụ" của từng chương.

## Chương 8. Splunk SIEM (ưu tiên số 1)

| Phòng | Tập trung vào | Lệnh cần thuộc |
| --- | --- | --- |
| [Splunk: Exploring SPL](https://tryhackme.com/room/splunkexploringspl) | Các task filter, transform, `stats`/`chart`/`timechart` | `search`, `where`, `table`, `fields`, `dedup`, `sort -_time`, `rename`, `stats count by`, `top`, `rare` |
| [Splunk: Data Manipulation](https://tryhackme.com/room/splunkdatamanipulation) | Tách trường bằng `rex`, `eval` | `rex field=_raw "(?<ip>\d+\.\d+\.\d+\.\d+)"`, `eval`, `strftime(_time,"%F %T")`, `convert ctime()` |
| [Investigating with Splunk](https://tryhackme.com/room/investigatingwithsplunk) (P) | Tạo user, Run key, PowerShell -enc trên host | `index=main EventID=4720`, `EventID=13 TargetObject="*\\Run\\*"`, `EventID=4104` |
| [Incident Handling With Splunk](https://tryhackme.com/room/splunk201) (P) | Phần Reconnaissance, Exploitation, Installation, C2 (web bị tấn công) | `index=botsv1 sourcetype=stream:http dest_ip=X | stats count by src_ip`, `http_method=POST form_data=*username*`, `sourcetype=suricata` |
| [Benign](https://tryhackme.com/room/benign) (P) | Process lạ, LOLBin tải payload | `index=win_eventlogs | stats count by UserName`, `ProcessName=*certutil*`, `CommandLine=*http*` |
| [PS Eclipse](https://tryhackme.com/room/posheclipse) | PowerShell tải file, ransomware trên host | `EventCode=1 Image=*powershell* CommandLine=*-enc*`, `EventCode=3`, `EventCode=11` |
| Phụ: [Splunk: The Basics](https://tryhackme.com/room/splunk101) (P) | Chỉ Task 4–5 nếu quên giao diện | `index=* | stats min(_time) max(_time) by index` (S1 trong web) |

Quy tắc phải hiểu: luôn bắt đầu bằng kiểm kê index và khung giờ (S1), lọc theo khung giờ tấn công trước khi tìm, kết thúc bằng `table _time src dest user ...` để chép thẳng vào Timeline.

## Chương 2. Windows Endpoint và Event ID

| Phòng | Tập trung vào | Lệnh/Event cần thuộc |
| --- | --- | --- |
| [Windows Event Logs](https://tryhackme.com/room/windowseventlogs) | Task wevtutil, Get-WinEvent, XPath | `wevtutil qe Security /q:"*[System[(EventID=4624)]]" /c:5 /f:text`, `Get-WinEvent -FilterHashtable @{LogName='Security';Id=4625}`, `-FilterXPath` |
| [Sysmon](https://tryhackme.com/room/sysmon) | Task Hunting Metasploit, Mimikatz, Persistence, Evasion | Sysmon 1 (process), 3 (network), 7 (DLL load), 8, 10 (truy cập lsass), 11 (file), 13 (registry), 22 (DNS) |
| [Windows Logging for SOC](https://tryhackme.com/room/windowsloggingforsoc) | Logon Type, tạo user/nhóm, xóa log | 4624/4625 + Logon Type 2/3/5/10, 4720, 4732, 4728, 1102, 4688, 7045, 4698 |
| [Tempest](https://tryhackme.com/room/tempestincident) | Chuỗi đầy đủ: tải file → C2 → leo quyền; đọc Sysmon bằng EvtxECmd/Timeline Explorer | Sysmon 1/3/22, lọc `ParentImage`, hash trong `Hashes` |
| Phụ: [Investigating Windows](https://tryhackme.com/room/investigatingwindows), [Retracted](https://tryhackme.com/room/retracted), [Windows Forensics 1](https://tryhackme.com/room/windowsforensics1) | Task scheduled, Run key, registry | `schtasks /query /fo LIST /v`, `reg query HKLM\...\Run` |

Quy tắc: 4624 Type 3 từ IP lạ ngay sau chuỗi 4625 = brute force thành công. Sysmon 10 với `TargetImage=lsass.exe` = dump credential. 7045/4697 = service mới (PsExec).

## Chương 3. Active Directory / DC

| Phòng | Tập trung vào | Lệnh/Event cần thuộc |
| --- | --- | --- |
| [Attacking Kerberos](https://tryhackme.com/room/attackingkerberos) | Kerberoasting, AS-REP roasting, Pass-the-Ticket | 4769 (Ticket Encryption 0x17 = RC4 → nghi Kerberoast), 4768 (Pre-Auth Type 0 → AS-REP roast) |
| [Lateral Movement and Pivoting](https://tryhackme.com/room/lateralmovementandpivoting) | Task PsExec, WinRM, sc, schtasks, WMI, Pass-the-Hash, port forwarding | 7045 (service PSEXESVC), 4698 (task), WmiPrvSE.exe là cha của cmd, 4624 Type 3 + NTLM (PtH), `netsh interface portproxy` |
| [Persisting Active Directory](https://tryhackme.com/room/persistingad) | Task DCSync và Golden Ticket | 4662 + GUID `1131f6aa-…`/`1131f6ad-…` (DS-Replication-Get-Changes) từ tài khoản không phải DC |
| [Credentials Harvesting](https://tryhackme.com/room/credharvesting) | LSASS dump, NTDS, DCSync | Sysmon 10 lsass, `procdump -ma lsass.exe`, `comsvcs.dll MiniDump` |
| [Zero Logon](https://tryhackme.com/room/zer0logon) | Chỉ đọc phần cơ chế | 4742 tài khoản máy DC bị đổi mật khẩu, 5805/5827 Netlogon |
| [Threat Hunting: Pivoting](https://tryhackme.com/room/threathuntingpivoting) và [Endgame](https://tryhackme.com/room/threathuntingendgame) | Săn lateral movement và hành động cuối trong SIEM | Truy vấn theo 4624 Type 3/10, 4662, 7045 |
| Phụ: [Exploiting Active Directory](https://tryhackme.com/room/exploitingad), [Active Directory Basics](https://tryhackme.com/room/winadbasics) | Ôn khái niệm ACL, delegation | |

Quy tắc DCSync phải nói được khi vấn đáp: Subject Account Name trong 4662 là ai xin replication; nếu không phải tài khoản máy DC (kết thúc bằng `$`) thì là DCSync.

## Chương 4 và 13. Linux Web DMZ, điều tra Linux

| Phòng | Tập trung vào | Lệnh cần thuộc |
| --- | --- | --- |
| [Detecting Web Attacks](https://tryhackme.com/room/detectingwebattacks) | SQLi, LFI, path traversal, upload webshell trong access log | `grep -Ei "union|select|%27|\.\./|etc/passwd" access.log`, `awk '{print $1}' access.log | sort | uniq -c | sort -nr`, lọc status 200 sau POST upload |
| [Juicy Details](https://tryhackme.com/room/juicydetails) | Đọc access.log, vsftpd.log, auth.log của một vụ tấn công | `cut -d' ' -f1,4,7,9`, `grep "200" | grep -i ftp` |
| [Linux Logging for SOC](https://tryhackme.com/room/linuxloggingforsoc) | auth.log, auditd | `grep "Failed password" /var/log/auth.log`, `ausearch -k <key>`, `aureport -x` |
| [Disgruntled](https://tryhackme.com/room/disgruntled) | sudo, user mới, cron, file ẩn | `cat /var/log/auth.log | grep -i sudo`, `crontab -l`, `ls -la /etc/cron*`, `find / -newermt "2026-..." -type f` |
| [Tardigrade](https://tryhackme.com/room/tardigrade) | Persistence Linux: .bashrc, cron, user ẩn, SSH key | `cat ~/.bashrc`, `cat /etc/passwd | awk -F: '$3==0'`, `cat ~/.ssh/authorized_keys` |
| [Linux Process Analysis](https://tryhackme.com/room/linuxprocessanalysis) | Process và kết nối lạ | `ps auxf`, `ss -tunap`, `lsof -i`, `ls -l /proc/<pid>/exe` |
| [Linux Privilege Escalation](https://tryhackme.com/room/linprivesc) | Task sudo và SUID (đổi góc nhìn sang người phòng thủ) | `sudo -l`, `find / -perm -4000 -type f 2>/dev/null` |
| Phụ: [Linux Forensics](https://tryhackme.com/room/linuxforensics), [Overpass 2 - Hacked](https://tryhackme.com/room/overpass2hacked), [Intro to Docker](https://tryhackme.com/room/introtodockerk8pdqk) | Overpass 2: đọc pcap backdoor SSH. Docker: `docker logs`, `docker exec` (log container ≠ log host) | `docker ps -a`, `docker logs <id>`, `md5sum` |

## Chương 5. Mail / Exchange

| Phòng | Tập trung vào | Cần thuộc |
| --- | --- | --- |
| [Phishing Analysis Fundamentals](https://tryhackme.com/room/phishingemails1tryoe) | Đọc header: Received, Return-Path, SPF/DKIM | Thứ tự đọc header từ dưới lên |
| [Snapped Phish-ing Line](https://tryhackme.com/room/snappedphishingline) | Lấy URL, file đính kèm, hash | `sha256sum`, trích URL từ .eml |
| [Boogeyman 1](https://tryhackme.com/room/boogeyman1) | Phishing → PowerShell → exfil DNS; dùng `jq` đọc log PowerShell và tshark | `jq '.ScriptBlockText'`, `tshark -r x.pcap -Y dns` |
| [Boogeyman 2](https://tryhackme.com/room/boogeyman2) | Macro trong Office, phân tích bộ nhớ | `olevba`, Volatility `pslist` |

Phần OWA spray, rule chuyển tiếp hộp thư và webshell .aspx không có phòng sát đề; ôn bằng web.

## Chương 6. VPN và Jump / Bastion

| Phòng | Tập trung vào |
| --- | --- |
| [Lateral Movement and Pivoting](https://tryhackme.com/room/lateralmovementandpivoting) | Task port forwarding/tunnelling (SSH -L/-R, socat) |
| [Wreath](https://tryhackme.com/room/wreath) | Chỉ phần Pivoting (chisel, sshuttle) |
| [Threat Hunting: Foothold](https://tryhackme.com/room/threathuntingfoothold) | Truy cập ban đầu qua dịch vụ từ xa |

Event cần thuộc: 4624 Type 10 (RDP), 4625 hàng loạt từ IP WAN, 4778/4779 (RDP kết nối lại/ngắt).

## Chương 7 và 10. Mạng, Snort/Suricata, tường lửa

| Phòng | Tập trung vào | Lệnh cần thuộc |
| --- | --- | --- |
| [Snort](https://tryhackme.com/room/snort) | Task viết rule và chạy đọc pcap | `snort -c local.rules -r traffic.pcap -A console -l .`, cấu trúc `alert tcp any any -> $HOME_NET 80 (msg:""; content:""; sid:1000001; rev:1;)` |
| [Snort Challenge - The Basics](https://tryhackme.com/room/snortchallenges1) | Viết rule cho HTTP, FTP, PNG, torrent, MS17-010 | `content`, `nocase`, `flow:to_server,established`, `dsize`, `pcre` |
| [Snort Challenge - Live Attacks](https://tryhackme.com/room/snortchallenges2) | Đổi alert → drop (chế độ IPS) | `drop tcp ...`, `snort -Q` |
| [Zeek](https://tryhackme.com/room/zeekbro) và [Zeek Exercises](https://tryhackme.com/room/zeekbroexercises) | DNS tunnel, phishing, Log4j | `zeek -C -r x.pcap`, `cat dns.log | zeek-cut query | sort | uniq -c`, `zeek-cut id.orig_h id.resp_h` |
| [Wireshark: Traffic Analysis](https://tryhackme.com/room/wiresharktrafficanalysis) | Nmap scan, tunneling DNS/ICMP, cleartext FTP | `tcp.flags.syn==1 && tcp.flags.ack==0`, `dns.qry.name.len > 15`, `ftp.request.command` |
| [Carnage](https://tryhackme.com/room/c2carnage) | Tải file macro, C2 Cobalt Strike, beacon | `http.request.method==GET`, lọc theo IP C2, Statistics → Conversations |
| [Firewall Fundamentals](https://tryhackme.com/room/firewallfundamentals) | Thứ tự rule, stateful, iptables/ufw | `iptables -A INPUT -s X -j DROP`, rule đầu tiên khớp thì dừng |
| Phụ: [Brim](https://tryhackme.com/room/brim), [Network Services](https://tryhackme.com/room/networkservices) (FTP anonymous) | | |

pfSense filterlog, Block Offenders và rule DMZ→LAN: không có phòng THM, tập bằng mục "pfSense" và "Snort trên pfSense" trong web.

## Chương 9. Malware triage

| Phòng | Tập trung vào | Lệnh |
| --- | --- | --- |
| [Intro to Malware Analysis](https://tryhackme.com/room/intromalwareanalysis) | Static: hash, strings, PE | `md5sum`, `sha256sum`, `strings -n 8`, `Get-FileHash` |
| [Yara](https://tryhackme.com/room/yara) | Viết rule Yara đơn giản | `rule x { strings: $a="..." condition: $a }`, `yara rule.yar file` |

## Chương 9b. Phân tích động nhanh bằng Sysinternals (săn IOC)

Phần IOC có trọng số cao hơn writeup, nên mục tiêu ở đây là **thu nhiều IOC nhất trong khoảng 30 phút**. Chỉ chạy mẫu trên máy lab cô lập (snapshot trước, không nối mạng thật).

### Phòng TryHackMe luyện phần này

| Phòng | Tập trung vào |
| --- | --- |
| [Sysinternals](https://tryhackme.com/room/btsysinternalssg) | Task Process Explorer, Process Monitor, Autoruns, TCPView, Sigcheck, Strings. Đây là phòng chính, làm lại toàn bộ các câu có lệnh. |
| [Basic Dynamic Analysis](https://tryhackme.com/room/basicdynamicanalysis) | Task ProcMon, API Logger/API Monitor, Process Explorer, Regshot: chạy mẫu thật và ghi lại file, registry, mạng |
| [Core Windows Processes](https://tryhackme.com/room/btwindowsinternals) | Cha/con hợp lệ của svchost, lsass, services. Thuộc để nhận ra process giả tên (svchost chạy từ `%TEMP%`, cha không phải services.exe) |
| [FlareVM: Arsenal of Tools](https://tryhackme.com/room/flarevmarsenaloftools) | Chọn đúng công cụ cho từng loại IOC |
| [MalBuster](https://tryhackme.com/room/malbuster) | Thực hành triage nhiều mẫu, lấy hash, strings, chữ ký |
| Phụ: [Basic Static Analysis](https://tryhackme.com/room/staticanalysis1), [Windows Internals](https://tryhackme.com/room/windowsinternals) | Strings, PE header, import; mutex/handle |

### Quy trình 30 phút trong phòng thi

| Phút | Bước | Lệnh / thao tác | IOC thu được |
| --- | --- | --- | --- |
| 0–3 | **Hash và chữ ký** mẫu trước khi chạy | `Get-FileHash .\mau.exe -Algorithm SHA256` (và `MD5`), `sigcheck64 -accepteula -a -h .\mau.exe` | MD5, SHA1, SHA256, tên file, đường dẫn, unsigned, compile time |
| 3–6 | **Strings** tìm C2 trước khi chạy | `strings64 -accepteula -n 6 mau.exe > s.txt` rồi `findstr /i "http :// .com .net .exe .dll .ps1 powershell cmd /c reg run schtasks \\pipe\\" s.txt` | URL, domain, IP, user-agent, tên file thả, named pipe, lệnh |
| 6–8 | **Baseline** Autoruns và mạng | `autorunsc64 -accepteula -a * -c -h -s -m > before.csv`, `tcpvcon64 -accepteula -a -c -n > net_before.csv` | (để so sánh) |
| 8–9 | **Bật Procmon** ghi ra file | `procmon64 /AcceptEula /Quiet /Minimized /BackingFile C:\lab\run.pml`. Mở Process Explorer và TCPView song song. | |
| 9–14 | **Chạy mẫu**, quan sát trực tiếp | Process Explorer: cây process, cột Verified Signer, Command Line. TCPView: dòng xanh mới, Remote Address/Port. | Process con, command line, PID, IP:port C2 |
| 14–15 | Dừng Procmon | `procmon64 /Terminate` | |
| 15–25 | **Lọc Procmon** (Ctrl+L) | Xem bảng lọc dưới đây. Dùng Tools → Process Tree, Network Summary, File Summary, Registry Summary để có danh sách nhanh. | File thả, Run key, service, task, C2 |
| 25–28 | **Sau khi chạy**: so sánh persistence và mạng | `autorunsc64 -accepteula -a * -c -h -s -m > after.csv` rồi `fc before.csv after.csv` (hoặc Autoruns GUI → File → Compare). `ipconfig /displaydns`, `Get-NetTCPConnection -State Established,SynSent \| select LocalPort,RemoteAddress,RemotePort,OwningProcess` | Run key, task, service, WMI, domain đã phân giải |
| 28–30 | **Hash mọi file thả** và mutex | `Get-FileHash <file thả>`; `handle64 -accepteula -a -p <PID> \| findstr /i "Mutant"`; Process Explorer → tiến trình → Strings → Memory | Hash file payload, mutex, C2 giải mã trong bộ nhớ |

### Bộ lọc Procmon cần thuộc

Luôn đặt trước: `Process Name is mau.exe → Include` (thêm các process con khi thấy trong Process Tree).

| Mục đích | Filter |
| --- | --- |
| C2 / mạng | `Operation is TCP Connect`, `Operation is UDP Send`, hoặc `Path contains :443` / `:8443` |
| Process con (cmd, powershell, rundll32) | `Operation is Process Create` → xem Detail là command line |
| File thả xuống | `Operation is WriteFile` và `Path contains \AppData\` hoặc `\Temp\` hoặc `\ProgramData\` |
| Run key | `Operation is RegSetValue` và `Path contains \CurrentVersion\Run` |
| Service | `Path contains \CurrentControlSet\Services\` và `Operation is RegCreateKey` |
| Scheduled task | `Path contains \Windows\System32\Tasks\` hoặc `Process Name is schtasks.exe` |
| Startup folder | `Path contains \Start Menu\Programs\Startup` |
| Tự xoá / đổi tên | `Operation is SetDispositionInformationFile` hoặc `SetRenameInformationFile` |

Đổi PML sang CSV để chép IOC: `procmon64 /OpenLog C:\lab\run.pml /SaveAs C:\lab\run.csv`.

### Checklist IOC: lấy ở đâu

| Loại IOC | Lấy bằng | Ghi vào báo cáo |
| --- | --- | --- |
| Hash mẫu và file thả (MD5 + SHA256) | `Get-FileHash`, `sigcheck64 -h` | Đủ cả 2 hash, đường dẫn đầy đủ (Case 1 người hạng cao nhất IOC nhờ có đủ hash) |
| Tên file, đường dẫn, file giả tên | Procmon WriteFile, Process Explorer (Image path) | Ví dụ `C:\Users\Public\svchost.exe` |
| IP, domain, port C2 | TCPView, Procmon TCP Connect, `ipconfig /displaydns`, strings | `IP:port`, domain, giao thức |
| URL tải payload, User-Agent | strings, Procmon command line, Process Explorer Strings (Memory) | URL đầy đủ |
| Command line | Process Explorer, Procmon Process Create, 4688 / Sysmon 1 | Nguyên văn, kể cả `-enc` (giải mã base64 nếu kịp) |
| Cây process cha/con | Procmon Process Tree, Process Explorer | Ví dụ `WINWORD → powershell → rundll32` |
| Registry Run key | Autoruns Compare, Procmon RegSetValue | Key + value + data |
| Scheduled task | Autoruns tab Scheduled Tasks, `schtasks /query /fo LIST /v` | Tên task, lệnh, trigger |
| Service | Autoruns tab Services, `sc qc <tên>`, Event 7045 | Tên service, ImagePath |
| WMI persistence | Autoruns tab WMI | Filter/Consumer |
| Mutex, named pipe | `handle64 -a -p PID`, strings | Tên mutex/pipe |
| DLL nạp lạ | `listdlls64 -u <PID>`, Process Explorer lower pane (DLL) | DLL unsigned, đường dẫn |
| Tài khoản tạo/thêm nhóm | `net user`, `net localgroup administrators`, 4720/4732 | Tên user |
| Thời điểm | Cột Time of Day trong Procmon (đổi sang UTC) | Đưa vào Timeline |

Mẹo lấy điểm: mỗi IOC ghi kèm **công cụ đã lấy** và **giờ UTC**, để giám khảo thấy đã xác minh. IOC lấy từ strings mà chưa thấy kết nối thật thì ghi "chưa xác minh khi chạy".

## Chương 11. Timeline, ATT&CK, báo cáo

| Phòng | Tập trung vào |
| --- | --- |
| [MITRE](https://tryhackme.com/room/mitre) | Task ATT&CK Navigator: tra nhanh ID như T1003.006 (DCSync), T1021.002 (SMB/PsExec), T1047 (WMI), T1505.003 (webshell) |
| [Tempest](https://tryhackme.com/room/tempestincident), [Benign](https://tryhackme.com/room/benign) (P) | Sau khi làm xong, tự viết Timeline 10–15 dòng UTC + IOC theo [mau_bao_cao.md](mau_bao_cao.md) |

## Ghi chú

Vài phòng hay được gợi ý (The Greenholt Phish, Conti, Splunk BOTS 2/3) mình không mở được bằng link đã biết, nên không đưa vào. Phần Hayabusa, CyberPanel, SNMP extend và chuỗi tấn công 1–3 chỉ có trong web.
