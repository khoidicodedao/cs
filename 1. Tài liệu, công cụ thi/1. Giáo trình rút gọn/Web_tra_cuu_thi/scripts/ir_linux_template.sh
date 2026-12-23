F="{{FROM}}"; T="{{TO}}"; W="{{WEBROOT}}"; ATK="{{ATK}}"; C2="{{C2}}"
FU="$F UTC"; TU="$T UTC"; H=$(hostname); O="$HOME/ir_${H}_$(date -u +%m%d_%H%M).txt"
exec > >(tee "$O") 2>&1
s(){ printf '\n========== %s ==========\n' "$*"; }
HOT="/tmp /var/tmp /dev/shm $W /home /root /etc/cron.d /etc/cron.daily /etc/cron.hourly /var/spool/cron /etc/systemd/system /usr/local/bin /usr/local/sbin /opt /srv /etc/init.d /usr/bin /usr/sbin /bin /sbin"
WL=$(find /var/log/apache2 /var/log/nginx /var/log/httpd -type f -name '*access*' 2>/dev/null | xargs -r ls -1tr 2>/dev/null)
s "HOST"
echo "host=$H now_utc=$(date -u '+%F %T') local_tz=$(date +%Z%z) window_utc=[$F -> $T] user=$(id -un)"
(ip -4 -br a 2>/dev/null || hostname -I 2>/dev/null); uptime
last -x reboot 2>/dev/null | head -3
s "USERS: uid 0 + login shell"
awk -F: '$3==0 || $7 !~ /(nologin|false|sync|halt|shutdown)$/ {print}' /etc/passwd
echo "-- password last changed (shadow)"
while IFS=: read -r u p d r; do case "$p" in '*'*|'!'*|'') ;; *) echo "$u lastchg=$(date -u -d @$((d*86400)) +%F 2>/dev/null)";; esac; done < /etc/shadow 2>/dev/null
echo "-- privileged groups"; getent group sudo wheel adm docker root 2>/dev/null
echo "-- sudoers"; grep -hvE '^\s*(#|$)' /etc/sudoers /etc/sudoers.d/* 2>/dev/null
echo "-- account files mtime (UTC)"; TZ=UTC stat -c '%y %n' /etc/passwd /etc/shadow /etc/group /etc/sudoers 2>/dev/null | cut -c1-19,36-
s "LOGINS"
last -Fiw 2>/dev/null | head -25
echo "-- failed (lastb) by IP"; lastb -iw 2>/dev/null | grep -v begins | awk 'NF>3{print $3}' | sort | uniq -c | sort -rn | head
AL=$(ls /var/log/auth.log* /var/log/secure* 2>/dev/null)
if [ -n "$AL" ]; then
 echo "-- SSH result/user/IP"; zcat -f $AL 2>/dev/null | grep -oE '(Accepted|Failed) \S+ for (invalid user )?\S+ from [0-9a-f.:]+' | sed 's/invalid user //' | sort | uniq -c | sort -rn | head -25
 echo "-- SSH Accepted (last 25)"; zcat -f $AL 2>/dev/null | grep 'Accepted' | tail -25
 echo "-- sudo / account changes"; zcat -f $AL 2>/dev/null | grep -E 'sudo:.*COMMAND|useradd|usermod|userdel|groupadd|passwd\[|chpasswd|new user|new group' | tail -40
else
 journalctl --no-pager -S "$FU" -U "$TU" 2>/dev/null | grep -E 'Accepted|Failed password|sudo:.*COMMAND|useradd|usermod' | tail -60
fi
s "SHELL HISTORY (last 60 lines each)"
for f in /root/.*history /home/*/.*history /var/www/.*history /tmp/.*history; do [ -f "$f" ] && { echo "--- $f (mtime $(TZ=UTC date -r "$f" '+%F %T') UTC)"; tail -n 60 "$f"; }; done
s "PERSISTENCE: cron"
cat /etc/crontab 2>/dev/null | grep -vE '^\s*(#|$)'
TZ=UTC ls -la --time-style='+%F %T' /etc/cron.d /etc/cron.hourly /etc/cron.daily /var/spool/cron /var/spool/cron/crontabs 2>/dev/null
for u in $(cut -d: -f1 /etc/passwd); do c=$(crontab -l -u "$u" 2>/dev/null | grep -vE '^\s*(#|$)'); [ -n "$c" ] && echo "[$u] $c"; done
grep -hvE '^\s*(#|$)' /etc/cron.d/* 2>/dev/null
s "PERSISTENCE: systemd / init (changed since window start)"
TZ=UTC find /etc/systemd /lib/systemd/system /usr/lib/systemd/system /run/systemd/system /root/.config/systemd /home/*/.config/systemd /etc/init.d /etc/rc.local -newermt "$FU" -type f -printf '%TY-%Tm-%Td %TH:%TM:%TS\t%p\n' 2>/dev/null | cut -c1-19,31- | sort
systemctl list-timers --all --no-pager 2>/dev/null | head -15
echo "-- running services (non-default)"; systemctl list-units --type=service --state=running --no-pager --no-legend 2>/dev/null | grep -vE 'systemd-|dbus|cron|ssh|rsyslog|getty|user@|polkit|networkd|resolved|timesyncd|udev|journald|logind|snapd|multipathd|unattended|accounts-daemon|irqbalance|ModemManager|NetworkManager|containerd|docker\.service'
s "PERSISTENCE: ssh keys / shell init / preload / pam"
for f in /root/.ssh/authorized_keys* /home/*/.ssh/authorized_keys*; do [ -f "$f" ] && { echo "--- $f (mtime $(TZ=UTC date -r "$f" '+%F %T') UTC)"; cat "$f"; }; done
[ -s /etc/ld.so.preload ] && { echo "!! /etc/ld.so.preload:"; cat /etc/ld.so.preload; }
echo "-- init/profile/pam files changed since window start"
TZ=UTC find /etc/profile /etc/bash.bashrc /etc/profile.d /etc/environment /root/.bashrc /root/.profile /root/.bash_profile /home/*/.bashrc /home/*/.profile /etc/pam.d /lib/security /lib/x86_64-linux-gnu/security /etc/update-motd.d /etc/sudoers.d /etc/hosts -newermt "$FU" -printf '%TY-%Tm-%Td %TH:%TM:%TS\t%p\n' 2>/dev/null | cut -c1-19,31- | sort
echo "-- SUID changed since window start"; find / -xdev -perm -4000 -type f -newermt "$FU" 2>/dev/null
echo "-- capabilities"; getcap -r / 2>/dev/null | grep -vE '^/(snap|usr/lib/x86_64-linux-gnu/gstreamer)'
s "PROCESSES"
ps -eo pid,ppid,user,lstart,args --forest 2>/dev/null | grep -vE '\s\[[^]]+\]$' | cut -c1-220 | head -120
echo "-- running from tmp/shm or deleted binary"; ls -l /proc/[0-9]*/exe 2>/dev/null | grep -E '/tmp|/dev/shm|/var/tmp|deleted'
echo "-- web user spawning shells"; ps -eo pid,ppid,user,lstart,args 2>/dev/null | grep -E '^ *[0-9]+ +[0-9]+ +(www-data|apache|nginx|http)' | grep -vE 'apache2 -k|httpd -|nginx: |php-fpm: '
s "NETWORK"
(ss -tunap 2>/dev/null || netstat -tunap 2>/dev/null) | grep -vE '127\.0\.0\.(1|53)|::1\]?:' | head -60
[ -n "$C2" ] && { echo "-- to C2 $C2"; (ss -tunap 2>/dev/null || netstat -tunap 2>/dev/null) | grep -F "$C2"; }
grep -vE '^\s*(#|$)' /etc/hosts
s "NEW/CHANGED FILES IN WINDOW (UTC, whole disk, max 400)"
TZ=UTC find / -xdev \( -path /proc -o -path /sys -o -path /run -o -path /dev -o -path /var/lib/docker -o -path /var/cache -o -path /var/lib/apt -o -path /var/lib/dpkg -o -path /usr/share -o -path /var/log/journal -o -path /snap -o -path /usr/lib/python3 -o -path '/var/lib/mysql' \) -prune -o -type f -newermt "$FU" ! -newermt "$TU" -printf '%TY-%Tm-%Td %TH:%TM:%TS\t%u\t%s\t%p\n' 2>/dev/null | cut -c1-19,31- | sort | head -400
s "WEBSHELL HUNT in $W"
if [ -d "$W" ]; then
 echo "-- script files changed in window"; TZ=UTC find "$W" -type f -regextype egrep -iregex '.*\.(php[0-9s]?|phtml|phar|inc|jsp|jspx|aspx?|cgi|pl|py|sh)$' -newermt "$FU" ! -newermt "$TU" -printf '%TY-%Tm-%Td %TH:%TM:%TS\t%p\n' 2>/dev/null | cut -c1-19,31- | sort
 echo "-- script files inside upload/image dirs"; find "$W" -type f -regextype egrep -iregex '.*/(upload[s]?|user_pictures|pictures|images?|img|media|files|tmp|cache|avatars?)/.*\.(php[0-9s]?|phtml|phar|jsp|aspx?|sh|py|pl|cgi)$' 2>/dev/null | head -40
 echo "-- dangerous code"; grep -rlIE --include='*.php*' --include='*.phtml' --include='*.inc' '(eval|assert|system|shell_exec|passthru|exec|popen|proc_open|pcntl_exec)\s*\(\s*(base64_decode\s*\(\s*)?\$_(GET|POST|REQUEST|COOKIE|SERVER)|`\$_(GET|POST|REQUEST)' "$W" 2>/dev/null | head -40 | while IFS= read -r f; do echo "$(TZ=UTC date -r "$f" '+%F %T')  $f"; grep -noE '.{0,30}(eval|assert|system|shell_exec|passthru|exec|popen)\s*\(.{0,60}' "$f" | head -2 | cut -c1-160; done
