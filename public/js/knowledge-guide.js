// Cẩm nang Kiến thức Cốt lõi, Dấu hiệu Đáp án Đúng (70% Đã Có) & Dự đoán 30% Câu hỏi Khuyết do AI Ra Đề
window.AI_EXAM_STRATEGY = {
  title: "🔮 Giải Mã Cách AI Ra Đề & Quy Luật Xử Lý 30% Câu Mới Tinh (~299 Câu Khuyết)",
  summary: "701 câu hiện tại khớp chính xác 70% của ngân hàng 1.000 câu gốc (CCNA 84/120, CEH 84/120, Cloud+ 25/36, CSA 108/154, CTIA 73/104, CHFI 73/104, ECIH 108/154, GCFE 73/104, GCIA 73/104). Vì 30% câu ẩn được sinh từ CÙNG BỘ PROMPT AI với 70% câu đã lộ, bạn có thể áp dụng 4 quy luật sau ngay trong phòng thi:",
  rules: [
    {
      name: "1. Quy luật Cặp Đối Xứng & Khuyết Module (Symmetric Gap)",
      desc: "Người ra đề quét từng mục tiêu học tập (Learning Objective LO#01 -> LO#09) qua AI rồi trích 70%. Hễ 70% đã hỏi 1 vế của cặp khái niệm (VD: Hot site, LACP, ICMP Echo Request, Insertion), thì 30% ẩn gần như chắc chắn hỏi vế đối xứng còn lại (Warm/Cold site, PAgP, ICMP Unreachable/Reply, Evasion)."
    },
    {
      name: "2. Quy luật Độ Dài & Từ Ngữ Thận Trọng Của AI (CTIA, ECIH, GCFE, GCIA)",
      desc: "Trong các chương do AI tự viết tình huống (nhất là GCFE 78%, GCIA 62%, CTIA 51%, ECIH 40%), đáp án đúng ở 30% câu mới VẪN SẼ DÀI NHẤT và dùng từ ngữ chuẩn mực, có mệnh đề giải thích nguyên nhân ('since...', 'because...', 'likely', 'may', 'depends on...')."
    },
    {
      name: "3. Quy luật Loại Trừ Đáp Án Nhiễu Cực Đoan Do AI Bịa",
      desc: "Khi AI tự sinh 3 đáp án sai (distractors), nó thường gài từ tuyệt đối sai bản chất ('always', 'never', 'completely unrecoverable', '100% guaranteed') hoặc hành động cực đoan gây tê liệt tổ chức ('shut down the entire network', 'disable all directory services', 'wipe/reboot immediately before imaging'). Gặp các cụm này -> Loại ngay!"
    },
    {
      name: "4. Quy luật Tam Giác Cân Bằng (Cô lập hẹp + Giữ bằng chứng + Duy trì nghiệp vụ)",
      desc: "Với câu hỏi tình huống SOC / Incident Response / Cloud mới gặp lần đầu: Đáp án đúng của AI luôn ưu tiên (1) An toàn tính mạng & bảo toàn dữ liệu khả biến (RAM/Snapshot), (2) Cô lập đúng phạm vi bị nhiễm (Targeted Containment), (3) Tránh gián đoạn dịch vụ diện rộng không cần thiết."
    }
  ]
};

