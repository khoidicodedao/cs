// Cẩm nang Kiến thức Cốt lõi & Dấu hiệu Đáp án Hay Đúng cho 9 Chương (701 Câu)
window.CHAPTER_GUIDES = {
  "CCNA": {
    title: "CCNA — Quản trị & Bảo mật Hạ tầng Mạng Cisco (84 câu)",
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
          "<strong>Port Security:</strong> <code>Configured MAC Addresses: 1</code> = cấu hình thủ công (manually configured). Để tự học và lưu MAC vào running-config dùng <code>sticky MAC addressing</code>. Chế độ <code>restrict</code> sẽ drop gói vi phạm + tăng bộ đếm + gửi cảnh báo mà không tắt cổng."
        ]
      },
      {
        topic: "3. Định tuyến (Routing), AD & Longest Prefix Match",
        points: [
          "<strong>Quy tắc chọn đường số 1:</strong> Router luôn ưu tiên <strong>Longest Prefix Match</strong> (tiền tố dài nhất, ví dụ ưu tiên <code>/28</code> hoặc <code>/25</code> hơn <code>/24</code>, <code>/16</code> - Câu #9, #53, #59).",
          "<strong>Chỉ số Administrative Distance (AD):</strong> Connected = <code>0</code>, Static = <code>1</code>, EIGRP Internal = <code>90</code> (Câu #56), OSPF = <code>110</code>, RIP = <code>120</code>.",
          "<strong>Floating Static Route (Đường dự phòng):</strong> Phải đặt chỉ số AD <strong>cao hơn</strong> giao thức định tuyến chính (ví dụ OSPF là 110 thì đặt AD là <code>111</code>, <code>112</code> - Câu #47; hoặc đặt AD = <code>10</code> cao hơn Static chính - Câu #48).",
          "<strong>Khi gói tin đi qua Router:</strong> Địa chỉ <strong>Source/Destination IP giữ nguyên</strong> (trừ khi có NAT), còn <strong>Source/Destination MAC thay đổi ở mỗi chặng (hop)</strong>. Ngược lại khi đi qua <strong>Switch (Layer 2)</strong> thì Source/Destination MAC giữ nguyên (Câu #32)."
        ]
      },
      {
        topic: "4. Bảo mật Thiết bị, SSH, mật khẩu & VPN",
        points: [
          "<strong>Cấu hình SSH trên Router (Câu #70):</strong> Bắt buộc có <code>ip domain-name</code> -> <code>crypto key generate rsa</code> (modulus >= 1024) -> <code>ip ssh version 2</code> -> <code>line vty 0 15</code>.",
          "<strong>Mã hóa mật khẩu:</strong> Lệnh <code>service password-encryption</code> (Type 7) giúp chống nhìn trộm mật khẩu dạng rõ (clear-text) trong running-config (Câu #41, #69). Mật khẩu băm MD5 mạnh hơn dùng <code>secret 5</code> (Câu #72).",
          "<strong>IPsec Site-to-Site VPN:</strong> Để đóng gói và mã hóa toàn bộ gói IP gốc dùng <strong>IPsec tunnel mode with ESP</strong> (Câu #11)."
        ]
      }
    ]
  },

  "CEH": {
    title: "CEH — Mũ Trắng & Kiểm Thử Xâm Nhập (84 câu)",
    overview: "Chương CEH gồm 67 câu Khó phân loại (nhiều câu hỏi tên công cụ, loại tấn công, cờ Nmap, chữ ký Snort/Wireshark) và 17 câu Đáp án dài là đúng.",
    goldenSigns: [
      {
        sign: "2-->5-->6-->1-->3-->4",
        meaning: "Câu hỏi sắp xếp thứ tự 6 bước tiến hành đánh giá bảo mật / tấn công (Câu #10) -> Chọn ngay chuỗi bắt đầu bằng <code>2-->5-->6-->1-->3-->4</code>.",
        accuracy: "Đúng 100%"
      },
      {
        sign: "Promiscuous mode",
        meaning: "Khi hỏi card mạng (NIC) thu bắt toàn bộ gói tin đi qua mạng LAN (Sniffing / Wireshark) -> Luôn chọn <code>Promiscuous mode</code>.",
        accuracy: "Đúng 100%"
      },
      {
        sign: "Firewalking",
        meaning: "Kỹ thuật dùng gói tin có TTL tăng dần để dò xem cổng nào được mở đi qua tường lửa (Firewall ACL) -> Chọn ngay <code>Firewalking</code>.",
        accuracy: "Đúng 100%"
      },
      {
        sign: "Network-based intrusion detection system (NIDS)",
        meaning: "Hệ thống phát hiện xâm nhập đặt tại điểm tập trung để giám sát lưu lượng toàn phân đoạn mạng -> Chọn <code>NIDS</code>.",
        accuracy: "Đúng 100%"
      },
      {
        sign: "Parameterized queries / Prepared statements",
        meaning: "Biện pháp phòng chống tấn công SQL Injection triệt để và hiệu quả nhất -> Luôn chọn đáp án có <code>Prepared statements</code> hoặc <code>Parameterized queries</code>.",
        accuracy: "Đúng 100%"
      }
    ],
    coreTopics: [
      {
        topic: "1. Các pha tấn công & Trinh sát (Reconnaissance / Scanning)",
        points: [
          "<strong>Ping Sweep / ICMP Echo:</strong> Kiểm tra xem máy đích có đang hoạt động (alive) hay không.",
          "<strong>Cờ TCP trong Nmap:</strong> <code>SYN scan (-sS)</code> = Half-open stealth scan; <code>Xmas scan (-sX)</code> = bật cờ FIN, PSH, URG; <code>NULL scan (-sN)</code> = không bật cờ nào; <code>ACK scan (-sA)</code> = dùng để kiểm tra quy tắc lọc của Firewall (stateful/stateless).",
          "<strong>Firewalking:</strong> Sử dụng giá trị TTL vừa vượt qua Firewall 1 hop để xác định các cổng/giao thức mà Firewall cho phép đi qua."
        ]
      },
      {
        topic: "2. Các loại tấn công Web, Mạng & Mã độc",
        points: [
          "<strong>SQL Injection (SQLi):</strong> Có dấu nháy đơn <code>' OR 1=1 --</code> hoặc <code>UNION SELECT</code>. Chống bằng Prepared Statements / Input Validation.",
          "<strong>Cross-Site Scripting (XSS):</strong> Chèn mã <code>&lt;script&gt;</code> độc hại thực thi trên trình duyệt của người dùng.",
          "<strong>Replay Attack:</strong> Kẻ tấn công bắt gói tin xác thực hợp lệ rồi phát lại để chiếm quyền truy cập.",
          "<strong>Rootkit cấp nhân (Kernel toolkit):</strong> Thay thế các thành phần nhân hệ điều hành để ẩn giấu tiến trình và tệp độc hại."
        ]
      }
    ]
  },

  "Cloud+": {
    title: "Cloud+ — Bảo mật & Vận hành Điện toán Đám mây (25 câu)",
    overview: "Chương ngắn nhất (25 câu: 22 câu Khó phân loại, 3 câu Đáp án dài là đúng). Tập trung vào mô hình dịch vụ IaaS/PaaS/SaaS, Container, lưu trữ và mạng đám mây.",
    goldenSigns: [
      {
        sign: "Serverless function / Microservices",
        meaning: "Khi đề bài nhắc đến chạy đoạn code theo sự kiện (event-driven) không cần quản lý máy chủ -> Chọn <code>Serverless function</code>. Nếu tách ứng dụng lớn thành các dịch vụ độc lập -> Chọn <code>Microservices</code>.",
        accuracy: "Đúng 100%"
      },
      {
        sign: "Network flow logs / API rate limiting",
        meaning: "Kiểm tra lưu lượng mạng bị chặn giữa các subnet trên Cloud -> Chọn <code>Network flow logs</code>. Chống quá tải hoặc lạm dụng API -> Chọn <code>API rate limiting</code>.",
        accuracy: "Đúng 100%"
      },
      {
        sign: "Archive tier + Private repositories",
        meaning: "Lưu trữ dữ liệu tuân thủ lâu năm ít truy cập chi phí rẻ nhất -> Chọn <code>Archive tier</code>. Bảo mật container image -> <code>Store container images in private repositories</code>.",
        accuracy: "Đúng 100%"
      }
    ],
    coreTopics: [
      {
        topic: "1. Mô hình Dịch vụ & Kiến trúc Cloud",
        points: [
          "<strong>IaaS:</strong> Thuê hạ tầng máy ảo, mạng, ổ cứng (khách hàng tự quản lý OS và ứng dụng).",
          "<strong>PaaS:</strong> Cung cấp môi trường nền tảng để nhà phát triển triển khai code mà không cần quản lý OS bên dưới.",
          "<strong>SaaS:</strong> Phần mềm hoàn chỉnh dùng ngay qua trình duyệt.",
          "<strong>DHCP Scope Exhaustion trên Cloud Subnet:</strong> Khi tạo thêm VM mới mà không nhận được IP -> Nguyên nhân là <code>Not enough addresses are available</code> trong subnet."
        ]
      }
    ]
  },

  "CSA": {
    title: "CSA — Chuyên viên Phân tích SOC (108 câu)",
    overview: "Chương lớn (108 câu: 74 câu Khó phân loại, 34 câu Đáp án dài là đúng). Xoay quanh vận hành SOC (Tier 1, Tier 2, Tier 3), SIEM, phân tích Log và xử lý sự cố.",
    goldenSigns: [
      {
        sign: "Security Analyst - Level 2 (Tier 2)",
        meaning: "Khi hỏi ai có nhiệm vụ điều tra sâu (investigating, validating) các cảnh báo do Tier 1 chuyển lên -> Chọn <code>Security Analyst - Level 2</code>.",
        accuracy: "Đúng 100%"
      },
      {
        sign: "Isolate ... workstation and revoke remote access",
        meaning: "Khi phát hiện máy trạm nhân viên bị nhiễm mã độc / xâm nhập -> Hành động ngăn chặn (Containment) đúng chuẩn luôn là <code>Isolate workstation</code> (cô lập máy khỏi mạng).",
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
          "<strong>Tier 2 (Incident Responder):</strong> Điều tra chuyên sâu các sự cố do Tier 1 leo thang lên, phân tích phạm vi ảnh hưởng và đề xuất phương án xử lý.",
          "<strong>Tier 3 (Threat Hunter / SME):</strong> Chủ động săn tìm mối đe dọa ẩn (Threat Hunting), phân tích dịch ngược mã độc (Malware Disassembly).",
          "<strong>HTTP Status Codes trong Log Web:</strong> <code>200</code> (OK), <code>301/302</code> (Redirect), <code>401/403</code> (Lỗi xác thực/phân quyền - nhiều 401/403 liên tiếp là dấu hiệu Brute-force hoặc dò quét), <code>404</code> (Dò tìm đường dẫn/file), <code>500</code> (Lỗi máy chủ, thường xuất hiện khi thử nghiệm SQLi/Exploit)."
        ]
      }
    ]
  },

  "CTIA": {
    title: "CTIA — Tình báo Mối đe dọa Mạng (73 câu)",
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
          "<strong>1. Strategic (Chiến lược):</strong> Dành cho <strong>Ban lãnh đạo (C-level, Board, Executive)</strong>, nội dung phi kỹ thuật về xu hướng địa chính trị, rủi ro kinh doanh, tài chính dài hạn.",
          "<strong>2. Tactical (Chiến thuật):</strong> Dành cho <strong>Kiến trúc sư bảo mật, Quản trị hệ thống, SOC Lead</strong>, tập trung vào <strong>TTPs (Tactics, Techniques, Procedures)</strong> của kẻ tấn công (MITRE ATT&CK).",
          "<strong>3. Operational (Tác chiến):</strong> Dành cho <strong>Incident Response Manager / Threat Hunter</strong>, thông tin về một chiến dịch tấn công cụ thể sắp hoặc đang diễn ra (mục tiêu, động cơ, thời점).",
          "<strong>4. Technical (Kỹ thuật):</strong> Dành cho <strong>SOC Tier 1 / Hệ thống SIEM, Firewall, IDS</strong>, gồm các chỉ dấu <strong>IoCs</strong> ngắn hạn như địa chỉ IP độc hại, tên miền C2, mã băm file (MD5/SHA256)."
        ]
      }
    ]
  },

  "CHFI": {
    title: "CHFI — Điều tra Số & Thu thập Chứng cứ (73 câu)",
    overview: "Chương CHFI gồm 52 câu Khó phân loại và 21 câu Đáp án dài là đúng. Trọng tâm là quy trình Pháp y số (Forensics), Chain of Custody, thu thập chứng cứ khả biến (Volatile) và Registry Windows.",
    goldenSigns: [
      {
        sign: "Chain of custody",
        meaning: "Khi hỏi tài liệu ghi chép ai đã thu thập, giữ, chuyển giao và xử lý vật chứng ở mọi thời điểm để đảm bảo giá trị pháp lý trước tòa -> Chọn ngay <code>Chain of custody</code>.",
        accuracy: "Đúng 100% (Lặp lại nhiều câu)"
      },
      {
        sign: "Process Hollowing (Unmapping/unsharing executable image)",
        meaning: "Kỹ thuật tạo tiến trình hợp pháp ở trạng thái tạm dừng (suspended), gỡ bỏ vùng nhớ gốc (unmapping) rồi tiêm mã độc vào -> Chọn <code>Process Hollowing</code> hoặc mô tả có chữ <code>Unmapping/unsharing the executable image</code>.",
        accuracy: "Đúng 100%"
      },
      {
        sign: "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Run",
        meaning: "Khóa Registry phổ biến nhất mà mã độc dùng để tự khởi động cùng người dùng hiện tại (Persistence) -> Chọn đường dẫn kết thúc bằng <code>CurrentVersion\\Run</code>.",
        accuracy: "Đúng 100%"
      }
    ],
    coreTopics: [
      {
        topic: "1. Nguyên tắc Vàng trong Điều tra Số (Digital Forensics)",
        points: [
          "<strong>Thứ tự ưu tiên thu thập dữ liệu khả biến (Order of Volatility - RFC 3227):</strong> Thanh ghi CPU / Cache -> Bộ nhớ RAM -> Trạng thái kết nối mạng / Bảng định tuyến -> Tiến trình đang chạy -> Ổ cứng (Disk) -> Bản sao lưu / Log từ xa.",
          "<strong>Không tự ý khởi động lại (Reboot) máy tính tang vật:</strong> Vì khi boot lại, các tệp hệ thống và dấu vết trên RAM sẽ bị thay đổi, làm hỏng tính toàn vẹn của bằng chứng.",
          "<strong>Write Blocker & Bit-stream Image + Hashing (MD5/SHA-256):</strong> Luôn dùng thiết bị chống ghi (Write Blocker) khi tạo bản sao bit-by-bit và tính mã băm để chứng minh bản sao giống hệt bản gốc."
        ]
      }
    ]
  },

  "ECIH": {
    title: "ECIH — Xử lý Sự cố An ninh mạng (108 câu)",
    overview: "Chương lớn (108 câu: 65 câu Khó phân loại, 43 câu Đáp án dài là đúng). Trọng tâm là phân biệt chính xác 6 giai đoạn xử lý sự cố (Preparation, Identification/Detection, Containment, Eradication, Recovery, Follow-up/Post-Incident).",
    goldenSigns: [
      {
        sign: "Recovery, since ... monitoring / validating",
        meaning: "Các câu hỏi về việc khôi phục từ bản sao lưu sạch, kiểm tra tính toàn vẹn dữ liệu và tiếp tục theo dõi xem sự cố có tái phát không -> Luôn chọn đáp án bắt đầu bằng <code>Recovery, since ...</code>.",
        accuracy: "Đúng 100%"
      },
      {
        sign: "Preparation, since ... established in advance",
        meaning: "Các câu hỏi về chuẩn bị trước chính sách, quy trình liên lạc bên thứ ba, công cụ, đào tạo nhân sự trước khi sự cố xảy ra -> Luôn chọn <code>Preparation, since ...</code>.",
        accuracy: "Đúng 100%"
      },
      {
        sign: "residual persistence mechanisms / before eradication",
        meaning: "Khi hỏi rủi ro nếu xóa mã độc vội vàng mà chưa điều tra hết hoặc chưa thu thập bằng chứng -> Chọn đáp án có <code>Leaving residual persistence mechanisms</code> hoặc <code>Bypassing evidence gathering and forensic analysis before eradication</code>.",
        accuracy: "Đúng 100%"
      },
      {
        sign: "3-->4-->8->7->6->1-->2-->5",
        meaning: "Câu hỏi sắp xếp các bước xử lý sự cố trong ECIH -> Chọn ngay chuỗi <code>3-->4-->8->7->6->1-->2-->5</code>.",
        accuracy: "Đúng 100%"
      }
    ],
    coreTopics: [
      {
        topic: "1. Phân biệt 6 Giai đoạn Xử lý Sự cố (IH&R Process)",
        points: [
          "<strong>1. Preparation (Chuẩn bị):</strong> Xây dựng chính sách, lập đội CSIRT, chuẩn bị công cụ forensic, đào tạo nhận thức trước khi có sự cố.",
          "<strong>2. Identification / Detection & Analysis (Phát hiện & Phân tích):</strong> Xác nhận sự cố, phân loại mức độ nghiêm trọng (Incident Triage), ghi nhận sự cố (Incident Recording).",
          "<strong>3. Containment (Ngăn chặn / Cô lập):</strong> Tách hệ thống nhiễm khỏi mạng để ngăn lây lan, đồng thời <strong>thu thập bằng chứng pháp y (Forensic imaging)</strong> trước khi xóa.",
          "<strong>4. Eradication (Loại bỏ tận gốc):</strong> Xóa sạch mã độc, gỡ bỏ các backdoor / persistence, vá lỗ hổng gốc rễ (Fixing the underlying vulnerability).",
          "<strong>5. Recovery (Khôi phục):</strong> Đưa hệ thống trở lại vận hành từ bản backup sạch (xác nhận backup có trước thời điểm bị xâm nhập) và giám sát chặt chẽ.",
          "<strong>6. Post-Incident / Lessons Learned:</strong> Họp rút kinh nghiệm, cập nhật quy trình và hoàn thiện báo cáo."
        ]
      }
    ]
  },

  "GCFE": {
    title: "GCFE — Điều tra Pháp y Hệ thống Windows (73 câu)",
    overview: "ĐẶC BIỆT NHẤT NGÂN HÀNG ĐỀ: Có tới 57/73 câu (78%) thuộc nhóm ĐÁP ÁN DÀI NHẤT LÀ ĐÚNG! Bạn chỉ cần học kỹ 16 câu Khó phân loại là nắm chắc gần như tuyệt đối chương này!",
    goldenSigns: [
      {
        sign: "Đáp án dài nhất (57/73 câu - Tỉ lệ 78%!)",
        meaning: "Trong chương GCFE, hầu hết các câu hỏi tình huống phân tích NTFS ($MFT, $UsnJrnl, $LogFile), Recycle Bin ($I / $R), Volume Shadow Copies (VSC), Shellbags, LNK files đều có đáp án đúng là một đoạn giải thích dài và đầy đủ nhất.",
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
        topic: "1. Tóm tắt 16 Câu Ngắn (Khó phân loại) Cần Nhớ Trong GCFE",
        points: [
          "<strong>Recycle Bin Windows Vista+:</strong> <code>$Ixxxxxx</code> = Metadata (đường dẫn gốc, dung lượng, timestamp xóa); <code>$Rxxxxxx</code> = Nội dung file gốc.",
          "<strong>Copy vs Move file trên NTFS:</strong> Khi <strong>Copy</strong> sang nơi mới, thời gian <code>Created</code> bị đổi thành thời điểm copy còn <code>Modified</code> vẫn giữ nguyên thời điểm cũ (dẫn đến Created > Modified).",
          "<strong>Prefetch (<code>.pf</code>):</strong> Bằng chứng chương trình đã từng được thực thi (Evidence of Execution), lưu số lần chạy và thời điểm chạy gần nhất.",
          "<strong>Shellbags:</strong> Chứng minh người dùng đã từng mở/duyệt vào một thư mục (kể cả thư mục trên USB hoặc mạng đã bị xóa).",
          "<strong>Jump Lists & LNK files:</strong> Chứng minh người dùng đã mở tệp tài liệu, lưu cả thông tin Volume Serial Number và MAC address của máy chứa tệp."
        ]
      }
    ]
  },

  "GCIA": {
    title: "GCIA — Phân tích Gói tin & Lưu lượng Mạng Chuyên sâu (73 câu)",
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
        meaning: "Tấn công giả mạo địa chỉ MAC của Default Gateway trong mạng LAN -> Chọn <code>ARP Cache Poisoning / Spoofing</code>. Nguyên nhân ARP dễ bị giả mạo là vì <code>It is stateless and does not validate the authenticity of the sender</code>.",
        accuracy: "Đúng 100%"
      }
    ],
    coreTopics: [
      {
        topic: "1. Kiến thức Cốt lõi Về Cấu trúc Gói tin (IP, TCP, UDP, ICMP) & Công cụ NSM",
        points: [
          "<strong>IPv4 Header Length (IHL):</strong> Mặc định không có Options là <strong>20 bytes</strong> (IHL = <code>5</code>, vì 5 × 4 bytes = 20). Nếu gói IPv4 có thêm Options thì IHL > 5 (tức > 20 bytes).",
          "<strong>TCP 3-Way Handshake:</strong> <code>SYN</code> -> <code>SYN-ACK</code> -> <code>ACK</code>. Khi nhận gói kế tiếp, số <code>Acknowledgement number</code> báo hiệu số thứ tự byte tiếp theo mà bên nhận mong đợi (next expected sequence number).",
          "<strong>DNS dùng TCP port 53 khi nào?</strong> Khi thực hiện Zone Transfer (AXFR) hoặc khi gói phản hồi UDP bị cắt cụt (cờ <code>TC - Truncated</code> bật do lớn hơn 512 bytes) -> Client sẽ gửi lại truy vấn bằng <strong>TCP</strong>.",
          "<strong>Công cụ NSM:</strong> <strong>Network TAP</strong> (thiết bị phần cứng thụ động sao chép 100% lưu lượng kể cả gói lỗi mà không bị rớt gói như cổng SPAN); <strong>Zeek (Bro)</strong> (phân tích lưu lượng hướng sự kiện tạo log chi tiết); <strong>SiLK</strong> (bộ công cụ thu thập và phân tích NetFlow quy mô lớn); <strong>Scapy / Hping3</strong> (chế tạo gói tin tùy chỉnh - packet crafting)."
        ]
      }
    ]
  }
};