else echo "webroot $W not found"; fi
s "WEB ACCESS LOGS"
echo "files: $(echo $WL)"
if [ -n "$WL" ]; then
 echo "-- top client IPs"; zcat -f $WL 2>/dev/null | awk '{print $1}' | sort | uniq -c | sort -rn | head -8
 echo "-- top User-Agents"; zcat -f $WL 2>/dev/null | awk -F'"' '{print $6}' | sort | uniq -c | sort -rn | head -8
 if [ -n "$ATK" ]; then
  A=$(zcat -f $WL 2>/dev/null | grep -F "$ATK ")
  echo "-- attacker $ATK: $(printf '%s\n' "$A" | grep -c .) requests; first/last:"; printf '%s\n' "$A" | sed -n '1p;$p' | cut -c1-300
  echo "-- attacker User-Agents"; printf '%s\n' "$A" | awk -F'"' '{print $6}' | sort | uniq -c | sort -rn | head
  echo "-- attacker POST"; printf '%s\n' "$A" | grep '"POST ' | awk '{print $4, $7, $9, $10}' | head -30
 fi
 for p in 'SQLI:union.*select|sleep\(|%27|information_schema|or%201=1|%20or%20' 'LFI:\.\./|%2e%2e|\.\.%2f|etc/passwd|php://|%00' 'WEBSHELL:\.(php|phtml|jsp|aspx?)\?[^ ]*(cmd|c|exec|command|e)=' 'SCANNER:nikto|sqlmap|ffuf|gobuster|dirbuster|wfuzz|nmap|hydra|feroxbuster|nuclei|python-requests|curl/'; do
  n=${p%%:*}; r=${p#*:}; echo "-- $n: $(zcat -f $WL 2>/dev/null | grep -ciE "$r") hits, first/last:"; zcat -f $WL 2>/dev/null | grep -iE "$r" | sed -n '1p;$p' | cut -c1-300
 done
 echo "-- webshell commands (URL-decoded, count)"; zcat -f $WL 2>/dev/null | grep -oiE '\.(php|phtml|jsp|aspx?)\?[^ "]*(cmd|c|exec|command|e)=[^ "]*' | (python3 -c 'import sys,urllib.parse as u;[print(u.unquote_plus(l.rstrip())) for l in sys.stdin]' 2>/dev/null || cat) | sort | uniq -c | sort -rn | head -40
fi
if command -v docker >/dev/null 2>&1; then
 s "DOCKER (files added/changed inside running containers)"
 docker ps -a --format '{{.ID}}\t{{.Image}}\t{{.Names}}\t{{.Status}}\t{{.Ports}}' 2>/dev/null
 for c in $(docker ps -q 2>/dev/null); do echo "-- docker diff $(docker inspect -f '{{.Name}}' "$c")"; docker diff "$c" 2>/dev/null | grep -vE ' /(proc|sys|run|dev)(/|$)|\.pid$|\.sock$|/var/lib/mysql|/var/cache|/var/log/' | head -60; done
fi
s "IOC_FILES (TSV: path host md5 sha256 mtime_utc size owner) - empty files skipped"
printf 'path\thost\tmd5\tsha256\tmtime_utc\tsize\towner\n'
TZ=UTC find $HOT -xdev -type f -newermt "$FU" ! -newermt "$TU" -size +0 -size -50M 2>/dev/null | grep -vE '/\.cache/|/node_modules/|/site-packages/|/\.git/' | sort -u | head -300 | while IFS= read -r f; do printf '%s\t%s\t%s\t%s\t%s\t%s\t%s\n' "$f" "$H" "$(md5sum "$f" | cut -d' ' -f1)" "$(sha256sum "$f" | cut -d' ' -f1)" "$(TZ=UTC date -r "$f" '+%F %T')" "$(stat -c %s "$f")" "$(stat -c %U "$f")"; done
s "TIMELINE_CANDIDATES (TSV, UTC: time host source detail) - verify before pasting"
{
 TZ=UTC find $HOT -xdev -type f -newermt "$FU" ! -newermt "$TU" -printf '%TY-%Tm-%Td %TH:%TM:%TS\tHOSTX\tfile created/modified\t%p\n' 2>/dev/null | grep -vE '/\.cache/|/node_modules/|/site-packages/|/\.git/' | cut -c1-19,31- | sed "s/HOSTX/$H/"
 if [ -n "$WL" ] && [ -n "$ATK" ]; then
  zcat -f $WL 2>/dev/null | grep -F "$ATK " | grep -iE 'union|select|sleep\(|%27|\.\./|%2e%2e|etc/passwd|php://|\.(php|phtml)\?[^ ]*(cmd|c|exec|command)=|"POST ' | awk -v h="$H" '{t=substr($4,2); split(t,a,/[\/:]/); m=(index("JanFebMarAprMayJunJulAugSepOctNovDec",a[2])+2)/3; u=$7; gsub(/"/,"",$6); printf "%s-%02d-%s %s:%s:%s\t%s\tweb %s %s\t%s (status %s)\n",a[3],m,a[1],a[4],a[5],a[6],h,$1,$6,substr(u,1,150),$9}' | awk -F'\t' '!seen[$4]++' | head -80
 fi
} | sort
s "DONE"
echo "Saved: $O"
echo "Word: paste TSV -> select -> Insert > Table > Convert Text to Table (separate at Tabs)"