window.CHAPTER_GUIDES = {
  "CCNA": {
    title: "CCNA — Quản trị & Bảo mật Hạ tầng Mạng Cisco (84/120 câu • Khuyết ~36 câu)",
    overview: "Chương CCNA có tỉ lệ câu hỏi kỹ thuật và cấu hình rất cao (79/84 câu thuộc nhóm Khó phân loại bằng độ dài, chỉ có 5 câu đáp án dài là đúng). Tuy nhiên, chương này lại có nhiều TỪ KHÓA ĐẶC TRƯNG (Dấu hiệu Vàng) xuất hiện ở đáp án là đúng 100%.",
    goldenSigns: [
      {
        sign: ".224 hoặc /27",
        meaning: "Trong các câu hỏi chia Subnet hoặc cấu hình Static Route (Câu #43, #47, #55, #77), đáp án có đuôi mask <code>255.255.255.224</code> hoặc tiền tố <code>/27</code> luôn là đáp án ĐÚNG.",
        accuracy: "Đúng 100% (4/4 câu)"
      },
      {
        sign: "static (Static Route / Static NAT)",
        meaning: "Câu hỏi chọn loại định tuyến hoặc loại NAT cho máy chủ nội bộ/VLAN 200 (Câu #58, #62) -> Cứ thấy đáp án là <code>static</code> hoặc <code>Configure static NAT translations</code> là chọn ngay.",
        accuracy: "Đúng 100%"
      },
      {
        sign: "flood ... except [cổng nhận vào]",
        meaning: "Khi hỏi Switch xử lý thế nào khi nhận frame lần đầu (Unknown Unicast) hoặc nhận gói ARP Request (Broadcast) (Câu #1, #5, #30) -> Chọn ngay đáp án có cụm <code>floods ... except [tên cổng]</code>.",
        accuracy: "Đúng 100% (3/3 câu)"
      },
      {
        sign: "switchport trunk allowed vlan add [số]",
        meaning: "Khi đề yêu cầu thêm (insert) VLAN vào đường Trunk mà không làm mất VLAN cũ (Câu #18) -> Bắt buộc chọn đáp án có từ khóa <code>add</code> (<code>allowed vlan add 104</code>).",
        accuracy: "Đúng 100%"
      },
      {
        sign: "ipv6 unicast-routing + đuôi 3::301",
        meaning: "Câu cấu hình định tuyến IPv6 từ R17 sang R18 (Câu #12) -> Loại ngay 2 đáp án thiếu <code>ipv6 unicast-routing</code>, chọn đáp án kết thúc bằng next-hop <code>2001:DB8:3::301</code>.",
        accuracy: "Đúng 100%"
      },
      {
        sign: "ip dhcp snooping trust + connected to the DHCP server",
        meaning: "Khi bật DHCP Snooping trên Switch (Câu #13) -> Luôn cấu hình lệnh <code>ip dhcp snooping trust</code> trên cổng nối với <strong>DHCP server</strong> (không bao giờ trust cổng client).",
        accuracy: "Đúng 100%"
      },
      {
        sign: "ip nat {inside|outside} under both interfaces",
        meaning: "Cấu hình NAT/PAT đã có ACL và lệnh <code>ip nat inside source</code> nhưng PC chưa ra được Internet (Câu #14) -> Chọn đáp án bổ sung <code>ip nat {inside|outside}</code> trên cả 2 cổng.",
        accuracy: "Đúng 100%"
      },
      {
        sign: "separate from other VLANs / unused VLAN ID",
        meaning: "Hỏi cách bảo mật Native VLAN trên cổng Trunk (Câu #6, #79) -> Chọn <code>separate from other VLANs</code> hoặc <code>Change native VLAN to an unused VLAN ID</code> (khác VLAN 1).",
        accuracy: "Đúng 100% (2/2 câu)"
      },
      {
        sign: "active / passive (LACP EtherChannel)",
        meaning: "Cấu hình gộp cổng EtherChannel chuẩn LACP (Câu #36, #42) -> Chỉ chọn chế độ <code>active</code> và <code>passive</code> (loại ngay <code>desirable</code>/<code>auto</code> vì đó là PAgP).",
        accuracy: "Đúng 100%"
      },
      {
        sign: "ip route 0.0.0.0 0.0.0.0 / default route",
        meaning: "Các câu hỏi đẩy gói tin ra Internet hoặc mạng không có trong bảng định tuyến (Câu #46, #48, #50, #51) -> Chọn <code>default route</code> hoặc lệnh có <code>ip route 0.0.0.0 0.0.0.0</code>.",
        accuracy: "Đúng 100% (4/4 câu)"
      }
    ],
    coreTopics: [
      {
        topic: "1. Bảng quy đổi nhanh Subnetting (Rất hay gặp)",
        points: [
          "<code>/25</code> = <code>.128</code> (Bước nhảy 128 -> 126 host)",
          "<code>/26</code> = <code>.192</code> (Bước nhảy 64 -> 62 host)",
          "<code>/27</code> = <code>.224</code> (Bước nhảy 32 -> 30 host) — <strong>Hay ra thi nhất!</strong>",
          "<code>/28</code> = <code>.240</code> (Bước nhảy 16 -> 14 host)",
          "<code>/29</code> = <code>.248</code> (Bước nhảy 8 -> 6 host, ví dụ dải <code>.208/29</code>)",
          "<code>/30</code> = <code>.252</code> (Bước nhảy 4 -> 2 host nối điểm-điểm, ví dụ <code>10.0.0.0/30</code> có IP cuối là <code>.2</code>)"
        ]
      },
      {
        topic: "2. Switching, VLAN, Trunking & STP",
        points: [
          "<strong>Untagged frame trên cổng Trunk:</strong> Luôn được đưa vào <strong>Native VLAN</strong> cấu hình trên cổng đó (Câu #2 -> VLAN 5).",
          "<strong>Native VLAN Mismatch:</strong> Nếu 2 đầu Trunk khác Native VLAN, đường Trunk vẫn hình thành nhưng 2 VLAN đó bị gộp chung vào 1 miền quảng bá (merged into a single broadcast domain - Câu #24, #25).",
          "<strong>Cổng nối xuống IP Phone:</strong> Dùng <code>switchport mode access</code> kèm <code>switchport voice vlan 10</code> (Câu #17).",
          "<strong>Port Security:</strong> <code>Configured MAC Addresses: 1</code> = cấu hình thủ công. Để tự học và lưu MAC dùng <code>sticky MAC addressing</code>. Chế độ <code>restrict</code> sẽ drop gói vi phạm + tăng bộ đếm + gửi cảnh báo mà không tắt cổng."
        ]
      },
      {
        topic: "3. Định tuyến (Routing), AD & Longest Prefix Match",
        points: [
          "<strong>Quy tắc chọn đường số 1:</strong> Router luôn ưu tiên <strong>Longest Prefix Match</strong> (tiền tố dài nhất, ví dụ ưu tiên <code>/28</code> hoặc <code>/25</code> hơn <code>/24</code>, <code>/16</code> - Câu #9, #53, #59).",
          "<strong>Chỉ số Administrative Distance (AD):</strong> Connected = <code>0</code>, Static = <code>1</code>, EIGRP Internal = <code>90</code> (Câu #56), OSPF = <code>110</code>, RIP = <code>120</code>.",
          "<strong>Floating Static Route (Đường dự phòng):</strong> Đặt chỉ số AD <strong>cao hơn</strong> giao thức định tuyến chính (ví dụ cao hơn OSPF 110 là <code>111+</code>, hoặc cao hơn Static 1 là <code>10</code>).",
          "<strong>Khi gói tin đi qua Router:</strong> Source/Destination IP giữ nguyên (trừ khi NAT), còn <strong>Source/Destination MAC thay đổi ở mỗi hop</strong>. Qua Switch Layer 2 thì MAC giữ nguyên."
        ]
      },
      {
        topic: "4. Bảo mật Thiết bị, SSH, mật khẩu & VPN",
        points: [
          "<strong>Cấu hình SSH trên Router:</strong> Bắt buộc có <code>ip domain-name</code> -> <code>crypto key generate rsa</code> -> <code>ip ssh version 2</code> -> <code>line vty 0 15</code> (<code>transport input ssh</code>).",
          "<strong>Mã hóa mật khẩu:</strong> <code>service password-encryption</code> (Type 7) che mật khẩu clear-text trong running-config; băm mạnh hơn dùng <code>enable secret</code> / <code>secret</code>.",
          "<strong>IPsec Site-to-Site VPN:</strong> Đóng gói và mã hóa toàn bộ gói IP gốc bằng <strong>IPsec tunnel mode with ESP</strong>."
        ]
      }
    ],
    missing30: {
      estimatedMissing: "~36 câu còn khuyết (Hiện có 84/120 câu)",
      aiPattern: "84 câu đã lộ tập trung dày vào Switching, Static Route và NAT nhưng bỏ trống gần như hoàn toàn 5 mảng lớn của chuẩn CCNA 200-301 (OSPF chi tiết, ACL, HSRP/FHRP, Wireless WPA2/WPA3 & Tự động hóa mạng). Đây chắc chắn là nơi chứa 36 câu còn lại.",
      predictedTopics: [
        {
          topic: "1. OSPFv2 Đơn vùng & Bầu chọn Router ID / DR-BDR (Chỉ mới lộ 1 câu!)",
          points: [
            "<strong>Thứ tự bầu chọn OSPF Router ID:</strong> (1) Cấu hình thủ công lệnh <code>router-id</code> -> (2) IP cao nhất trên cổng <strong>Loopback</strong> -> (3) IP cao nhất trên cổng vật lý đang <code>up/up</code>.",
            "<strong>Điều kiện lên Neighbor OSPF:</strong> Phải khớp nhau <strong>Area ID</strong>, <strong>Hello/Dead timers</strong>, <strong>Subnet mask</strong>, <strong>Authentication</strong> và cờ Stub.",
            "<strong>Metric OSPF (Cost):</strong> <code>Cost = Reference Bandwidth / Interface Bandwidth</code> (mặc định 100 Mbps / BW). Cổng băng thông càng lớn thì Cost càng nhỏ -> càng được ưu tiên."
          ]
        },
        {
          topic: "2. Access Control Lists (Standard vs Extended ACL) & Wildcard Mask",
          points: [
            "<strong>Standard ACL (1–99):</strong> Chỉ lọc theo <strong>Source IP</strong> -> Phải đặt <strong>gần đích (Destination) nhất</strong> để tránh chặn nhầm lưu lượng đi nơi khác.",
            "<strong>Extended ACL (100–199):</strong> Lọc theo Source/Dest IP, Protocol (TCP/UDP/ICMP) và Port -> Đặt <strong>gần nguồn (Source) nhất</strong> để tiết kiệm băng thông; luôn có dòng <code>deny any</code> ngầm định (Implicit Deny) ở cuối.",
            "<strong>Wildcard Mask:</strong> Lấy <code>255.255.255.255</code> trừ đi Subnet Mask (VD: <code>/24</code> -> wildcard <code>0.0.0.255</code>; <code>/27</code> -> wildcard <code>0.0.0.31</code>; <code>host</code> = <code>0.0.0.0</code>)."
          ]
        },
        {
          topic: "3. Dự phòng Gateway (FHRP / HSRP), DHCP Relay & Bảo mật Layer 2 đối xứng",
          points: [
            "<strong>HSRP (Cisco độc quyền) vs VRRP (Chuẩn mở):</strong> Gồm 1 router <strong>Active</strong> và 1 router <strong>Standby</strong> dùng chung Virtual IP + Virtual MAC; lệnh <code>standby preempt</code> cho phép router có Priority cao hơn giành lại quyền Active.",
            "<strong>DHCP DORA & Relay:</strong> Quy trình 4 bước <code>Discover -> Offer -> Request -> Acknowledge</code>. Khi DHCP Server nằm khác VLAN/Subnet, cấu hình <code>ip helper-address [IP_Server]</code> trên cổng gateway của Router.",
            "<strong>Cặp đối xứng Layer 2:</strong> PAgP (Cisco) dùng <code>desirable/auto</code> (đối xứng với LACP <code>active/passive</code>); <strong>Dynamic ARP Inspection (DAI)</strong> kết hợp bảng DHCP Snooping Binding để chống ARP Spoofing; <strong>PortFast + BPDU Guard</strong> bật trên cổng Access nối PC."
          ]
        },
        {
          topic: "4. Mạng Không Dây (WLC/CAPWAP, WPA3) & Tự động hóa SDN/REST API",
          points: [
            "<strong>Kiến trúc Wireless:</strong> Lightweight AP giao tiếp với Wireless LAN Controller (WLC) qua đường hầm <strong>CAPWAP</strong> (Control UDP <code>5246</code>, Data UDP <code>5247</code>). Bảo mật chuẩn mới <strong>WPA3</strong> dùng <strong>SAE</strong> thay cho PSK để chống dò mật khẩu offline.",
            "<strong>IPv6 Địa chỉ:</strong> Global Unicast (<code>2000::/3</code>), Link-Local (<code>FE80::/10</code> — tự sinh trên mọi cổng, không định tuyến qua router), Unique Local (<code>FC00::/7</code>), Multicast (<code>FF00::/8</code>), Loopback (<code>::1/128</code>), không có Broadcast (thay bằng Multicast/Anycast).",
            "<strong>Network Automation & SDN:</strong> Kiến trúc Controller tách <strong>Control Plane</strong> (tập trung trên Controller) khỏi <strong>Data Plane</strong> (trên thiết bị). <strong>Northbound API</strong> (REST/JSON) nối ứng dụng với Controller; <strong>Southbound API</strong> (NETCONF/RESTCONF/OpenFlow) nối Controller xuống thiết bị. <strong>Ansible</strong> là agentless (dùng SSH/YAML), còn Puppet/Chef dùng agent."
          ]
        }
      ]
    }
  },

  "CEH": {
    title: "CEH — Mũ Trắng & Kiểm Thử Bảo Mật (84/120 câu • Khuyết ~36 câu)",
    overview: "Chương CEH gồm 67 câu Khó phân loại (nhiều câu hỏi tên công cụ, khái niệm tấn công, phòng thủ mạng/mật mã) và 17 câu Đáp án dài là đúng.",
    goldenSigns: [
      {
        sign: "2-->5-->6-->1-->3-->4",
        meaning: "Câu hỏi sắp xếp thứ tự 6 bước vòng đời quản lý lỗ hổng (Câu #10) -> Chọn ngay chuỗi <code>2-->5-->6-->1-->3-->4</code>.",
        accuracy: "Đúng 100%"
      },
      {
        sign: "Promiscuous mode",
        meaning: "Khi hỏi card mạng (NIC) thu bắt toàn bộ gói tin đi qua mạng LAN -> Luôn chọn <code>Promiscuous mode</code>.",
        accuracy: "Đúng 100%"
      },
      {
        sign: "Firewalking",
        meaning: "Kỹ thuật dùng gói tin có TTL tăng dần để xác định quy tắc lọc cổng đi qua tường lửa (Firewall ACL) -> Chọn ngay <code>Firewalking</code>.",
        accuracy: "Đúng 100%"
      },
      {
        sign: "Network-based intrusion detection system (NIDS)",
        meaning: "Hệ thống phát hiện xâm nhập đặt tại điểm tập trung để giám sát lưu lượng toàn phân đoạn mạng -> Chọn <code>NIDS</code>.",
        accuracy: "Đúng 100%"
      },
      {
        sign: "Parameterized queries / Prepared statements",
        meaning: "Biện pháp phòng chống lỗ hổng tiêm truy vấn cơ sở dữ liệu (SQL Injection) triệt để nhất -> Luôn chọn <code>Prepared statements</code> hoặc <code>Parameterized queries</code>.",
        accuracy: "Đúng 100%"
      }
    ],
    coreTopics: [
      {
        topic: "1. Quy trình Đánh giá Bảo mật & Nhận diện Hệ điều hành",
        points: [
          "<strong>Kiểm tra Host sống (Host Discovery):</strong> Bước đầu tiên của trình quét lỗ hổng là kiểm tra máy đích có đang hoạt động hay không.",
          "<strong>Nhận diện OS qua giá trị TTL mặc định:</strong> Linux/Unix thường có TTL khởi tạo = <code>64</code>; Windows = <code>128</code>; Thiết bị mạng Cisco/Solaris = <code>255</code>.",
          "<strong>Phân loại Kiểm thử:</strong> <strong>Black-box</strong> (không biết thông tin nội bộ), <strong>White-box</strong> (biết toàn bộ mã nguồn/kiến trúc), <strong>Grey-box</strong> (biết một phần thông tin như tài khoản người dùng thường)."
        ]
      },
      {
        topic: "2. Bảo mật Ứng dụng Web, Mạng & Mật mã học (PKI)",
        points: [
          "<strong>Lỗ hổng Web phổ biến:</strong> SQLi (phòng chống bằng Parameterized Queries), XSS (mã hóa đầu ra Output Encoding & CSP), Directory Traversal (chuẩn hóa đường dẫn và kiểm soát truy cập tệp).",
          "<strong>Chữ ký số vs Mã hóa bất đối xứng (PKI):</strong> Để <strong>bảo mật (Confidentiality)</strong> -> Mã hóa bằng <strong>Public Key của người nhận</strong>. Để <strong>ký số chống chối bỏ (Non-repudiation)</strong> -> Ký bằng <strong>Private Key của người gửi</strong>.",
          "<strong>Phòng chống Ransomware & Rootkit:</strong> Chống Ransomware tốt nhất bằng <strong>Offline/Immutable Backup</strong>; xử lý Rootkit cấp nhân an toàn nhất là <strong>cài lại từ nguồn sạch (Reload from known good media)</strong>."
        ]
      }
    ],
    missing30: {
      estimatedMissing: "~36 câu còn khuyết (Hiện có 84/120 câu)",
      aiPattern: "84 câu đã lộ thiên về Scanning, Sniffing, Malware truyền thống và PKI nhưng lại khuyết các module trọng tâm của CEH v12: Enumeration cổng dịch vụ, Phân loại SQLi/CSRF/SSRF, Bảo mật bộ nhớ (Buffer Overflow), Wireless/IoT/OT và Thuật toán băm/mã hóa đối xứng hiện đại.",
      predictedTopics: [
        {
          topic: "1. Cổng Dịch vụ (Enumeration Ports) & Cơ chế Phòng vệ Tương ứng",
          points: [
            "<strong>Bảng cổng trọng tâm hay hỏi:</strong> FTP (<code>20/21</code>), SSH (<code>22</code>), Telnet (<code>23</code>), SMTP (<code>25</code>), DNS (<code>53</code>), Kerberos (<code>88</code>), NetBIOS/SMB (<code>137–139, 445</code>), SNMP (<code>161/162</code> UDP), LDAP/LDAPS (<code>389/636</code>), RDP (<code>3389</code>).",
            "<strong>Phòng vệ Enumeration:</strong> Vô hiệu hóa phiên rỗng (Null Session) trên SMB, nâng cấp lên <strong>SNMPv3</strong> (có xác thực & mã hóa thay vì community string mặc định của v1/v2c), tắt Zone Transfer trái phép trên DNS."
          ]
        },
        {
          topic: "2. Bảo mật Phiên & Ứng dụng Web Mở rộng (CSRF, SSRF, Session)",
          points: [
            "<strong>CSRF (Cross-Site Request Forgery):</strong> Lợi dụng phiên đăng nhập sẵn có của trình duyệt để gửi yêu cầu trái phép -> Chống bằng <strong>Anti-CSRF Token</strong> và thuộc tính cookie <code>SameSite=Strict/Lax</code>.",
            "<strong>SSRF (Server-Side Request Forgery):</strong> Lừa máy chủ web gửi yêu cầu vào tài nguyên nội bộ hoặc dịch vụ Cloud Metadata -> Chống bằng danh sách trắng URL (Allowlist) và chặn truy cập dải IP nội bộ/metadata (IMDSv2).",
            "<strong>Bảo vệ Cookie phiên:</strong> Cờ <code>HttpOnly</code> ngăn JavaScript đọc cookie khi có XSS; cờ <code>Secure</code> bắt buộc truyền cookie qua HTTPS."
          ]
        },
        {
          topic: "3. Bảo vệ Bộ nhớ (Memory Protection) & Mã hóa Đối xứng / Hàm Băm",
          points: [
            "<strong>Cơ chế chống tràn bộ đệm (Buffer Overflow Mitigations):</strong> <strong>ASLR</strong> (ngẫu nhiên hóa địa chỉ bộ nhớ), <strong>DEP/NX</strong> (ngăn thực thi mã trên vùng dữ liệu Stack/Heap), <strong>Stack Canaries</strong> và kiểm tra giới hạn đầu vào (Bounds checking).",
            "<strong>Đối xứng vs Bất đối xứng vs Băm:</strong> Đối xứng nhanh dùng mã hóa dữ liệu lớn (<strong>AES-128/256</strong> đã thay thế DES/3DES); Bất đối xứng dùng trao đổi khóa/chữ ký (<strong>RSA, ECC, Diffie-Hellman</strong>); Hàm băm một chiều kiểm tra toàn vẹn (<strong>SHA-256, SHA-3</strong>; thêm <strong>Salt + bcrypt/Argon2</strong> để bảo vệ mật khẩu chống Rainbow Table)."
          ]
        },
        {
          topic: "4. An ninh Không dây, IoT/OT & Điện toán Đám mây trong CEH",
          points: [
            "<strong>Bảo mật Wi-Fi:</strong> Rogue AP vs <strong>Evil Twin</strong> (giả mạo cùng SSID hợp pháp để lừa người dùng kết nối) -> Phòng chống bằng <strong>802.1X / WPA2-WPA3 Enterprise (RADIUS)</strong> và hệ thống WIPS.",
            "<strong>An ninh OT/ICS & IoT:</strong> Tách biệt mạng IT và mạng điều khiển công nghiệp OT (Purdue Model / DMZ công nghiệp), giám sát giao thức công nghiệp thụ động và thay đổi thông tin xác thực mặc định trên thiết bị IoT."
          ]
        }
      ]
    }
  },

  "Cloud+": {
    title: "Cloud+ — Bảo mật & Vận hành Điện toán Đám mây (25/36 câu • Khuyết ~11 câu)",
    overview: "Chương ngắn nhất (25 câu: 22 câu Khó phân loại, 3 câu Đáp án dài là đúng). Tập trung vào mô hình dịch vụ IaaS/PaaS/SaaS, Container, lưu trữ và DR đám mây.",
    goldenSigns: [
      {
        sign: "Serverless function / Microservices",
        meaning: "Chạy tác vụ ngắn theo lịch/sự kiện không cần quản lý máy chủ -> <code>Serverless function</code>. Tách ứng dụng thành các dịch vụ độc lập dễ mở rộng -> <code>Microservices</code>.",
        accuracy: "Đúng 100%"
      },
      {
        sign: "Network flow logs / API rate limiting",
        meaning: "Kiểm tra lưu lượng mạng bị chặn giữa các subnet trên Cloud -> <code>Network flow logs</code>. Chống quá tải hoặc lạm dụng API -> <code>API rate limiting</code>.",
        accuracy: "Đúng 100%"
      },
      {
        sign: "Archive tier + Private repositories",
        meaning: "Lưu trữ dữ liệu tuân thủ lâu năm ít truy cập chi phí rẻ nhất -> <code>Archive tier</code>. Bảo mật container image -> <code>Store container images in private repositories</code>.",
        accuracy: "Đúng 100%"
      }
    ],
    coreTopics: [
      {
        topic: "1. Mô hình Dịch vụ & Lưu trữ Cloud",
        points: [
          "<strong>IaaS / PaaS / SaaS:</strong> IaaS (thuê VM/mạng/lưu trữ, tự quản OS); PaaS (triển khai code trực tiếp không cần quản OS); SaaS (ứng dụng hoàn chỉnh dùng ngay).",
          "<strong>Lưu trữ Cloud:</strong> <strong>Block Storage</strong> (hiệu năng IOPS cao nhất cho Database/VM); <strong>Object Storage</strong> (lưu file tĩnh, backup, phân tầng Archive); <strong>File Storage</strong> (chia sẻ tệp qua mạng NFS/SMB)."
        ]
      }
    ],
    missing30: {
      estimatedMissing: "~11 câu còn khuyết (Hiện có 25/36 câu)",
      aiPattern: "25 câu hiện tại mang phong cách tình huống CompTIA Cloud+ rất rõ ('A cloud engineer is...', 'Which of the following...'). Đề đã hỏi Hot site, Synchronous replication và Block storage -> 11 câu còn lại sẽ đánh thẳng vào các cặp đối xứng của chúng.",
      predictedTopics: [
        {
          topic: "1. Cặp Đối xứng Phục hồi Thảm họa: RPO vs RTO & Cold / Warm / Hot Site",
          points: [
            "<strong>RPO (Recovery Point Objective):</strong> Lượng dữ liệu tối đa chấp nhận mất tính theo thời gian (quyết định tần suất Backup / Synchronous vs Asynchronous replication).",
            "<strong>RTO (Recovery Time Objective):</strong> Thời gian ngừng hoạt động (downtime) tối đa cho phép để khôi phục dịch vụ.",
            "<strong>Cold Site vs Warm Site vs Hot Site:</strong> <strong>Cold site</strong> (chỉ có hạ tầng trống, rẻ nhất, RTO lâu nhất); <strong>Warm site</strong> (có sẵn hạ tầng và bản sao lưu định kỳ); <strong>Hot site</strong> (nhân bản thời gian thực, đắt nhất, RTO gần bằng 0)."
          ]
        },
        {
          topic: "2. Mô hình Triển khai, Trách nhiệm Chung & Liên kết Định danh (IAM Federation)",
          points: [
            "<strong>Public / Private / Hybrid / Multi-cloud:</strong> <strong>Hybrid Cloud</strong> kết nối hạ tầng On-premises với Public Cloud; <strong>Multi-cloud</strong> dùng nhiều nhà cung cấp đám mây để tránh phụ thuộc (vendor lock-in).",
            "<strong>Shared Responsibility Model:</strong> Nhà cung cấp bảo mật <em>hạ tầng của đám mây</em>; Khách hàng luôn chịu trách nhiệm về <strong>Dữ liệu, Phân quyền IAM và Cấu hình truy cập</strong> của mình.",
            "<strong>SSO & Federation:</strong> <strong>SAML 2.0 / OIDC</strong> dùng cho xác thực đăng nhập một lần (Authentication/SSO); <strong>OAuth 2.0</strong> dùng để ủy quyền truy cập API (Authorization)."
          ]
        },
        {
          topic: "3. Chiến lược Triển khai CI/CD & Infrastructure as Code (IaC)",
          points: [
            "<strong>Blue-Green vs Canary vs Rolling Deployment:</strong> <strong>Blue-Green</strong> chạy song song 2 môi trường giống hệt để chuyển lưu lượng tức thì và rollback nhanh; <strong>Canary</strong> thử nghiệm bản mới cho một tỉ lệ nhỏ người dùng trước.",
            "<strong>IaC (Terraform / CloudFormation) & Configuration Drift:</strong> Dùng mã khai báo để khởi tạo hạ tầng đồng nhất, chống lệch cấu hình thủ công (configuration drift); khóa bí mật (API keys, secrets) phải lưu trong <strong>Vault / Secrets Manager / KMS</strong>, không lưu cứng trong Git."
          ]
        }
      ]
    }
  },

  "CSA": {
    title: "CSA — Chuyên viên Phân tích SOC (108/154 câu • Khuyết ~46 câu)",
    overview: "Chương lớn (108 câu: 74 câu Khó phân loại, 34 câu Đáp án dài là đúng). Xoay quanh vận hành SOC (Tier 1, Tier 2, Tier 3), SIEM, phân tích Log và xử lý sự cố.",
    goldenSigns: [
      {
        sign: "Security Analyst - Level 2 (Tier 2)",
        meaning: "Khi hỏi ai có nhiệm vụ điều tra sâu (investigating, validating) các cảnh báo do Tier 1 chuyển lên -> Chọn <code>Security Analyst - Level 2</code>.",
        accuracy: "Đúng 100%"
      },
      {
        sign: "Isolate ... workstation and revoke remote access",
        meaning: "Khi phát hiện máy trạm nhân viên bị nhiễm mã độc / xâm nhập -> Hành động ngăn chặn (Containment) đúng chuẩn luôn là <code>Isolate workstation</code>.",
        accuracy: "Đúng 100%"
      },
      {
        sign: "MDR with proactive threat hunting",
        meaning: "Khi tổ chức thiếu nhân sự SOC 24/7 và cần dịch vụ vừa giám sát vừa chủ động săn tìm mối đe dọa & cô lập sự cố -> Chọn <code>MDR (Managed Detection and Response)</code>.",
        accuracy: "Đúng 100%"
      }
    ],
    coreTopics: [
      {
        topic: "1. Phân cấp Nhân sự SOC & Quy trình SIEM",
        points: [
          "<strong>Tier 1 (Alert Analyst):</strong> Giám sát cảnh báo 24/7, phân loại ban đầu (triage), lọc False Positive và tạo ticket.",
          "<strong>Tier 2 (Incident Responder):</strong> Điều tra chuyên sâu các sự cố do Tier 1 leo thang, xác định phạm vi ảnh hưởng và đề xuất xử lý.",
          "<strong>Tier 3 (Threat Hunter / SME):</strong> Chủ động săn tìm mối đe dọa ẩn (Threat Hunting) và phân tích chuyên sâu mã độc.",
          "<strong>HTTP Status Codes trong Log Web:</strong> <code>200</code> (OK), <code>301/302</code> (Redirect), <code>401/403</code> (Lỗi xác thực/phân quyền), <code>404</code> (Không tìm thấy tài nguyên), <code>500</code> (Lỗi máy chủ nội bộ)."
        ]
      }
    ],
    missing30: {
      estimatedMissing: "~46 câu còn khuyết (Hiện có 108/154 câu)",
      aiPattern: "AI tạo chương CSA bằng mẫu kịch bản có tên nhân vật & giờ giấc cụ thể ('At 9:15 AM, Marcus Wong at GlobalTech...'). 46 câu còn lại sẽ giữ nguyên văn phong kể chuyện này và xoáy vào Ma trận Cảnh báo, Chỉ số đo lường SOC, SOAR/EDR và Tương quan Log đa nguồn.",
      predictedTopics: [
        {
          topic: "1. Ma trận Phân loại Cảnh báo (TP / FP / TN / FN) & Chỉ số KPI của SOC",
          points: [
            "<strong>4 trạng thái cảnh báo:</strong> <strong>True Positive</strong> (có tấn công thật & có cảnh báo); <strong>False Positive</strong> (hành vi hợp lệ nhưng báo nhầm -> gây Alert Fatigue); <strong>False Negative</strong> (nguy hiểm nhất: có tấn công thật nhưng SIEM bỏ lọt không báo); <strong>True Negative</strong> (bình thường & không báo).",
            "<strong>Chỉ số vận hành SOC:</strong> <strong>MTTD</strong> (Thời gian trung bình phát hiện), <strong>MTTA</strong> (Thời gian trung bình tiếp nhận xử lý), <strong>MTTR</strong> (Thời gian trung bình phản ứng/khắc phục), <strong>EPS</strong> (Events Per Second — dùng để tính dung lượng giấy phép và phần cứng SIEM)."
          ]
        },
        {
          topic: "2. Tương quan Log Hệ thống, Đám mây & Mạng trong SIEM",
          points: [
            "<strong>Nhóm sự kiện Windows & Linux cần giám sát:</strong> Đăng nhập thành công/thất bại liên tiếp (dấu hiệu Brute-force/Password Spraying), gán quyền quản trị viên, cài đặt dịch vụ hoặc tác vụ lập lịch mới, và <strong>hành vi xóa nhật ký bảo mật (Audit Log Cleared)</strong>.",
            "<strong>Đồng bộ thời gian (NTP) & Chuẩn hóa (Parsing/Normalization):</strong> Mọi nguồn log phải đồng bộ giờ qua <strong>NTP</strong> (ưu tiên múi giờ chuẩn UTC) trước khi đưa về SIEM để tương quan chuỗi sự kiện chính xác."
          ]
        },
        {
          topic: "3. Tự động hóa SOAR, EDR/XDR & Mô hình Tổ chức SOC",
          points: [
            "<strong>SIEM vs SOAR vs EDR/XDR:</strong> <strong>SIEM</strong> thu thập và tương quan log; <strong>SOAR</strong> tự động hóa phản ứng theo kịch bản (Runbook/Playbook) để giảm tải cho Tier 1; <strong>EDR</strong> giám sát hành vi tiến trình đầu cuối và cô lập máy trạm từ xa; <strong>XDR</strong> hợp nhất dữ liệu đầu cuối, mạng, email và đám mây.",
            "<strong>Mô hình SOC:</strong> <strong>In-house/Internal SOC</strong> (tự vận hành hoàn toàn cho tổ chức yêu cầu tuân thủ nghiêm ngặt), <strong>Virtual/MSSP SOC</strong> (thuê ngoài tiết kiệm chi phí), <strong>Hybrid/Co-managed SOC</strong> (kết hợp đội nội bộ với đối tác bên ngoài)."
          ]
        }
      ]
    }
  },

  "CTIA": {
    title: "CTIA — Tình báo Mối đe dọa Mạng (73/104 câu • Khuyết ~31 câu)",
    overview: "Hơn một nửa chương này (37/73 câu) thuộc nhóm ĐÁP ÁN DÀI NHẤT LÀ ĐÚNG! Bạn chỉ cần tập trung học trước 36 câu Khó phân loại (đặc biệt là phân biệt 4 loại hình Tình báo: Strategic, Tactical, Operational, Technical).",
    goldenSigns: [
      {
        sign: "Đáp án dài nhất (37/73 câu)",
        meaning: "Trong chương CTIA, các đáp án mô tả lợi ích của Threat Intelligence, chuẩn hóa dữ liệu (Normalization), bổ sung ngữ cảnh (Context & Relationships), giảm MTTD/MTTR có độ dài vượt trội đều là đáp án ĐÚNG.",
        accuracy: "37 câu trong chương"
      },
      {
        sign: "Tactical / MITRE ATT&CK",
        meaning: "Khi đề bài nhắc đến <strong>TTPs (Tactics, Techniques, and Procedures)</strong> của kẻ tấn công, kiến trúc phòng thủ hoặc đối chiếu hành vi kẻ tấn công -> Chọn ngay <code>Tactical</code> hoặc <code>MITRE ATT&CK</code>.",
        accuracy: "Đúng 100%"
      },
      {
        sign: "relevant context and relationships",
        meaning: "Hỏi mục đích của việc làm giàu dữ liệu tình báo (Threat Intelligence Enrichment) -> Luôn chọn đáp án có <code>add relevant context and relationships</code>.",
        accuracy: "Đúng 100%"
      }
    ],
    coreTopics: [
      {
        topic: "1. Phân biệt 4 Loại hình Threat Intelligence (Cực kỳ quan trọng)",
        points: [
          "<strong>1. Strategic (Chiến lược):</strong> Dành cho <strong>Ban lãnh đạo (C-level, Board)</strong>, nội dung phi kỹ thuật về xu hướng rủi ro kinh doanh, tài chính dài hạn.",
          "<strong>2. Tactical (Chiến thuật):</strong> Dành cho <strong>Kiến trúc sư bảo mật, Quản trị hệ thống, SOC Manager</strong>, tập trung vào <strong>TTPs</strong> của kẻ tấn công.",
          "<strong>3. Operational (Tác chiến):</strong> Dành cho <strong>Incident Response / Threat Hunter</strong>, thông tin về chiến dịch tấn công cụ thể đang hoặc sắp nhắm vào tổ chức.",
          "<strong>4. Technical (Kỹ thuật):</strong> Dành cho <strong>SOC Tier 1 / SIEM, Firewall</strong>, gồm các chỉ dấu <strong>IoCs</strong> ngắn hạn (IP, Domain, File Hash)."
        ]
      }
    ],
    missing30: {
      estimatedMissing: "~31 câu còn khuyết (Hiện có 73/104 câu)",
      aiPattern: "CTIA được AI sinh trực tiếp từ khung lý thuyết phân tích tình báo (51% câu đáp án dài nhất là đúng). 73 câu đã lộ mới hỏi 1 đỉnh của Diamond Model (Capability), mục đích chung của TLP và 1 bước của ACH -> 31 câu ẩn sẽ hỏi các phần còn lại của những mô hình này.",
      predictedTopics: [
        {
          topic: "1. Các Mô hình Phân tích Còn Khuyết: Diamond Model, Pyramid of Pain & Kill Chain",
          points: [
            "<strong>4 Đỉnh của Diamond Model:</strong> <strong>Adversary</strong> (kẻ tấn công), <strong>Capability</strong> (công cụ/kỹ thuật), <strong>Infrastructure</strong> (hạ tầng mạng/C2), <strong>Victim</strong> (mục tiêu bị nhắm tới). Hai trục chính là Trục Xã hội - Chính trị (Adversary–Victim) và Trục Công nghệ (Capability–Infrastructure).",
            "<strong>Pyramid of Pain (Tháp Nỗi Đau từ dễ đổi đến khó đổi nhất):</strong> Hash Values (dễ đổi nhất) -> IP Addresses -> Domain Names -> Network/Host Artifacts -> Tools -> <strong>TTPs (Đỉnh tháp — gây tốn kém nhất cho kẻ tấn công khi bị phát hiện)</strong>.",
            "<strong>7 Pha Cyber Kill Chain:</strong> Reconnaissance -> Weaponization -> Delivery -> Exploitation -> Installation -> Command & Control (C2) -> Actions on Objectives."
          ]
        },
        {
          topic: "2. Phân cấp Màu TLP 2.0 & Tiêu chuẩn Chia sẻ STIX / TAXII",
          points: [
            "<strong>4 Nhãn Traffic Light Protocol (TLP 2.0):</strong> <code>TLP:RED</code> (chỉ cá nhân nhận trực tiếp, cấm chia sẻ tiếp); <code>TLP:AMBER</code> / <code>TLP:AMBER+STRICT</code> (chia sẻ giới hạn trong nội bộ tổ chức/khách hàng cần biết); <code>TLP:GREEN</code> (chia sẻ trong cộng đồng bảo mật, cấm đăng công khai lên Internet); <code>TLP:CLEAR</code> (công khai không giới hạn).",
            "<strong>STIX vs TAXII:</strong> <strong>STIX</strong> là ngôn ngữ định dạng dữ liệu JSON có cấu trúc để mô tả thông tin tình báo; <strong>TAXII</strong> là giao thức truyền tải ứng dụng (qua HTTPS) dùng để trao đổi dữ liệu STIX."
          ]
        },
        {
          topic: "3. Thiên kiến Nhận thức (Cognitive Biases) & 6 Pha Vòng đời Tình báo",
          points: [
            "<strong>Các thiên kiến phân tích mà ACH giúp khắc phục:</strong> <strong>Confirmation bias</strong> (chỉ tìm bằng chứng ủng hộ giả thuyết có sẵn), <strong>Anchoring bias</strong> (bị lệ thuộc quá mức vào thông tin đầu tiên nhận được), <strong>Mirror-imaging</strong> (giả định đối phương suy nghĩ giống mình).",
            "<strong>6 Pha CTI Lifecycle theo đúng thứ tự:</strong> Planning & Direction (Xác định yêu cầu PIR/SIR) -> Collection -> Processing & Exploitation -> Analysis & Production -> Dissemination -> Feedback & Evaluation.",
            "<strong>Data vs Information vs Intelligence:</strong> Dữ liệu thô (Data) -> Đã xử lý/tổng hợp (Information) -> Đã phân tích ngữ cảnh để ra quyết định hành động (Actionable Intelligence)."
          ]
        }
      ]
    }
  },

  "CHFI": {
    title: "CHFI — Điều tra Số & Thu thập Chứng cứ (73/104 câu • Khuyết ~31 câu)",
    overview: "Chương CHFI gồm 52 câu Khó phân loại và 21 câu Đáp án dài là đúng. Trọng tâm là quy trình Pháp y số (Forensics), Chain of Custody, chứng cứ khả biến và phân tích hành vi lưu trú.",
    goldenSigns: [
      {
        sign: "Chain of custody",
        meaning: "Khi hỏi tài liệu ghi chép ai đã thu thập, giữ, chuyển giao và xử lý vật chứng ở mọi thời điểm để đảm bảo giá trị pháp lý trước tòa -> Chọn ngay <code>Chain of custody</code>.",
        accuracy: "Đúng 100% (Lặp lại nhiều câu)"
      },
      {
        sign: "Process Hollowing (Unmapping/unsharing executable image)",
        meaning: "Kỹ thuật tạo tiến trình hợp pháp ở trạng thái tạm dừng (suspended), gỡ bỏ vùng nhớ gốc rồi nạp mã khác vào -> Chọn <code>Process Hollowing</code>.",
        accuracy: "Đúng 100%"
      },
      {
        sign: "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Run",
        meaning: "Khóa tự khởi động phổ biến ở phạm vi người dùng hiện tại trên Windows -> Chọn đường dẫn kết thúc bằng <code>CurrentVersion\\Run</code>.",
        accuracy: "Đúng 100%"
      }
    ],
    coreTopics: [
      {
        topic: "1. Nguyên tắc Vàng trong Điều tra Số (Digital Forensics)",
        points: [
          "<strong>Thứ tự ưu tiên dữ liệu khả biến (Order of Volatility - RFC 3227):</strong> Thanh ghi CPU / Cache -> Bộ nhớ RAM -> Trạng thái kết nối mạng / Bảng định tuyến -> Tiến trình đang chạy -> Ổ cứng (Disk) -> Bản sao lưu / Log lưu trữ.",
          "<strong>Không tự ý khởi động lại (Reboot) máy tính tang vật:</strong> Khởi động lại làm thay đổi tệp hệ thống và xóa sạch dữ liệu khả biến trên RAM.",
          "<strong>Write Blocker & Bit-stream Image + Hashing:</strong> Luôn dùng thiết bị chống ghi (Write Blocker) khi tạo ảnh bit-stream và đối chiếu mã băm (MD5/SHA-256) để bảo toàn giá trị pháp lý."
        ]
      }
    ],
    missing30: {
      estimatedMissing: "~31 câu còn khuyết (Hiện có 73/104 câu)",
      aiPattern: "73 câu đã lộ thiên hẳn về quy trình hiện trường và hệ điều hành Windows, bỏ khuyết 4 học phần chuẩn của CHFI: Pháp y Linux/macOS, Cấu trúc đĩa/RAID & Anti-Forensics, Điều tra Email và Pháp y Thiết bị Di động.",
      predictedTopics: [
        {
          topic: "1. Cấu trúc Lưu trữ, Slack Space, RAID & Kỹ thuật Chống Điều tra (Anti-Forensics)",
          points: [
            "<strong>File Slack (Slack Space):</strong> Phần dung lượng dư từ cuối tệp logic (EOF) đến hết Cluster vật lý — nơi có thể còn sót lại mảnh dữ liệu cũ chưa bị ghi đè; <strong>Unallocated Space</strong> là các cluster đã đánh dấu trống sau khi xóa tệp (khôi phục bằng <strong>File Carving</strong> dựa vào chữ ký Header/Footer của tệp).",
            "<strong>Anti-Forensics & Xử lý:</strong> Đổi đuôi tệp (phát hiện bằng kiểm tra <strong>Magic Bytes / File Signature Header</strong>), giấu tin trong ảnh/âm thanh (<strong>Steganography</strong> — phát hiện qua phân tích thống kê/kích thước/hash), chỉnh sửa dấu thời gian (<strong>Timestomping</strong>).",
            "<strong>RAID Forensics:</strong> <strong>RAID 0</strong> (Striping — mất 1 ổ là mất dữ liệu, không có dự phòng); <strong>RAID 1</strong> (Mirroring); <strong>RAID 5</strong> (Striping kèm Parity phân tán, tối thiểu 3 ổ, chịu lỗi 1 ổ); <strong>RAID 10</strong> (tối thiểu 4 ổ)."
          ]
        },
        {
          topic: "2. Điều tra Pháp y Hệ thống Linux & macOS (Đang khuyết hoàn toàn ở 70%)",
          points: [
            "<strong>Dấu vết quan trọng trên Linux:</strong> Nhật ký xác thực tại <code>/var/log/auth.log</code> (Debian/Ubuntu) hoặc <code>/var/log/secure</code> (RHEL/CentOS); lịch sử lệnh <code>~/.bash_history</code>; lịch sử phiên đăng nhập nhị phân <code>utmp / wtmp / btmp</code>; tác vụ định kỳ <code>crontab</code> & dịch vụ <code>systemd</code>.",
            "<strong>Hệ thống tệp ext4 & macOS:</strong> Trên Linux <code>ext4</code>, metadata của tệp lưu trong cấu trúc <strong>Inode</strong>. Trên macOS (APFS), cấu hình lưu trú và lịch sử người dùng thường nằm trong các tệp <strong>Property List (<code>.plist</code>)</strong>, Keychain và Unified Logs."
          ]
        },
        {
          topic: "3. Điều tra Email, Cơ sở dữ liệu & Thiết bị Di động (Mobile Forensics)",
          points: [
            "<strong>Điều tra giả mạo Email:</strong> Luôn phân tích đầy đủ <strong>Email Headers</strong>, đọc chuỗi dòng <code>Received:</code> theo thứ tự <strong>từ dưới lên trên (bottom-to-top)</strong> để tìm máy chủ gửi gốc đầu tiên; đối chiếu xác thực <strong>SPF, DKIM, DMARC</strong>.",
            "<strong>Cơ sở dữ liệu SQLite & SQL:</strong> Dữ liệu mới xóa hoặc chưa gộp trong SQLite thường còn lưu trong tệp nhật ký ghi trước <strong>WAL (<code>-wal</code>)</strong> hoặc <strong>Freelist pages</strong>.",
            "<strong>Thu thập Thiết bị Di động:</strong> Đặt thiết bị vào <strong>Túi chắn sóng (Faraday Bag)</strong> hoặc chế độ máy bay để ngăn xóa dữ liệu từ xa; phân biệt <strong>IMEI</strong> (nhận diện phần cứng máy) với <strong>IMSI / ICCID</strong> (nhận diện thuê bao và thẻ SIM); mức thu thập từ nông đến sâu: Logical -> File System -> Physical."
          ]
        }
      ]
    }
  },

  "ECIH": {
    title: "ECIH — Xử lý Sự cố An ninh mạng (108/154 câu • Khuyết ~46 câu)",
    overview: "Chương lớn (108 câu: 65 câu Khó phân loại, 43 câu Đáp án dài là đúng). Trọng tâm là phân biệt chính xác 6 giai đoạn xử lý sự cố (Preparation, Identification/Detection, Containment, Eradication, Recovery, Post-Incident).",
    goldenSigns: [
      {
        sign: "Recovery, since ... monitoring / validating",
        meaning: "Các câu hỏi về khôi phục từ bản sao lưu sạch, kiểm tra tính toàn vẹn dữ liệu và tiếp tục theo dõi xem sự cố có tái phát không -> Chọn đáp án bắt đầu bằng <code>Recovery, since ...</code>.",
        accuracy: "Đúng 100%"
      },
      {
        sign: "Preparation, since ... established in advance",
        meaning: "Các câu hỏi về chuẩn bị trước chính sách, quy trình liên lạc bên thứ ba, công cụ, đào tạo nhân sự trước khi sự cố xảy ra -> Chọn <code>Preparation, since ...</code>.",
        accuracy: "Đúng 100%"
      },
      {
        sign: "residual persistence mechanisms / before eradication",
        meaning: "Rủi ro nếu xóa mã độc vội vàng mà chưa điều tra hết hoặc chưa thu thập bằng chứng -> Chọn <code>Leaving residual persistence mechanisms</code> hoặc <code>Bypassing evidence gathering and forensic analysis before eradication</code>.",
        accuracy: "Đúng 100%"
      },
      {
        sign: "3-->4-->8->7->6->1-->2-->5",
        meaning: "Câu hỏi sắp xếp các bước lập kế hoạch sẵn sàng điều tra số (Forensic Readiness) -> Chọn ngay chuỗi <code>3-->4-->8->7->6->1-->2-->5</code>.",
        accuracy: "Đúng 100%"
      }
    ],
    coreTopics: [
      {
        topic: "1. Phân biệt 6 Giai đoạn Xử lý Sự cố (IH&R Process)",
        points: [
          "<strong>1. Preparation (Chuẩn bị):</strong> Xây dựng chính sách, lập đội CSIRT, chuẩn bị công cụ, đào tạo nhận thức trước sự cố.",
          "<strong>2. Identification / Detection & Analysis:</strong> Xác thực cảnh báo (Validation), phân loại mức độ ưu tiên (Incident Triage), ghi nhận sự cố (Recording).",
          "<strong>3. Containment (Ngăn chặn / Cô lập):</strong> Cô lập phạm vi bị ảnh hưởng để chống lây lan và <strong>thu thập bằng chứng pháp y</strong> trước khi xóa.",
          "<strong>4. Eradication (Loại bỏ tận gốc):</strong> Xóa sạch mã độc, gỡ bỏ toàn bộ cơ chế lưu trú phụ và vá lỗ hổng gốc rễ.",
          "<strong>5. Recovery (Khôi phục):</strong> Khôi phục từ bản backup sạch có trước thời điểm xâm nhập, kiểm tra toàn vẹn và giám sát chặt.",
          "<strong>6. Post-Incident / Lessons Learned:</strong> Họp rút kinh nghiệm (khoảng 1–2 tuần sau khi ổn định), cập nhật playbook và lưu trữ hồ sơ."
        ]
      }
    ],
    missing30: {
      estimatedMissing: "~46 câu còn khuyết (Hiện có 108/154 câu)",
      aiPattern: "Người ra đề còn để nguyên nhãn (LO#01 -> LO#09) trong đề ECIH! Ở 30% câu còn lại, đáp án đúng của AI vẫn mang cấu trúc đặc trưng '[Tên giai đoạn], since [lý do hợp lý]...' và bù vào các LO còn khuyết của Email, Cloud, Insider, OT/Mobile và Thông báo pháp lý.",
      predictedTopics: [
        {
          topic: "1. Các LO Còn Khuyết về Xử lý Sự cố Email (LO#02 Preparation & LO#04 Containment)",
          points: [
            "<strong>Chuẩn bị chống giả mạo Email (Preparation):</strong> Triển khai bộ ba xác thực tên miền <strong>SPF</strong> (danh sách IP được phép gửi), <strong>DKIM</strong> (chữ ký số chống sửa đổi nội dung), và <strong>DMARC</strong> (chính sách xử lý khi SPF/DKIM thất bại).",
            "<strong>Ngăn chặn sự cố BEC / Phishing (Containment):</strong> Thu hồi/cách ly email lừa đảo khỏi hộp thư người dùng khác, chặn URL/tên miền độc hại tại cổng mail/proxy, đồng thời <strong>thu hồi toàn bộ phiên đăng nhập đang hoạt động (Revoke active session/OAuth tokens)</strong> chứ không chỉ đổi mật khẩu."
          ]
        },
        {
          topic: "2. Xử lý Sự cố Cloud, OT/ICS & Thiết bị Di động (Ưu tiên Bảo toàn & An toàn)",
          points: [
            "<strong>Containment trên Cloud IaaS:</strong> Khi máy ảo Cloud bị xâm nhập, <strong>KHÔNG xóa/terminate hay tắt nguồn ngay</strong>; phải cô lập bằng cách đổi <strong>Security Group / Network ACL</strong> và chụp <strong>Memory + Disk Snapshot</strong> sang tài khoản điều tra riêng để giữ bằng chứng.",
            "<strong>Sự cố Mạng Công nghiệp OT / SCADA:</strong> Luôn ưu tiên <strong>an toàn con người và tính sẵn sàng vận hành vật lý</strong> lên hàng đầu; không tự ý quét lỗ hổng chủ động hoặc khởi động lại PLC khi chưa đánh giá tác động sản xuất.",
            "<strong>Sự cố Mobile / BYOD:</strong> Dùng giải pháp <strong>MDM / UEM</strong> để xóa có chọn lọc vùng dữ liệu doanh nghiệp (<strong>Enterprise Wipe / Containerization</strong>) trên thiết bị cá nhân nhân viên mà không xâm phạm dữ liệu riêng tư."
          ]
        },
        {
          topic: "3. Phân loại Insider Threat & Quy trình Phối hợp Pháp lý / Truyền thông",
          points: [
            "<strong>3 Nhóm Insider Threat:</strong> <strong>Malicious Insider</strong> (cố ý trục lợi/phá hoại), <strong>Negligent/Careless Insider</strong> (vô tình làm lộ dữ liệu do bất cẩn/bỏ qua quy trình), và <strong>Compromised Insider</strong> (nhân viên hợp lệ bị kẻ tấn công chiếm đoạt tài khoản).",
            "<strong>Phối hợp Nội bộ & Thông báo Vi phạm (Notification & Disclosure):</strong> Khi điều tra nhân sự nội bộ hoặc rò rỉ dữ liệu cá nhân, đội IH&R bắt buộc phải phối hợp chặt với <strong>Pháp chế (Legal), Nhân sự (HR) và Ban lãnh đạo</strong> trước khi đối chất hoặc công bố theo quy định pháp luật (GDPR, HIPAA, PCI-DSS)."
          ]
        }
      ]
    }
  },

  "GCFE": {
    title: "GCFE — Điều tra Pháp y Hệ thống Windows (73/104 câu • Khuyết ~31 câu)",
    overview: "ĐẶC BIỆT NHẤT NGÂN HÀNG ĐỀ: Có tới 57/73 câu (78%) thuộc nhóm ĐÁP ÁN DÀI NHẤT LÀ ĐÚNG! Bạn chỉ cần học kỹ các câu ngắn và nắm thêm 4 dấu vết thực thi/trình duyệt còn khuyết dưới đây là làm chủ hoàn toàn chương này.",
    goldenSigns: [
      {
        sign: "Đáp án dài nhất (57/73 câu - Tỉ lệ 78%!)",
        meaning: "Trong chương GCFE, hầu hết các câu hỏi tình huống phân tích NTFS ($MFT, $UsnJrnl, $LogFile), Recycle Bin ($I / $R), Volume Shadow Copies (VSC), Shellbags, LNK files đều có đáp án đúng là đoạn giải thích dài và thận trọng nhất.",
        accuracy: "57/73 câu trong chương!"
      },
      {
        sign: "Volume Shadow Copies (VSC)",
        meaning: "Trong các câu hỏi ngắn về khôi phục phiên bản cũ của tệp/cơ sở dữ liệu trình duyệt đã bị xóa hoặc ghi đè trên Windows -> Chọn ngay <code>Volume Shadow Copies</code>.",
        accuracy: "Đúng 100%"
      },
      {
        sign: "$FILE_NAME vs $STANDARD_INFORMATION / $I vs $R",
        meaning: "Chữ 'C' trong MACB lấy từ <code>$FILE_NAME</code>. Trong Recycle Bin: tệp <code>$I</code> chứa metadata (đường dẫn gốc, kích thước, thời gian xóa), còn tệp <code>$R</code> chứa nội dung dữ liệu thực của file.",
        accuracy: "Đúng 100%"
      }
    ],
    coreTopics: [
      {
        topic: "1. Tóm tắt Kiến thức Trọng tâm Đã Có Trong GCFE",
        points: [
          "<strong>Recycle Bin Windows Vista+:</strong> <code>$Ixxxxxx</code> = Metadata (đường dẫn gốc, dung lượng, timestamp xóa); <code>$Rxxxxxx</code> = Nội dung file gốc.",
          "<strong>Copy vs Move file trên NTFS:</strong> Khi <strong>Copy</strong> sang nơi mới, <code>Created</code> đổi thành thời điểm copy còn <code>Modified</code> giữ nguyên thời điểm cũ (dẫn đến Created > Modified). Khi <strong>Move cùng phân vùng</strong>, <code>$STANDARD_INFORMATION</code> giữ nguyên còn <code>$FILE_NAME</code> cập nhật.",
          "<strong>Shellbags, Jump Lists & LNK:</strong> Shellbags chứng minh người dùng đã duyệt thư mục (lưu trong <code>USRCLASS.DAT</code> / <code>NTUSER.DAT</code>); LNK & Jump Lists chứng minh mở tài liệu kèm Volume Serial Number."
        ]
      }
    ],
    missing30: {
      estimatedMissing: "~31 câu còn khuyết (Hiện có 73/104 câu)",
      aiPattern: "73 câu đã lộ bám sát giáo trình SANS FOR500 với tỉ lệ 78% đáp án dài nhất là đúng! Tuy nhiên đề mới hỏi BAM, UserAssist, SRUM mà chưa hỏi trực diện bộ ba Bằng chứng Thực thi kinh điển (Prefetch, Shimcache, Amcache), Thumbcache/Timeline và Email/Chromium chi tiết.",
      predictedTopics: [
        {
          topic: "1. Bộ ba Bằng chứng Thực thi Còn Khuyết: Prefetch, Shimcache & Amcache",
          points: [
            "<strong>Windows Prefetch (<code>C:\\Windows\\Prefetch\\*.pf</code>):</strong> Chứng minh chương trình <strong>đã thực sự chạy</strong>, lưu tổng số lần chạy (Run Count), <strong>tối đa 8 mốc thời gian chạy gần nhất</strong> (trên Win10/11) và danh sách tệp/thư mục được nạp trong 10 giây đầu (mặc định thường tắt trên ổ SSD của Windows Server nếu không bật thủ công).",
            "<strong>Shimcache (<code>AppCompatCache</code> trong SYSTEM hive):</strong> Lưu đường dẫn, kích thước và Last Modified Time của tệp thực thi nhưng <strong>chỉ ghi xuống đĩa khi hệ thống tắt máy/khởi động lại sạch (clean shutdown)</strong> và sự xuất hiện đơn thuần chưa chắc chắn 100% tệp đã chạy nếu không đối chiếu thêm artifact khác.",
            "<strong>Amcache (<code>Amcache.hve</code>):</strong> Lưu đường dẫn đầy đủ, kích thước và <strong>mã băm SHA-1</strong> của tệp thực thi ngay cả khi tệp gốc sau đó đã bị xóa khỏi ổ cứng."
          ]
        },
        {
          topic: "2. Windows Timeline, Search Index & Bộ đệm Hình thu nhỏ (Thumbcache)",
          points: [
            "<strong>Thumbcache (<code>thumbcache_*.db</code>):</strong> Lưu ảnh thu nhỏ (thumbnail) của hình ảnh/tài liệu từng hiển thị trong Explorer -> Giúp chứng minh sự tồn tại trực quan của bức ảnh ngay cả khi tệp ảnh gốc đã bị xóa sạch.",
            "<strong>Windows Activity Timeline (<code>ActivitiesCache.db</code>) & Search Index (<code>Windows.edb</code>):</strong> <code>ActivitiesCache.db</code> ghi lại lịch sử mở ứng dụng/tệp của người dùng; <code>Windows.edb</code> lập chỉ mục nội dung văn bản và metadata email/tài liệu giúp khôi phục đoạn văn bản từ tệp đã xóa."
          ]
        },
        {
          topic: "3. Chi tiết Trình duyệt Chromium, DPAPI & Hộp thư Outlook (.PST / .OST)",
          points: [
            "<strong>Cơ sở dữ liệu Chromium (Chrome / Edge):</strong> Lịch sử duyệt web, tải tệp và từ khóa tìm kiếm nằm trong tệp SQLite <code>History</code> (dấu thời gian WebKit tính bằng micro-giây từ mốc <code>1601-01-01 UTC</code>); thông tin đăng nhập lưu trong <code>Login Data</code> và Cookie được mã hóa gắn với tài khoản người dùng Windows qua <strong>DPAPI</strong>.",
            "<strong>Dữ liệu Email cục bộ trên Windows:</strong> Outlook sử dụng tệp <code>.OST</code> làm bản sao đồng bộ ngoại tuyến với máy chủ Exchange/Microsoft 365 và tệp <code>.PST</code> cho kho lưu trữ cục bộ."
          ]
        },
        {
          topic: "4. Phân biệt Kiểu Đăng nhập Windows (Logon Types) & Nhật ký Khởi động",
          points: [
            "<strong>Các kiểu Logon quan trọng khi dựng Timeline phiên làm việc:</strong> <strong>Type 2</strong> (đăng nhập trực tiếp tại bàn phím vật lý - Interactive), <strong>Type 3</strong> (truy cập qua mạng như chia sẻ tệp SMB - Network), <strong>Type 7</strong> (mở khóa màn hình - Unlock), <strong>Type 10</strong> (đăng nhập máy tính từ xa qua giao diện đồ họa - RemoteInteractive / RDP)."
          ]
        }
      ]
    }
  },

  "GCIA": {
    title: "GCIA — Phân tích Gói tin & Lưu lượng Mạng Chuyên sâu (73/104 câu • Khuyết ~31 câu)",
    overview: "Chương GCIA có 45/73 câu (62%) thuộc nhóm ĐÁP ÁN DÀI NHẤT LÀ ĐÚNG, chỉ còn 28 câu Khó phân loại (hỏi về trường bit/byte trong IP/TCP/ICMP header, Zeek, Snort, SiLK, NetFlow).",
    goldenSigns: [
      {
        sign: "Đáp án dài nhất (45/73 câu - Tỉ lệ 62%!)",
        meaning: "Các câu hỏi giải thích cơ chế hoạt động của Network TAP vs SPAN, Zeek, SiLK, NetFlow, TCP Window/Sequence, tối ưu luật Snort đều có đáp án đúng là câu dài nhất.",
        accuracy: "45/73 câu trong chương!"
      },
      {
        sign: "Type 8, Code 0 (ICMP Echo Request)",
        meaning: "Khi hỏi giá trị Type và Code của gói tin Ping (ICMP Echo Request) -> Chọn <code>Type 8, Code 0</code> (còn Echo Reply là Type 0, Code 0).",
        accuracy: "Đúng 100%"
      },
      {
        sign: "It should not be assigned an IP address",
        meaning: "Khi cấu hình cổng thu bắt gói tin (sniffing interface) của cảm biến IDS/NSM -> Để ẩn mình và bảo mật, cổng đó <code>should not be assigned an IP address</code>.",
        accuracy: "Đúng 100%"
      },
      {
        sign: "ARP Cache Poisoning / Stateless",
        meaning: "Tấn công giả mạo địa chỉ MAC của Default Gateway trong mạng LAN -> Chọn <code>ARP Cache Poisoning / Spoofing</code>. Nguyên nhân do ARP <code>is stateless and does not validate the authenticity of the sender</code>.",
        accuracy: "Đúng 100%"
      }
    ],
    coreTopics: [
      {
        topic: "1. Kiến thức Cốt lõi Về Cấu trúc Gói tin (IPv4, TCP, DNS) & Công cụ NSM",
        points: [
          "<strong>IPv4 Header Length (IHL):</strong> Mặc định không có Options là <strong>20 bytes</strong> (IHL = <code>5</code>, tối đa IHL = <code>15</code> tương ứng <code>60 bytes</code>).",
          "<strong>TCP Sequence & Flags:</strong> Hai cờ <code>SYN</code> và <code>FIN</code> mỗi cờ tiêu thụ 1 số thứ tự (phantom byte) dù không có dữ liệu payload.",
          "<strong>DNS dùng TCP port 53 khi nào?</strong> Khi Zone Transfer (AXFR) hoặc khi phản hồi UDP bật cờ <code>TC (Truncated)</code> do vượt quá kích thước chuẩn.",
          "<strong>Insertion vs Evasion trên IDS:</strong> <strong>Insertion</strong> = IDS chấp nhận gói nhưng máy đích từ chối; <strong>Evasion</strong> = IDS bỏ qua gói nhưng máy đích chấp nhận và xử lý."
        ]
      }
    ],
    missing30: {
      estimatedMissing: "~31 câu còn khuyết (Hiện có 73/104 câu)",
      aiPattern: "GCIA được AI sinh từ giáo trình SANS SEC503 (62% câu đáp án dài nhất là đúng). 73 câu đã lộ tập trung kỹ vào IPv4 và TCP nhưng chưa hỏi cấu trúc IPv6 Header, UDP Header, bảng mã Protocol Hex, phép tính bit cờ TCP ở byte 13 (BPF) và JA3/Zeek logs.",
      predictedTopics: [
        {
          topic: "1. Cấu trúc IPv6 Header & ICMPv6 (Đối xứng trực tiếp với IPv4 trong 70%)",
          points: [
            "<strong>IPv6 Header cố định 40 bytes:</strong> Loại bỏ hoàn toàn trường IHL, Fragmentation trực tiếp tại Router trung gian và <strong>KHÔNG có Header Checksum</strong> (giúp Router chuyển tiếp nhanh hơn mà không cần tính lại checksum mỗi hop).",
            "<strong>Các trường thay thế trong IPv6:</strong> <code>Hop Limit</code> thay cho TTL; <code>Next Header</code> thay cho Protocol và dùng để nối chuỗi các <strong>Extension Headers</strong> (như Fragmentation chỉ thực hiện tại máy nguồn).",
            "<strong>NDP (Neighbor Discovery Protocol - ICMPv6):</strong> Thay thế ARP bằng <strong>Neighbor Solicitation (Type 135)</strong> và <strong>Neighbor Advertisement (Type 136)</strong>; khám phá router qua Router Solicitation (133) / Router Advertisement (134)."
          ]
        },
        {
          topic: "2. UDP Header, Mã Giao thức IP (Hex/Decimal) & Các mã ICMP Còn Lại",
          points: [
            "<strong>UDP Header cố định 8 bytes:</strong> Chỉ gồm 4 trường (Source Port 2B, Destination Port 2B, Length 2B, Checksum 2B) — phi kết nối, không có số thứ tự hay cửa sổ trượt.",
            "<strong>Mã Protocol ở Byte thứ 9 của IPv4 Header:</strong> ICMP = <code>1</code> (<code>0x01</code>); TCP = <code>6</code> (<code>0x06</code>); UDP = <code>17</code> (<code>0x11</code>); GRE = <code>47</code> (<code>0x2F</code>); ESP = <code>50</code> (<code>0x32</code>); ICMPv6 = <code>58</code> (<code>0x3A</code>).",
            "<strong>Mã ICMP quan trọng khác:</strong> Echo Reply = <code>Type 0, Code 0</code>; Destination Unreachable = <code>Type 3</code> (trong đó <code>Type 3, Code 4</code> = Fragmentation Needed and DF Set dùng cho Path MTU Discovery; <code>Type 3, Code 3</code> = Port Unreachable khi quét cổng UDP đóng)."
          ]
        },
        {
          topic: "3. Phép Tính Offset & Giá trị Cờ TCP Byte 13 trong Bộ lọc BPF (tcpdump)",
          points: [
            "<strong>Vị trí Byte quan trọng trong IPv4 Header:</strong> Byte <code>0</code> (Version + IHL), Byte <code>6–7</code> (Flags + Fragment Offset), Byte <code>8</code> (TTL), Byte <code>9</code> (Protocol), Byte <code>12–15</code> (Source IP), Byte <code>16–19</code> (Destination IP).",
            "<strong>Giá trị cờ TCP tại <code>tcp[13]</code>:</strong> Nhớ dãy nhị phân từ phải sang trái: <code>FIN=1, SYN=2, RST=4, PSH=8, ACK=16, URG=32, ECE=64, CWR=128</code>. Cộng lại để đọc nhanh bộ lọc BPF: <code>SYN</code> chỉ = <code>2</code> (<code>0x02</code>); <code>SYN+ACK</code> = <code>18</code> (<code>0x12</code>); <code>FIN+ACK</code> = <code>17</code> (<code>0x11</code>); <code>PSH+ACK</code> = <code>24</code> (<code>0x18</code>); <code>RST+ACK</code> = <code>20</code> (<code>0x14</code>)."
          ]
        },
        {
          topic: "4. Giám sát Lưu lượng Mã hóa (JA3/JA4) & Công cụ Zeek / SiLK",
          points: [
            "<strong>Vân tay TLS (JA3 / JA3S / JA4 Fingerprinting):</strong> Dù TLS 1.3 mã hóa chứng chỉ máy chủ, nhà phân tích vẫn nhận diện được phần mềm client/mã độc qua mã băm các tham số bản tin <code>ClientHello</code> / <code>ServerHello</code> không mã hóa và tên miền trong trường <strong>SNI</strong> (nếu không bật ECH).",
            "<strong>Các tệp Log đặc trưng của Zeek:</strong> <code>conn.log</code> (tóm tắt mọi phiên TCP/UDP/ICMP và trạng thái kết nối), <code>dns.log</code>, <code>http.log</code>, <code>ssl.log</code>, <code>files.log</code> (mã băm tệp truyền qua mạng) và <code>weird.log</code> (bất thường giao thức).",
            "<strong>Bộ lệnh SiLK phân tích NetFlow:</strong> <code>rwfilter</code> (lọc bản ghi luồng mạng theo tiêu chí), <code>rwcut</code> (hiển thị các cột trường dữ liệu), <code>rwstats</code> / <code>rwuniq</code> (thống kê Top Talkers và gom nhóm kết nối)."
          ]
        }
      ]
    }
  },

  "Phần bổ sung": {
    title: "Phần bổ sung — 574 Câu Mới Còn Lại Từ Bộ Đề questions_answers.docx (1.109 câu)",
    overview: "Chương này gồm 574 câu hỏi mới trong tệp <code>questions_answers.docx</code> mà bộ đề chuẩn 701 câu chưa có và ít liên quan tới chủ đề bộ gốc (176 câu gần chủ đề gốc nhất đã được tách sang khóa <strong>🎯 Bổ sung sát đề gốc</strong>). Gồm 499 câu Khó phân loại + 75 câu Đáp án dài là đúng.",
    goldenSigns: [
      {
        sign: "3 Câu Trùng Nhưng Khác Đáp Án Giữa 2 Bộ Đề",
        meaning: "Đã gắn nhãn cảnh báo màu cam trực tiếp bên cạnh đáp án ở 3 câu: <strong>CCNA Câu #7</strong> (Bộ cũ chọn <code>interface gi0/0 no cdp run</code> vs Đề 1109 Câu #680 chọn <code>interface gi0/1 no cdp enable</code>), <strong>CEH Câu #41</strong> (Bộ cũ chọn <code>RADIUS</code> vs Đề 1109 Câu #873 chọn <code>NTLM</code>), <strong>CTIA Câu #2</strong> (Bộ cũ chọn <code>Technical</code> vs Đề 1109 Câu #836 chọn <code>Tactical</code>).",
        accuracy: "Lấy bộ cũ làm chuẩn + Hiện chú ý"
      },
      {
        sign: "75 Câu Đáp Án Dài Nhất Là Đúng",
        meaning: "Trong 574 câu bổ sung, có 75 câu có đáp án đúng dài vượt trội (chứa giải thích đầy đủ nguyên nhân). Hệ thống đã tự động xếp 75 câu này vào nhóm <strong>📏 Học sau: Đáp án dài là đúng</strong>.",
        accuracy: "75 câu trong Phần bổ sung"
      },
      {
        sign: "Lọc Theo Từng Chuyên Đề Trong Phần Bổ Sung",
        meaning: "Bạn có thể dùng ô <strong>Chủ đề</strong> ở thanh lọc phía trên để học riêng từng mảng trong 574 câu bổ sung: CEH (Kiểm thử & Bảo mật) (337 câu), Cloud+ (Đám mây) (70 câu), CHFI (Điều tra Số) (44 câu), GCIA (Phân tích Gói tin) (33 câu), CCNA (Hạ tầng mạng) (29 câu), CTIA (Tình báo Mối đe dọa) (22 câu), ECIH (Xử lý Sự cố) (16 câu), CSA (Phân tích SOC) (15 câu), GCFE (Windows Forensics) (8 câu).",
        accuracy: "Đủ 9 mảng chuyên đề"
      }
    ],
    coreTopics: [
      {
        topic: "1. Chi tiết 3 Câu Có Đáp Án Khác Nhau Giữa Bộ Đề Cũ (Chuẩn) & questions_answers.docx",
        points: [
          "<strong>1. CCNA Câu #7 (Tắt CDP trên cổng 10.0.0.2/30):</strong> Bộ đề cũ chọn <strong>B (<code>interface gi0/0</code> + <code>no cdp run</code>)</strong> vì IP cuối của dải <code>10.0.0.0/30</code> là <code>.2</code> nằm trên cổng <code>gi0/0</code>; trong khi file <code>questions_answers.docx</code> (Câu #680) chọn <strong>A (<code>interface gi0/1</code> + <code>no cdp enable</code>)</strong>.",
          "<strong>2. CEH Câu #41 (Bảo vệ dịch vụ LDAP chống truy vấn nặc danh):</strong> Bộ đề cũ chọn <strong>B (<code>RADIUS</code>)</strong>; trong khi file <code>questions_answers.docx</code> (Câu #873) chọn <strong>D (<code>NTLM</code>)</strong>.",
          "<strong>3. CTIA Câu #2 (Alice chia sẻ thông tin cho SOC/NOC managers):</strong> Bộ đề cũ chọn <strong>C (<code>Technical threat intelligence</code>)</strong>; trong khi file <code>questions_answers.docx</code> (Câu #836) chọn <strong>B (<code>Tactical threat intelligence</code>)</strong>."
        ]
      }
    ]
  },

  "Bổ sung sát đề gốc": {
    title: "🎯 Bổ sung sát đề gốc — 176 Câu Mới Gần Nhất Với Chủ Đề 701 Câu Gốc",
    overview: "Khóa này lọc ra 176/750 câu trong <code>questions_answers.docx</code> có nội dung gần nhất với các chủ đề của bộ 701 câu gốc (so khớp từ khóa giữa câu hỏi + đáp án với từng chủ đề và từng câu gốc). Mỗi câu được gắn lại chủ đề gốc gần nhất (<code>[Sát CCNA] ...</code>) và ghi rõ câu gốc giống nhất để học đối chiếu. Gồm 137 câu Khó phân loại + 39 câu Đáp án dài là đúng.",
    goldenSigns: [
      {
        sign: "Học Đối Chiếu Với Câu Gốc",
        meaning: "Tag xanh <strong>🎯 Sát CCNA • giống câu gốc CCNA #12</strong> trên mỗi câu cho biết câu gốc gần nhất. Học xong câu gốc thì làm ngay câu bổ sung cùng chủ đề để nhớ theo cụm.",
        accuracy: "176 câu có câu gốc đối chiếu"
      },
      {
        sign: "10 Câu Gần Như Trùng Câu Gốc",
        meaning: "Các câu có độ giống rất cao với câu gốc (thường cùng tình huống, đổi cách hỏi): Bổ sung #242 ≈ CCNA #36; Bổ sung #491 ≈ CEH #77; Bổ sung #620 ≈ GCIA #31; Bổ sung #607 ≈ CCNA #16; Bổ sung #658 ≈ CCNA #46; Bổ sung #161 ≈ ECIH #103; Bổ sung #595 ≈ CHFI #35; Bổ sung #4 ≈ CCNA #1; Bổ sung #327 ≈ CCNA #23; Bổ sung #418 ≈ CCNA #33.",
        accuracy: "Ưu tiên học trước"
      },
      {
        sign: "Lọc Theo Chủ Đề Gốc",
        meaning: "Dùng ô <strong>Chủ đề chi tiết</strong> để học theo chủ đề gốc: "+"CCNA (32 câu), GCIA (29 câu), ECIH (25 câu), CTIA (23 câu), GCFE (21 câu), Cloud+ (15 câu), CEH (12 câu), CSA (10 câu), CHFI (9 câu)"+".",
        accuracy: "Đủ 9 chương gốc"
      }
    ],
    coreTopics: [
      {
        topic: "CCNA — 32 câu",
        points: [
          "<strong>Network Access, VLAN &amp; Switching</strong>: 14 câu",
          "<strong>Routing Concepts &amp; OSPF</strong>: 13 câu",
          "<strong>Network Fundamentals &amp; Topology</strong>: 5 câu"
        ]
      },
      {
        topic: "CEH — 12 câu",
        points: [
          "<strong>Web Server, Web App &amp; SQL Injection</strong>: 4 câu",
          "<strong>Wireless, Cloud, IoT &amp; Cryptography</strong>: 3 câu",
          "<strong>Reconnaissance, Footprinting &amp; Scanning</strong>: 3 câu",
          "<strong>Malware, Sniffing &amp; Network Attacks</strong>: 2 câu"
        ]
      },
      {
        topic: "Cloud+ — 15 câu",
        points: [
          "<strong>Cloud Architecture &amp; Deployment Models</strong>: 10 câu",
          "<strong>Performance, Monitoring, Backup &amp; DR</strong>: 3 câu",
          "<strong>Cloud Security &amp; Identity Management</strong>: 1 câu",
          "<strong>Cloud Operations, Automation &amp; IaC</strong>: 1 câu"
        ]
      },
      {
        topic: "CSA — 10 câu",
        points: [
          "<strong>Windows, Linux &amp; Network Log Analysis</strong>: 5 câu",
          "<strong>SOC Operations, Workflow &amp; Architecture</strong>: 2 câu",
          "<strong>Threat Intelligence, Kill Chain &amp; Incident Response</strong>: 2 câu",
          "<strong>Use Cases, Correlation Rules &amp; Alert Triage</strong>: 1 câu"
        ]
      },
      {
        topic: "CTIA — 23 câu",
        points: [
          "<strong>Threat Intelligence Concepts, Lifecycle &amp; Types</strong>: 10 câu",
          "<strong>Cyber Threats, APT, Kill Chain &amp; Frameworks</strong>: 4 câu",
          "<strong>Data Analysis, Threat Modeling &amp; Evaluation</strong>: 4 câu",
          "<strong>Data Collection, OSINT, Feeds &amp; Enrichment</strong>: 3 câu",
          "<strong>Dissemination, STIX/TAXII, TIP &amp; Sharing</strong>: 2 câu"
        ]
      },
      {
        topic: "CHFI — 9 câu",
        points: [
          "<strong>Disk Acquisition, File Systems &amp; Data Recovery</strong>: 4 câu",
          "<strong>Windows, Linux &amp; macOS System Forensics</strong>: 3 câu",
          "<strong>Digital Forensics Process, Legal &amp; Evidence</strong>: 2 câu"
        ]
      },
      {
        topic: "ECIH — 25 câu",
        points: [
          "<strong>Web Application &amp; Email Security Incidents</strong>: 7 câu",
          "<strong>IH&amp;R Process, Preparation &amp; Risk Assessment</strong>: 6 câu",
          "<strong>Cloud, Endpoint &amp; Insider Threat Incidents</strong>: 5 câu",
          "<strong>Malware &amp; Ransomware Incident Handling</strong>: 3 câu",
          "<strong>Network &amp; DDoS Security Incidents</strong>: 2 câu",
          "<strong>First Response, Evidence Collection &amp; Forensics</strong>: 2 câu"
        ]
      },
      {
        topic: "GCFE — 21 câu",
        points: [
          "<strong>Windows File System, NTFS, $MFT &amp; USN Journal</strong>: 12 câu",
          "<strong>Registry Hives, USB &amp; Device Profiling</strong>: 8 câu",
          "<strong>Browser Forensics, Email, Search &amp; Event Logs</strong>: 1 câu"
        ]
      },
      {
        topic: "GCIA — 29 câu",
        points: [
          "<strong>TCP, UDP, DNS, HTTP &amp; Application Protocols</strong>: 17 câu",
          "<strong>TCP/IP Headers, IPv4/IPv6 &amp; Layer 2/3 Analysis</strong>: 5 câu",
          "<strong>tcpdump, Wireshark &amp; Packet/Traffic Investigation</strong>: 3 câu",
          "<strong>Network Architecture, TAP/SPAN &amp; Traffic Monitoring</strong>: 3 câu",
          "<strong>Snort, Suricata Rules &amp; IDS/IPS Evasion</strong>: 1 câu"
        ]
      }
    ]
  }
};
