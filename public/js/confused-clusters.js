// Cụm câu hỏi gần giống nhau & dễ nhầm đáp án (từ 701 câu gốc + các câu liên quan trực tiếp)
window.CONFUSED_CLUSTERS = [
  {
    "id": "siem_deploy",
    "title": "1. Mô hình triển khai SIEM & Dịch vụ SOC (Managed / Self-hosted / Hybrid / MDR)",
    "compareTip": "Phân biệt nhanh: **Self-hosted, Self-Managed** = công ty tự mua, tự cài và tự vận hành toàn bộ; **Hybrid Model, Jointly Managed** = kết hợp nội bộ + đối tác bên ngoài cùng quản lý; **Managed SIEM / Managed Detection and Response (MDR)** = thuê ngoài trọn gói giám sát 24/7 khi thiếu nhân sự.",
    "origIds": [
      213,
      247,
      248,
      251,
      291
    ],
    "relatedIds": []
  },
  {
    "id": "ti_types_ttps",
    "title": "2. Phân loại Threat Intelligence & TTPs (Strategic / Tactical / Operational / Technical)",
    "compareTip": "Mẹo 3 giây: **Strategic** = cho Lãnh đạo/CISO/CEO, xu hướng dài hạn, kinh doanh; **Tactical** = nhắc đến **TTPs** (Tactics, Techniques, Procedures), kiến trúc sư/SOC/NOC managers; **Operational** = chiến dịch tấn công sắp/đang diễn ra nhắm vào tổ chức; **Technical** = IoCs thô (IP, hash, domain) cho máy/SIEM/Tier 1.",
    "origIds": [
      186,
      225,
      240,
      245,
      246,
      286,
      302,
      303,
      306,
      310,
      311,
      313,
      315,
      316,
      318,
      322,
      333,
      334,
      369
    ],
    "relatedIds": [
      1026,
      765
    ]
  },
  {
    "id": "ti_lifecycle_models",
    "title": "3. Vòng đời Threat Intelligence, Diamond Model & Kill Chain",
    "compareTip": "Phân biệt pha: **Planning & Direction / Requirement Analysis** = xác định nhu cầu; **Collection** = thu thập thô; **Processing & Exploitation** = giải mã, chuẩn hóa (Normalization), làm giàu (Enrichment); **Analysis & Production** = phân tích tạo báo cáo; **Dissemination** = phân phối. **Diamond Model**: Adversary, Capability (công cụ/kỹ thuật), Infrastructure (C2/IP), Victim.",
    "origIds": [
      230,
      280,
      299,
      309,
      314,
      319,
      324,
      326,
      330,
      352
    ],
    "relatedIds": [
      793,
      828,
      911,
      1428,
      997,
      1137,
      1440
    ]
  },
  {
    "id": "siem_logs_alerts",
    "title": "4. Vận hành Log SIEM & Phân loại Cảnh báo (Normalization / Correlation / FP / FN)",
    "compareTip": "Phân biệt nhanh: **Log normalization** = đưa log nhiều định dạng về chuẩn chung; **Log correlation / Event correlation** = ghép chuỗi sự kiện liên quan để phát hiện tấn công; **False Positive** = báo nhầm (hợp lệ mà báo); **False Negative** = bỏ lọt tấn công (nguy hiểm nhất).",
    "origIds": [
      87,
      103,
      133,
      151,
      202,
      210,
      223,
      235,
      253,
      254,
      256,
      257,
      260,
      262,
      264,
      265,
      267,
      475,
      487
    ],
    "relatedIds": [
      1053
    ]
  },
  {
    "id": "ir_phases",
    "title": "5. Các giai đoạn Xử lý Sự cố (Triage / Containment / Eradication / Recovery / Post-Incident)",
    "compareTip": "Thứ tự chuẩn: **Preparation** (chuẩn bị trước) → **Incident Recording & Assignment / Triage** (ghi nhận & phân loại) → **Containment** (cô lập phạm vi + thu thập bằng chứng) → **Eradication** (xóa mã độc, gỡ persistence, vá lỗ hổng gốc) → **Recovery** (khôi phục từ backup sạch + theo dõi tái phát) → **Post-Incident** (rút kinh nghiệm).",
    "origIds": [
      195,
      196,
      198,
      283,
      288,
      298,
      448,
      449,
      450,
      453,
      455,
      458,
      466,
      468,
      474,
      484,
      489,
      497,
      500,
      502,
      511,
      520,
      549,
      551,
      552,
      554
    ],
    "relatedIds": [
      940,
      1421
    ]
  },
  {
    "id": "soc_roles_ir_team",
    "title": "6. Phân cấp Nhân sự SOC & Mô hình Đội Phản ứng (Tier 1/2/3 / Centralized / Distributed)",
    "compareTip": "Phân biệt vai trò: **Tier 1 (L1)** = trực cảnh báo, lọc nhiễu; **Tier 2 (L2)** = điều tra, xác minh (investigating, validating) sự cố leo thang; **Tier 3 / Threat Hunter** = săn tìm mối đe dọa ẩn, dịch ngược mã độc. Đội nhỏ 1 nhóm = **Centralized**; tập đoàn đa quốc gia nhiều chi nhánh = **Distributed**.",
    "origIds": [
      203,
      206,
      207,
      228,
      231,
      233,
      241,
      263,
      278,
      284,
      292,
      305,
      332,
      355,
      543,
      553
    ],
    "relatedIds": [
      1006
    ]
  },
  {
    "id": "forensics_process_analysis",
    "title": "7. Điều tra Số & Phân tích Mã độc (Static / Dynamic / Chain of Custody / Order of Volatility)",
    "compareTip": "Phân biệt nhanh: **Static analysis** = xem code, chuỗi, hash **không chạy file**; **Dynamic analysis** = chạy thử trong Sandbox; **Chain of custody** = sổ nhật ký bàn giao chứng cứ; **Order of Volatility** = thu dữ liệu dễ mất trước (CPU/RAM → Network → Disk).",
    "origIds": [
      218,
      237,
      375,
      376,
      377,
      378,
      379,
      380,
      381,
      382,
      384,
      389,
      392,
      429,
      444,
      452,
      471,
      473,
      477,
      480,
      481,
      482,
      483,
      485,
      495,
      496,
      499,
      503,
      504,
      506,
      604
    ],
    "relatedIds": [
      921,
      1264
    ]
  },
  {
    "id": "malware_virus_types",
    "title": "8. Phân biệt Các loại Virus, Rootkit & Mã độc (Polymorphic / Stealth / Macro / Kernel)",
    "compareTip": "Phân biệt nhanh: **Polymorphic** = tự biến đổi mã khi lây lan; **Stealth/Tunneling** = che giấu, đánh lừa AV; **Macro virus** = nhắm vào file MS Office; **Rootkit / Kernel toolkit** = ẩn tiến trình/file ở mức nhân OS (xử lý = cài lại từ nguồn sạch); **Ransomware** = mã hóa đòi tiền chuộc; **Worm** = tự lây qua mạng.",
    "origIds": [
      96,
      113,
      136,
      137,
      139,
      143,
      147,
      168,
      498,
      505,
      507,
      509
    ],
    "relatedIds": [
      917,
      1169,
      1250,
      1408
    ]
  },
  {
    "id": "web_attacks",
    "title": "9. Phân biệt Tấn công Web (SQLi / XSS / Directory Traversal / CSRF / Session Poisoning)",
    "compareTip": "Nhìn dấu hiệu đề bài: có `../` hoặc truy cập thư mục hạn chế = **Directory Traversal**; chèn `<script>` hoặc `%3Cscript%3E` = **XSS**; thao tác DB / `1=1` / chống bằng Prepared Statements = **SQL Injection**; lợi dụng cookie/phiên = **Session/Cookie Poisoning**.",
    "origIds": [
      154,
      155,
      187,
      199,
      220,
      269,
      271,
      290,
      431,
      437,
      522,
      524,
      525,
      526,
      534
    ],
    "relatedIds": [
      1204,
      748,
      808,
      847,
      1141,
      899,
      1015
    ]
  },
  {
    "id": "security_policies",
    "title": "10. Phân biệt Chính sách Bảo mật (Promiscuous / Permissive / Prudent / Paranoid)",
    "compareTip": "4 mức từ lỏng đến chặt: **Promiscuous** = mở toang không cấm gì; **Permissive** = mở sẵn, chỉ chặn dịch vụ/tấn công đã biết nguy hiểm; **Prudent** = chặn hết, chỉ mở từng dịch vụ cần thiết; **Paranoid** = cấm hoàn toàn Internet.",
    "origIds": [
      457,
      467
    ],
    "relatedIds": []
  },
  {
    "id": "ccna_switching_routing",
    "title": "11. CCNA: Switching, Native VLAN, LACP & Định tuyến (Flooding / Default / Floating Static)",
    "compareTip": "Cặp hay nhầm trong CCNA: **Unknown Unicast / ARP** → `floods out all ports except` cổng nhận; **Native VLAN** → untagged frame & tách khỏi VLAN khác; **LACP** → `active`/`passive` (loại `desirable`/`auto`); **Default route** → `0.0.0.0 0.0.0.0`; **Floating static** → đặt AD lớn hơn tuyến chính.",
    "origIds": [
      1,
      5,
      6,
      10,
      13,
      17,
      19,
      20,
      23,
      24,
      25,
      28,
      29,
      30,
      31,
      36,
      37,
      46,
      48,
      50,
      53,
      79
    ],
    "relatedIds": [
      943,
      1359,
      1029
    ]
  },
  {
    "id": "network_packets_ids",
    "title": "12. Gói tin TCP / ICMP / ARP & Cảm biến IDS (SYN / Type 8 / Insertion vs Evasion)",
    "compareTip": "Cặp hay nhầm trong GCIA/CEH: Khởi tạo TCP 3-way handshake = **SYN** (SYN & FIN đều tiêu thụ 1 Seq); Ping Request = **ICMP Type 8, Code 0** (`tracert` dùng **Type 11, Code 0**); **Insertion** = IDS nhận, đích từ chối; **Evasion** = IDS bỏ qua, đích nhận; **ARP Spoofing/Poisoning** = do ARP stateless.",
    "origIds": [
      90,
      104,
      141,
      145,
      435,
      629,
      631,
      638,
      639,
      656,
      663,
      668,
      670,
      671,
      674,
      678,
      684,
      692
    ],
    "relatedIds": [
      840,
      932
    ]
  },
  {
    "id": "cloud_models_dr",
    "title": "13. Đám mây & Phục hồi Thảm họa (IaaS / PaaS / SaaS / Hot Site / Replication)",
    "compareTip": "Phân biệt nhanh: Dùng phần mềm có sẵn không cần cài/cập nhật = **SaaS**; đẩy code lên chạy không quản OS = **PaaS**; tự quản OS/mạng/VM = **IaaS**. DR mất dữ liệu tối đa <= 1s = **Synchronous replication** + **Hot site**.",
    "origIds": [
      39,
      174,
      192,
      193,
      441,
      546
    ],
    "relatedIds": [
      771,
      908,
      1210
    ]
  },
  {
    "id": "windows_forensics_ntfs",
    "title": "14. Pháp y Windows NTFS & Registry (VSC / $FILE_NAME / $I-$R / ShellBags / SRUM)",
    "compareTip": "Phân biệt nhanh: Phục hồi file cũ bị ghi đè/xóa = **Volume Shadow Copies (VSC)**; chữ `C` trong MACB = **$FILE_NAME**; Recycle Bin: **$I** = metadata, **$R** = nội dung; **ShellBags** = chứng minh đã mở/duyệt thư mục.",
    "origIds": [
      397,
      398,
      556,
      557,
      559,
      561,
      566,
      575,
      577,
      579,
      584,
      588,
      592,
      597,
      602,
      603,
      605,
      607,
      609,
      612,
      614
    ],
    "relatedIds": [
      975
    ]
  }
];
