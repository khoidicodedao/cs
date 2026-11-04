window.QUESTION_BANK = [
  {
    "id": 1,
    "originalNum": 1,
    "chapter": "CCNA",
    "topic": "[CCNA-C01] Network Fundamentals & Topology",
    "question": "Refer to the exhibit. Host A sent a data frame destined for host D. What does the switch do when it receives the frame from host A?",
    "images": [
      "/images/image1.png"
    ],
    "options": {
      "A": "It drops the frame from the switch CAM table.",
      "B": "It floods the frame out of all ports except port Fa0/1.",
      "C": "It shuts down the port Fa0/1 and places it in err-disable mode.",
      "D": "It experiences a broadcast storm."
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 2,
    "originalNum": 2,
    "chapter": "CCNA",
    "topic": "[CCNA-C01] Network Fundamentals & Topology",
    "question": "Refer to the exhibit. Which action is expected from SW1 when the untagged frame is received on the GigabitEthernet0/1 interface?",
    "images": [
      "/images/image2.png"
    ],
    "options": {
      "A": "The frame is processed in VLAN 1",
      "B": "The frame is processed in VLAN 11",
      "C": "The frame is processed in VLAN 5",
      "D": "The frame is dropped"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": "Untagged frames on a trunk port are associated with the native VLAN. The configuration shows 'switchport trunk native vlan 5', so untagged frames are processed in VLAN 5."
  },
  {
    "id": 3,
    "originalNum": 3,
    "chapter": "CCNA",
    "topic": "[CCNA-C01] Network Fundamentals & Topology",
    "question": "How do TCP and UDP differ in the way they guarantee packet delivery?",
    "images": [],
    "options": {
      "A": "TCP uses checksum, acknowledgement, and retransmissions, and UDP uses checksums only.",
      "B": "TCP uses two-dimensional parity checks, checksums, and cyclic redundancy checks and UDP uses retransmissions only.",
      "C": "TCP uses checksum, parity checks, and retransmissions, and UDP uses acknowledgements only.",
      "D": "TCP uses retransmissions, acknowledgement and parity checks and UDP uses cyclic redundancy checks only."
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": "TCP provides reliable delivery through sequence numbers, acknowledgments, retransmissions, and checksums. UDP only provides optional checksums for error detection."
  },
  {
    "id": 4,
    "originalNum": 4,
    "chapter": "CCNA",
    "topic": "[CCNA-C01] Network Fundamentals & Topology",
    "question": "What is difference regarding reliability and communication type between TCP and UDP?",
    "images": [],
    "options": {
      "A": "TCP is reliable and is a connectionless protocol; UDP is not reliable and is a connection-oriented protocol.",
      "B": "TCP is not reliable and is a connectionless protocol; UDP is reliable and is a connection-oriented protocol.",
      "C": "TCP is reliable and is a connection-oriented protocol; UDP is not reliable and is a connectionless protocol.",
      "D": "TCP is not reliable and is a connection-oriented protocol; UDP is reliable and is a connectionless protocol."
    },
    "answer": "C",
    "difficulty": "Trung bình",
    "explanation": "TCP is connection-oriented and provides reliable data delivery with acknowledgments and retransmissions. UDP is connectionless and provides unreliable, best-effort delivery."
  },
  {
    "id": 5,
    "originalNum": 5,
    "chapter": "CCNA",
    "topic": "[CCNA-C01] Network Fundamentals & Topology",
    "question": "Refer to the exhibit. PC1 is trying to ping PC3 for the first time and sends out an ARP to S1 Which action is taken by S1?",
    "images": [
      "/images/image3.png"
    ],
    "options": {
      "A": "It forwards it out G0/3 only",
      "B": "It is flooded out every port except G0/0.",
      "C": "It drops the frame.",
      "D": "It forwards it out interface G0/2 only."
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 6,
    "originalNum": 6,
    "chapter": "CCNA",
    "topic": "[CCNA-C01] Network Fundamentals & Topology",
    "question": "How is the native VLAN secured in a network?",
    "images": [],
    "options": {
      "A": "separate from other VLANs within the administrative domain",
      "B": "give it a value in the private VLAN range",
      "C": "assign it as VLAN 1",
      "D": "configure it as a different VLAN ID on each end of the link"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 7,
    "originalNum": 7,
    "chapter": "CCNA",
    "topic": "[CCNA-C01] Network Fundamentals & Topology",
    "question": "Refer to the exhibit. An administrator must turn off the Cisco Discovery Protocol on the port configured with address last usable address in the 10.0.0.0/30 subnet. Which command set meets the requirement?",
    "images": [
      "/images/image4.jpg"
    ],
    "options": {
      "A": "interface gi0/1 no cdp enable",
      "B": "interface gi0/0 no cdp run",
      "C": "interface gi0/0 no cdpadvertise-v2",
      "D": "interface gi0/1 clear cdp table"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 8,
    "originalNum": 8,
    "chapter": "CCNA",
    "topic": "[CCNA-C01] Network Fundamentals & Topology",
    "question": "Refer to the exhibit. Which statement about the interface that generated the output is true?",
    "images": [
      "/images/image5.png"
    ],
    "options": {
      "A": "A syslog message is generated when a violation occurs.",
      "B": "One secure MAC address is manually configured on the interface.",
      "C": "One secure MAC address is dynamically learned on the interface.",
      "D": "Five secure MAC addresses are dynamically learned on the interface."
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": "The output shows 'Configured MAC Addresses: 1' and 'Total MAC Addresses: 1', indicating one secure MAC address is manually configured on the interface."
  },
  {
    "id": 9,
    "originalNum": 9,
    "chapter": "CCNA",
    "topic": "[CCNA-C01] Network Fundamentals & Topology",
    "question": "Refer to the exhibit. If R1 receives a packet destined to 172.16.1.1, to which IP address does it send the packet?",
    "images": [
      "/images/image6.jpg"
    ],
    "options": {
      "A": "192.168.14.4",
      "B": "192.168.12.2",
      "C": "192.168.13.3",
      "D": "192.168.15.5"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 10,
    "originalNum": 10,
    "chapter": "CCNA",
    "topic": "[CCNA-C01] Network Fundamentals & Topology",
    "question": "Refer to the exhibit. An engineer configures interface fa0/1 on SW1 and SW2 to pass traffic from two different VLANs. For security reasons, company policy requires the native VLAN to be set to a nondefault value. Which configuration meets this requirement?",
    "images": [
      "/images/image7.jpg"
    ],
    "options": {
      "A": "Switch(config-if)#switchport mode trunk Switch(config-if)#switchport trunk encapsulation dot1q Switch(config-if)#switchport trunk allowed vlan 100,105 Switch(config-if)#switchport trunk native vlan 3",
      "B": "Switch(config-if)#switchport mode trunk Switch(config-if)#switchport trunk encapsulation isl Switch(config-if)#switchport trunk allowed vlan 100,105 Switch(config-if)#switchport trunk native vlan 1",
      "C": "Switch(config-if)#switchport mode dynamic Switch(config-if)#switchport access vlan 100,105 Switch(config-if)#switchport trunk native vlan 1",
      "D": "Switch(config-if)#switchport mode access Switch(config-if)#switchport trunk encapsulation dot1q Switch(config-if)#switchport access vlan 100,105 Switch(config-if)#switchport trunk native vlan 3"
    },
    "answer": "A",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 11,
    "originalNum": 11,
    "chapter": "CCNA",
    "topic": "[CCNA-C01] Network Fundamentals & Topology",
    "question": "When a site-to-site VPN is configured, which IPsec mode provides encapsulation and encryption of the entire original P packet?",
    "images": [],
    "options": {
      "A": "IPsec tunnel mode with AH",
      "B": "IPsec transport mode with AH",
      "C": "IPsec tunnel mode with ESP",
      "D": "IPsec transport mode with ESP"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 12,
    "originalNum": 12,
    "chapter": "CCNA",
    "topic": "[CCNA-C01] Network Fundamentals & Topology",
    "question": "Refer to the exhibit. Which IPv6 configuration is required for R17 to successfully ping the WAN interface on R18?",
    "images": [
      "/images/image8.jpg"
    ],
    "options": {
      "A": "R17# ! no ip domain lookup ip cef ipv6 cef ! interface FastEthernet0/0 no ip address duplex auto speed auto ipv6 address 2001:DB8:2::201/64 ! Interface FastEthernet1/0 no ip address duplex auto speed auto ipv6 address 2001:DB8:3::201/64 ! no cdp log mismatch duplex ipv6 route 2001:DB8:4::/64 2001:DB8:4::302",
      "B": "R17# ! no ip domain lookup ip cef ipv6 unicast-routing ! interface FastEthernet0/0 no ip address duplex auto speed auto ipv6 address 2001:DB8:2::201/64 ! Interface FastEthernet1/0 no ip address duplex auto speed auto ipv6 address 2001:DB8:3::201/64 ! no cdp log mismatch duplex ipv6 route 2001:DB8:4::/64 2001:DB8:3::301",
      "C": "R17# ! no ip domain lookup ip cef ! interface FastEthernet0/0 no ip address duplex auto speed auto ipv6 address 2001:DB8:3::201/64 ! Interface FastEthernet1/0 no ip address duplex auto speed auto ipv6 address 2001:DB8:2::201/64 ! no cdp log mismatch duplex ipv6 route 2001:DB8:4::/64 2001:DB8:5::101",
      "D": "R17# ! no ip domain lookup ip cef ipv6 unicast-routing ! interface FastEthernet0/0 no ip address duplex auto speed auto ipv6 address 2001:DB8:2::201/64 ! Interface FastEthernet1/0 no ip address duplex auto speed auto ipv6 address 2001:DB8:3::201/64 ! no cdp log mismatch duplex ipv6 route 2001:DB8:4::/64 2001:DB8:2::201"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 13,
    "originalNum": 13,
    "chapter": "CCNA",
    "topic": "[CCNA-C01] Network Fundamentals & Topology",
    "question": "Refer to the exhibit. The DHCP server and clients are connected to the same switch. What is the next step to complete the DHCP configuration to allow clients on VLAN 1 to receive addresses from the DHCP server?",
    "images": [
      "/images/image9.png"
    ],
    "options": {
      "A": "Configure the ip dhcp snooping trust command on the interface that is connected to the DHCP client.",
      "B": "Configure the ip dhcp relay information option command on the interface that is connected to the DHCP client.",
      "C": "Configure the ip dhcp snooping trust command on the interface that is connected to the DHCP server.",
      "D": "Configure the ip dhcp relay information option command on the interface that is connected to the DHCP server."
    },
    "answer": "C",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 14,
    "originalNum": 14,
    "chapter": "CCNA",
    "topic": "[CCNA-C01] Network Fundamentals & Topology",
    "question": "Refer to the exhibit. How should the configuration be updated to allow PC1 and PC2 access to the Internet?",
    "images": [
      "/images/image10.png"
    ],
    "options": {
      "A": "Modify the configured number of the second access list",
      "B": "Change the ip nat inside source command to use interface GigabitEthernet0/0",
      "C": "Remove the overload keyword from the ip nat inside source command",
      "D": "Add either the ip nat {inside|outside} command under both interfaces"
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 15,
    "originalNum": 15,
    "chapter": "CCNA",
    "topic": "[CCNA-C01] Network Fundamentals & Topology",
    "question": "What is the role of a firewall in an enterprise network?",
    "images": [],
    "options": {
      "A": "Forwards packets based on stateless packet inspection",
      "B": "Processes unauthorized packets and allows passage to less secure segments of the network",
      "C": "determines which packets are allowed to cross from unsecured to secured networks",
      "D": "explicitly denies all packets from entering an administrative domain"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 16,
    "originalNum": 16,
    "chapter": "CCNA",
    "topic": "[CCNA-C02] Network Access, VLAN & Switching (Nhóm 1: switchport)",
    "question": "Refer to the exhibit. Switch AccSw1 has just been added to the network along with PC2. All VLANs have been implemented on AccSw2. How must the ports on AccSw2 be configured to establish Layer 2 connectivity between PC1 and PC2?",
    "images": [
      "/images/image11.png"
    ],
    "options": {
      "A": "interface GigabitEthernet1/2 switchport mode access switchport access vlan 2 ! interface GigabitEthernet1/24 switchport mode trunk",
      "B": "interface GigabitEthernet1/1 switchport mode access switchport access vlan 11 ! interface GigabitEthernet1/24 switchport mode trunk",
      "C": "interface GigabitEthernet1/24 switchport mode trunk switchport trunk allowed vlan 11, 12 ! interface GigabitEthernet1/1 switchport access vlan 11",
      "D": "interface GigabitEthernet1/2 switchport mode access switchport access vlan 12 ! interface GigabitEthernet1/24 switchport mode trunk switchport trunk allowed vlan 11, 12"
    },
    "answer": "B",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 17,
    "originalNum": 17,
    "chapter": "CCNA",
    "topic": "[CCNA-C02] Network Access, VLAN & Switching (Nhóm 1: switchport)",
    "question": "Refer to the exhibit. All VLANs are present in the VLAN database. Which command sequence must be applied to complete the configuration?",
    "images": [
      "/images/image12.png"
    ],
    "options": {
      "A": "Interface FastEthernet0/1 switchport trunk native vlan 10 switchport trunk allowed vlan 10,15",
      "B": "Interface FastEthernet0/1 switchport mode trunk switchport trunk allowed vlan 10,15",
      "C": "Interface FastEthernet0/1 switchport mode access switchport voice vlan 10",
      "D": "Interface FastEthernet0/1 switchport trunk allowed vlan add 10 vlan 10 private-vlan isolated"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 18,
    "originalNum": 18,
    "chapter": "CCNA",
    "topic": "[CCNA-C02] Network Access, VLAN & Switching (Nhóm 1: switchport)",
    "question": "Refer to the exhibit. An engineer is asked to insert the new VLAN into the existing trunk without modifying anything previously configured. Which command accomplishes this task?",
    "images": [
      "/images/image13.png"
    ],
    "options": {
      "A": "switchport trunk allowed vlan 100-104",
      "B": "switchport trunk allowed vlan add 104",
      "C": "switchport trunk allowed vlan all",
      "D": "switchport trunk allowed vlan 104"
    },
    "answer": "B",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 19,
    "originalNum": 19,
    "chapter": "CCNA",
    "topic": "[CCNA-C02] Network Access, VLAN & Switching (Nhóm 1: switchport)",
    "question": "Refer to the exhibit. An engineer has started to configure replacement switch SW1. To verify part of the configuration, the engineer issued the commands as shown and noticed that the entry for PC2 is missing. Which change must be applied to SW1 so that PC1 and PC2 communicate normally?",
    "images": [
      "/images/image14.png"
    ],
    "options": {
      "A": "SW1(config)#interface fa0/2 SW1(config-iI)#no switchport mode trunk SW1(config-iI)#no switchport trunk allowed vlan 3 SW1(config-iI)#switchport mode access",
      "B": "SW1(config)#interface fa0/1 SW1(config-iI)#no switchport access vlan 2 SW1(config-iI)#switchport trunk native vlan 2 SW1(config-iI)#switchport trunk allowed vlan 3",
      "C": "SW1(config)#interface fa0/1 SW1(config-iI)#no switchport access vlan 2 SW1(config-iI)#switchport access vlan 3 SW1(config-iI)#switchport trunk allowed vlan 2",
      "D": "SW1(config)#interface fa0/2 SW1(config-iI)#no switchport access vlan 2 SW1(config-iI)#no switchport trunk allowed vlan 3 SW1(config-iI)#switchport trunk allowed vlan 2"
    },
    "answer": "A",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 20,
    "originalNum": 20,
    "chapter": "CCNA",
    "topic": "[CCNA-C02] Network Access, VLAN & Switching (Nhóm 1: switchport)",
    "question": "Refer to the exhibit. The network administrator wants VLAN 67 traffic to be untagged between Switch 1 and Switch 2, while all other VLANs are to remain tagged. Which command accomplishes this task?",
    "images": [
      "/images/image15.png"
    ],
    "options": {
      "A": "switchport access vlan 67",
      "B": "switchport trunk allowed vlan 67",
      "C": "switchport private-vlan association host 67",
      "D": "switchport trunk native vlan 67"
    },
    "answer": "D",
    "difficulty": "Trung bình",
    "explanation": "The 'switchport trunk native vlan 67' command sets VLAN 67 as the native VLAN, meaning traffic for this VLAN will be sent untagged on the trunk link."
  },
  {
    "id": 21,
    "originalNum": 21,
    "chapter": "CCNA",
    "topic": "[CCNA-C02] Network Access, VLAN & Switching (Nhóm 1: switchport)",
    "question": "Refer to the exhibit. Two new switches are being installed. The remote monitoring team uses the support network to monitor both switches. Which configuration is the next step to establish a Layer 2 connection between the two PCs?",
    "images": [
      "/images/image16.jpg"
    ],
    "options": {
      "A": "SwitchA(config)#interface GigabitEthernet0/1 SwitchA(config-if)#switchport access vlan 500 SwitchB(config)#interface GigabitEthernet0/1 SwitchB(config-if)#switchport access vlan500",
      "B": "SwitchA(config)#interface GigabitEthernet0/1 SwitchA(config-if)#switchport mode trunk SwitchB(config)#interface GigabitEthernet0/1 SwitchB(config-if)#switchport mode trunk",
      "C": "SwitchA(config)#interface GigabitEthernet0/0 SwitchA(config-if)#switchport trunk allowed vlan 500, 550 SwitchB(config)#interface GigabitEthernet0/0 SwitchB(config-if)#switchport trunk allowed vlan 500, 550",
      "D": "SwitchA(config)#interface GigabitEthernet0/0 SwitchA(config-if)#spanning-tree portfast SwitchA(config-if)#spanning-tree bpduguard enable SwitchB(config)#interface GigabitEthernet0/0 SwitchB(config-if)#spanning-tree portfast SwitchB(config-if)#spanning-tree bpduguard enable"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 22,
    "originalNum": 22,
    "chapter": "CCNA",
    "topic": "[CCNA-C02] Network Access, VLAN & Switching (Nhóm 1: switchport)",
    "question": "Refer to the exhibit. How will switch SW2 handle traffic from VLAN 10 on SW1?",
    "images": [
      "/images/image17.png"
    ],
    "options": {
      "A": "It sends the traffic to VLAN 10.",
      "B": "It sends the traffic to VLAN 100.",
      "C": "It drops the traffic.",
      "D": "It sends the traffic to VLAN 1."
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": "Since SW-1 has native VLAN 10 configured, traffic from VLAN 10 is sent untagged. SW-2 has native VLAN 100, so it will interpret the untagged traffic as belonging to VLAN 100 due to the VLAN mismatch."
  },
  {
    "id": 23,
    "originalNum": 23,
    "chapter": "CCNA",
    "topic": "[CCNA-C02] Network Access, VLAN & Switching (Nhóm 1: switchport)",
    "question": "Refer to the exhibit. The entire MAC address table for SW1 is shown here: What does SW1 do when Br-4 sends a frame for Br-2",
    "images": [
      "/images/image18.jpg"
    ],
    "options": {
      "A": "It performs a lookup in the MAC address table for Br-4 and discards toe frame due to a missing entry.",
      "B": "It floods the frame out or all ports except on the port where Br-2 is connected.",
      "C": "It Inserts the source MAC address and port into the forwarding table and forwards the frame to Br-2.",
      "D": "It maps the Layer 2 MAC address for Fa0/3 to the Layer 3 IP address and towards the frame."
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 24,
    "originalNum": 24,
    "chapter": "CCNA",
    "topic": "[CCNA-C02] Network Access, VLAN & Switching (Nhóm 1: switchport)",
    "question": "Refer to Exhibit. Which action do the switches take on the trunk link?",
    "images": [
      "/images/image19.png"
    ],
    "options": {
      "A": "The trunk does not form and the ports go into an err-disabled status.",
      "B": "The trunk forms but the mismatched native VLANs are merged into a single broadcast domain.",
      "C": "The trunk does not form, but VLAN 99 and VLAN 999 are allowed to traverse the link.",
      "D": "The trunk forms but VLAN 99 and VLAN 999 are in a shutdown state."
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": "The trunk still forms with mismatched native VLANs and the traffic can flow between mismatched switches. But the two VLANs effectively merge due to the native VLAN mismatch."
  },
  {
    "id": 25,
    "originalNum": 25,
    "chapter": "CCNA",
    "topic": "[CCNA-C02] Network Access, VLAN & Switching (Nhóm 1: switchport)",
    "question": "Refer to the exhibit. After the switch configuration, the ping test fails between PC A and PC B. Based on the output for switch 1, which error must be corrected?",
    "images": [
      "/images/image20.png"
    ],
    "options": {
      "A": "The PCs are in the incorrect VLAN.",
      "B": "All VLANs are not enabled on the trunk.",
      "C": "Access mode is configured on the switch ports.",
      "D": "There is a native VLAN mismatch."
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 26,
    "originalNum": 26,
    "chapter": "CCNA",
    "topic": "[CCNA-C02] Network Access, VLAN & Switching (Nhóm 1: switchport)",
    "question": "Which Layer 2 switch function encapsulates packets for different VLANs so that the packets traverse the same port and maintain traffic separation between the VLANs?",
    "images": [],
    "options": {
      "A": "VLAN numbering",
      "B": "VLAN DSCP",
      "C": "VLAN tagging",
      "D": "VLAN marking"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 27,
    "originalNum": 27,
    "chapter": "CCNA",
    "topic": "[CCNA-C02] Network Access, VLAN & Switching (Nhóm 1: switchport)",
    "question": "On a corporate network, hosts on the same VLAN can communicate with each other, but they are unable to communicate with hosts on different VLANs. What is needed to allow communication between the VLANs?",
    "images": [],
    "options": {
      "A": "a router with subinterfaces configured on the physical interface that is connected to the switch",
      "B": "a router with an IP address on the physical interface connected to the switch",
      "C": "a switch with an access link that is configured between the switches",
      "D": "a switch with a trunk link that is configured between the switches"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": "Inter-VLAN routing requires a router (or Layer 3 switch). A router with subinterfaces (router-on-a-stick) allows communication between different VLANs by routing traffic between them."
  },
  {
    "id": 28,
    "originalNum": 28,
    "chapter": "CCNA",
    "topic": "[CCNA-C02] Network Access, VLAN & Switching (Nhóm 1: switchport)",
    "question": "A port security violation has occurred on a switch port due to the maximum MAC address count being exceeded Which command must be configured to increment the security-violation count and forward an SNMP trap?",
    "images": [],
    "options": {
      "A": "switchport port-security violation access",
      "B": "switchport port-security violation protect",
      "C": "switchport port-security violation restrict",
      "D": "switchport port-security violation shutdown"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 29,
    "originalNum": 29,
    "chapter": "CCNA",
    "topic": "[CCNA-C02] Network Access, VLAN & Switching (Nhóm 1: switchport)",
    "question": "A network administrator enabled port security on a switch interface connected to a printer. What is the next configuration action in order to allow the port to learn the MAC address of the printer and insert it into the table automatically?",
    "images": [],
    "options": {
      "A": "enable dynamic MAC address learning",
      "B": "implement static MAC addressing.",
      "C": "enable sticky MAC addressing",
      "D": "implement auto MAC address learning"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 30,
    "originalNum": 30,
    "chapter": "CCNA",
    "topic": "[CCNA-C02] Network Access, VLAN & Switching (Nhóm 1: switchport)",
    "question": "What occurs to frames during the process of frame flooding?",
    "images": [],
    "options": {
      "A": "Frames are sent to all ports, including those that are assigned to other VLANs.",
      "B": "Frames are sent to every port on the switch that has a matching entry in MAC address table.",
      "C": "Frames are sent to every port on the switch in the same VLAN except from the originating port.",
      "D": "Frames are sent to every port on the switch in the same VLAN."
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": "Frame flooding occurs when a switch doesn't know the destination MAC address. It sends the frame to all ports in the same VLAN except the port where the frame was received."
  },
  {
    "id": 31,
    "originalNum": 31,
    "chapter": "CCNA",
    "topic": "[CCNA-C02] Network Access, VLAN & Switching (Nhóm 1: switchport)",
    "question": "What is a function of a Layer 3 switch?",
    "images": [],
    "options": {
      "A": "move frames between endpoints limited to IP addresses",
      "B": "transmit broadcast traffic when operating in Layer 3 mode exclusively",
      "C": "forward Ethernet frames between VLANs using only MAC addresses",
      "D": "flood broadcast traffic within a VLAN"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 32,
    "originalNum": 32,
    "chapter": "CCNA",
    "topic": "[CCNA-C02] Network Access, VLAN & Switching (Nhóm 1: switchport)",
    "question": "Refer to the exhibit. Which outcome is expected when PC_A sends data to PC_B after their initial communication?",
    "images": [
      "/images/image21.jpg"
    ],
    "options": {
      "A": "The source MAC address is changed.",
      "B": "The destination MAC address is replaced with ffff.ffff.ffff.",
      "C": "The source and destination MAC addresses remain the same.",
      "D": "The switch rewrites the source and destination MAC addresses with its own."
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 33,
    "originalNum": 33,
    "chapter": "CCNA",
    "topic": "[CCNA-C02] Network Access, VLAN & Switching (Nhóm 1: switchport)",
    "question": "Refer to the exhibit. Which switch becomes the root of the spanning tree? Switch 1 - BID: 32778 0018.184e.3c00 - Switch 2 - BID: 24586 001a.e3ff.a680 - Switch 3 - BID: 28682 0022.55cf.cc00 - Switch 4 - BID: 64000 4e15.8403.08f -",
    "images": [
      "/images/image22.png"
    ],
    "options": {
      "A": "Switch 1",
      "B": "Switch 2",
      "C": "Switch 3",
      "D": "Switch 4"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 34,
    "originalNum": 34,
    "chapter": "CCNA",
    "topic": "[CCNA-C02] Network Access, VLAN & Switching (Nhóm 1: switchport)",
    "question": "An engineer must configure Interswitch VLAN communication between a Cisco switch and a third- party switch. Which action should be taken?",
    "images": [],
    "options": {
      "A": "configure IEEE 802.1p",
      "B": "configure IEEE 802.1q",
      "C": "configure ISL",
      "D": "configure DSCP"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 35,
    "originalNum": 35,
    "chapter": "CCNA",
    "topic": "[CCNA-C02] Network Access, VLAN & Switching (Nhóm 1: switchport)",
    "question": "Refer to the exhibit. When PC-A sends traffic to PC-B, which network component is in charge of receiving the packet from PC-A verifying the IP addresses, and forwarding the packet to PC-B?",
    "images": [
      "/images/image23.png"
    ],
    "options": {
      "A": "Layer 2 switch",
      "B": "Router",
      "C": "Load balancer",
      "D": "firewall"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 36,
    "originalNum": 36,
    "chapter": "CCNA",
    "topic": "[CCNA-C02] Network Access, VLAN & Switching (Nhóm 1: switchport)",
    "question": "Refer to the exhibit. An engineer built a new L2 LACP EtherChannel between SW1 and SW2 and executed these show commands to verify the work establish an LACP port channel?",
    "images": [
      "/images/image24.jpg"
    ],
    "options": {
      "A": "Change the channel-group mode on SW1 to desirable",
      "B": "Change the channel-group mode on SW1 to active or passive",
      "C": "Change the channel-group mode on SW2 to auto",
      "D": "Configure the interface port-channel 1 command on both swtiches"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 37,
    "originalNum": 37,
    "chapter": "CCNA",
    "topic": "[CCNA-C02] Network Access, VLAN & Switching (Nhóm 1: switchport)",
    "question": "What causes a port to be placed in the err-disabled state?",
    "images": [],
    "options": {
      "A": "latency",
      "B": "port security violation",
      "C": "shutdown command issued on the port",
      "D": "nothing plugged into the port"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": "This mode is the default violation mode; when in this mode, the switch will automatically force the switchport into an error disabled (err-disable) state when a violation occurs. While in this state, the switchport forwards no traffic. The switchport can be brought out of this error disabled state by issuing the errdisable recovery cause CLI command or by disabling and reenabling the switchport."
  },
  {
    "id": 38,
    "originalNum": 38,
    "chapter": "CCNA",
    "topic": "[CCNA-C03] Network Access, VLAN & Switching (Nhóm 2: authentication)",
    "question": "What is the difference between AAA authentication and authorization?",
    "images": [],
    "options": {
      "A": "Authentication identifies and verifies a user who is attempting to access a system, and authorization controls the tasks the user performs.",
      "B": "Authentication controls the system processes a user accesses, and authorization logs the activities the user initiates.",
      "C": "Authentication verifies a username and password, and authorization handles the communication between the authentication agent and the user database.",
      "D": "Authentication identifies a user who is attempting to access a system, and authorization validates the user's password."
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 39,
    "originalNum": 39,
    "chapter": "CCNA",
    "topic": "[CCNA-C03] Network Access, VLAN & Switching (Nhóm 2: authentication)",
    "question": "A manager asks a network engineer to advise which cloud service models are used so employees do not have to waste their time installing, managing, and updating software which is only used occasionally Which cloud service model does the engineer recommend?",
    "images": [],
    "options": {
      "A": "infrastructure-as-a-service",
      "B": "platform-as-a-service",
      "C": "business process as service to support different types of service",
      "D": "software-as-a-service"
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 40,
    "originalNum": 40,
    "chapter": "CCNA",
    "topic": "[CCNA-C03] Network Access, VLAN & Switching (Nhóm 2: authentication)",
    "question": "What is a characteristic of cloud-based network topology?",
    "images": [],
    "options": {
      "A": "wireless connections provide the sole access method to services",
      "B": "onsite network services are provided with physical Layer 2 and Layer 3 components",
      "C": "services are provided by a public, private, or hybrid deployment",
      "D": "physical workstations are configured to share resources"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 41,
    "originalNum": 41,
    "chapter": "CCNA",
    "topic": "[CCNA-C03] Network Access, VLAN & Switching (Nhóm 2: authentication)",
    "question": "The service password-encryption command is entered on a router. What is the effect of this configuration?",
    "images": [],
    "options": {
      "A": "restricts unauthorized users from viewing clear-text passwords in the running configuration",
      "B": "prevents network administrators from configuring clear-text passwords",
      "C": "protects the VLAN database from unauthorized PC connections on the switch",
      "D": "encrypts the password exchange when a VPN tunnel is established"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": "The 'service password-encryption' command encrypts all passwords in the configuration file, preventing them from being viewed as clear text when someone views the configuration."
  },
  {
    "id": 42,
    "originalNum": 42,
    "chapter": "CCNA",
    "topic": "[CCNA-C03] Network Access, VLAN & Switching (Nhóm 2: authentication)",
    "question": "Refer to the exhibit. Which configuration enables an EtherChannel to form dynamically between SW1 and SW2 by using an industry-standard protocol, and to support full IP connectivity between all PCs?",
    "images": [
      "/images/image25.jpg"
    ],
    "options": {
      "A": "SW1# interface Gi0/1 switchport switchport mode access channel-group 1 mode active ! interface Gi0/2 switchport switchport mode access channel-group 1 mode active SW2# interface Gi0/1 switchport switchport mode access channel-group 1 mode desirable ! interface Gi0/2 switchport switchport mode access channel-group 1 mode desirable",
      "B": "SW1# interface Gi0/1 switchport switchport mode trunk channel-group 1 mode on ! interface Gi0/2 switchport switchport mode trunk channel-group 1 mode auto SW2# interface Gi0/1 switchport switchport mode trunk channel-group 1 mode auto ! interface Gi0/2 switchport switchport mode trunk channel-group 1 mode on interface port-channel 1 switchport switchport mode trunk",
      "C": "SW1# interface Gi0/1 switchport switchport mode trunk channel-group 1 mode active ! interface Gi0/2 switchport switchport mode trunk channel-group 1 mode active SW2# interface Gi0/1 switchport switchport mode trunk channel-group 1 mode passive ! interface Gi0/2 switchport switchport mode trunk channel-group 1 mode passive",
      "D": "SW1# interface Gi0/1 switchport switchport mode trunk channel-group 1 mode auto ! interface Gi0/2 switchport switchport mode trunk channel-group 1 mode auto SW2# interface Gi0/1 switchport switchport mode trunk channel-group 1 mode desirable ! interface Gi0/2 switchport switchport mode trunk channel-group 1 mode desirable"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 43,
    "originalNum": 43,
    "chapter": "CCNA",
    "topic": "[CCNA-C04] IP Addressing, Subnetting & IPv6",
    "question": "Refer to the exhibit. An engineer must add a subnet for a new office that will add 20 users to the network. Which IPv4 network and subnet mask combination does the engineer assign to minimize wasting addresses?",
    "images": [
      "/images/image26.png"
    ],
    "options": {
      "A": "10.10.225.48 255.255.255.240",
      "B": "10.10.225.32 255.255.255.240",
      "C": "10.10.225.48 255.255.255.224",
      "D": "10.10.225.32 255.255.255.224"
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": "/27 (255.255.255.224) provides 30 usable addresses, which efficiently accommodates 20 users with room for growth. 10.10.225.32 is the next available /27 network."
  },
  {
    "id": 44,
    "originalNum": 44,
    "chapter": "CCNA",
    "topic": "[CCNA-C04] IP Addressing, Subnetting & IPv6",
    "question": "Refer to the exhibit. What is the next hop address for traffic that is destined to host 10.0.1.5?",
    "images": [
      "/images/image27.png"
    ],
    "options": {
      "A": "10.0.1.3",
      "B": "10.0.1.50",
      "C": "10.0.1.4",
      "D": "Loopback0"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": "The route for 10.0.1.5/32 shows next hop 10.0.1.50 via the Serial0 interface."
  },
  {
    "id": 45,
    "originalNum": 45,
    "chapter": "CCNA",
    "topic": "[CCNA-C04] IP Addressing, Subnetting & IPv6",
    "question": "Refer to the exhibit. Which network prefix was learned via EIGRP?",
    "images": [
      "/images/image28.png"
    ],
    "options": {
      "A": "172.16.0.0/16",
      "B": "192.168.2.0/24",
      "C": "207.165.200.0/24",
      "D": "192.168.1.0/24"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 46,
    "originalNum": 46,
    "chapter": "CCNA",
    "topic": "[CCNA-C05] Routing Concepts & OSPF (Nhóm 1: route)",
    "question": "Refer to the exhibit. Which route type is configured to reach the Internet?",
    "images": [
      "/images/image29.jpg"
    ],
    "options": {
      "A": "floating static route",
      "B": "host route",
      "C": "network route",
      "D": "default route"
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 47,
    "originalNum": 47,
    "chapter": "CCNA",
    "topic": "[CCNA-C05] Routing Concepts & OSPF (Nhóm 1: route)",
    "question": "Refer to the exhibit. The primary route across Gi0/0 is configured on both routers. A secondary route must be configured to establish connectivity between the workstation networks. Which command set must be configured to complete this task?",
    "images": [
      "/images/image30.jpg"
    ],
    "options": {
      "A": "R1 - ip route 172.16.2.0 255.255.255.248 172.16.0.5 110 R2 - ip route 172.16.1.0 255.255.255.0 172.16.0.6 110",
      "B": "R1 - ip route 172.16.2.0 255.255.255.240 172.16.0.2 113 R2 - ip route 172.16.1.0 255.255.255.0 172.16.0.1 114",
      "C": "R1 - ip route 172.16.2.0 255.255.255.224 172.16.0.6 111 R2 - ip route 172.16.1.0 255.255.255.0 172.16.0.5 112",
      "D": "R1 - ip route 172.16.2.0 255.255.255.240 172.16.0.5 89 R2 - ip route 172.16.1.0 255.255.255.0 172.16.0.6 89"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 48,
    "originalNum": 48,
    "chapter": "CCNA",
    "topic": "[CCNA-C05] Routing Concepts & OSPF (Nhóm 1: route)",
    "question": "Refer to the exhibit. Which command must be issued to enable a floating static default route on router A?",
    "images": [
      "/images/image31.png"
    ],
    "options": {
      "A": "ip route 0.0.0.0 0.0.0.0 192.168.1.2",
      "B": "ip default-gateway 192.168.2.1",
      "C": "ip route 0.0.0.0 0.0.0.0 192.168.2.1 10",
      "D": "ip route 0.0.0.0 0.0.0.0 192.168.1.2 10"
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 49,
    "originalNum": 49,
    "chapter": "CCNA",
    "topic": "[CCNA-C05] Routing Concepts & OSPF (Nhóm 1: route)",
    "question": "Refer to the exhibit. A static route must be configured on R14 to forward traffic for the 172.21.34.0/25 network that resides on R86. Which command must be used to fulfill the request?",
    "images": [
      "/images/image32.png"
    ],
    "options": {
      "A": "ip route 172.21.34.0 255.255.255.192 10.73.65.65",
      "B": "ip route 172.21.34.0 255.255.255.0 10.73.65.65",
      "C": "ip route 172.21.34.0 255.255.128.0 10.73.65.64",
      "D": "ip route 172.21.34.0 255.255.255.128 10.73.65.66"
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 50,
    "originalNum": 50,
    "chapter": "CCNA",
    "topic": "[CCNA-C05] Routing Concepts & OSPF (Nhóm 1: route)",
    "question": "Refer to the exhibit. A company is configuring a failover plan and must implement the default routes in such a way that a floating static route will assume traffic forwarding when the primary link goes down. Which primary route configuration must be used?",
    "images": [
      "/images/image33.png"
    ],
    "options": {
      "A": "ip route 0.0.0.0.0.0.0.0 192.168.0.2 GigabitEthernetI/O",
      "B": "ip route 0.0.0.0.0.0.0.0 192.168.0.2 tracked",
      "C": "ip route 0.0.0.0.0.0.0.0 192.168.0.2 floating",
      "D": "ip route 0.0.0.0.0.0.0.0 192.168.0.2"
    },
    "answer": "D",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 51,
    "originalNum": 51,
    "chapter": "CCNA",
    "topic": "[CCNA-C05] Routing Concepts & OSPF (Nhóm 1: route)",
    "question": "Router R1 must send all traffic without a matching routing-table entry to 192.168.1.1. Which configuration accomplishes this task?",
    "images": [],
    "options": {
      "A": "R1# config tR1(config)# ip routingR1(config)# ip route default-route 192.168.1.1",
      "B": "R1# config tR1(config)# ip routingR1(config)# ip route 0.0.0.0 0.0.0.0 192.168.1.1",
      "C": "R1# config tR1(config)# ip routingR1(config)# ip route 192.168.1.1 0.0.0.0 0.0.0.0",
      "D": "R1# config tR1(config)# ip routingR1(config)# ip default-gateway 192.168.1.1"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": "The command 'ip route 0.0.0.0 0.0.0.0 192.168.1.1' creates a default static route that sends all unmatched traffic to 192.168.1.1."
  },
  {
    "id": 52,
    "originalNum": 52,
    "chapter": "CCNA",
    "topic": "[CCNA-C05] Routing Concepts & OSPF (Nhóm 1: route)",
    "question": "Refer to the exhibit. Packets received by the router from BGP enter via a serial interface at 209.165.201.10. Each route is present within the routing table. Which interface is used to forward traffic with a destination IP of 10.10.10.24?",
    "images": [
      "/images/image34.png"
    ],
    "options": {
      "A": "F0/10",
      "B": "F0/11",
      "C": "F0/12",
      "D": "F0/13"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 53,
    "originalNum": 53,
    "chapter": "CCNA",
    "topic": "[CCNA-C05] Routing Concepts & OSPF (Nhóm 1: route)",
    "question": "Refer to the exhibit. Router R1 is running three different routing protocols. Which route characteristic is used by the router to forward the packet that it receives for destination IP 172.16.32.1?",
    "images": [
      "/images/image35.png"
    ],
    "options": {
      "A": "longest prefix",
      "B": "administrative distance",
      "C": "cost",
      "D": "metric"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": "The router uses longest prefix match. 172.16.32.1 matches /27 (172.16.32.0-172.16.32.31), /19 (172.16.32.0-172.16.63.255), and /24 (172.16.32.0-172.16.32.255). The /27 route is most specific."
  },
  {
    "id": 54,
    "originalNum": 54,
    "chapter": "CCNA",
    "topic": "[CCNA-C05] Routing Concepts & OSPF (Nhóm 1: route)",
    "question": "Refer to the exhibit. Which configuration must be applied to the router that configures PATto translate all addresses in VLAN 200 while allowing devices on VLAN 100 to use their own IP addresses?",
    "images": [
      "/images/image36.jpg"
    ],
    "options": {
      "A": "Router1(config)#access-list 99 permit 192.168.100.32 0.0.0.31 Router1(config)#ip nat inside source list 99 interface gi1/0/0 overload Router1(config)#interface gi2/0/1.200 Router1(config)#ip nat inside Router1(config)#interface gi1/0/0 Router1(config)#ip nat outside",
      "B": "Router1(config)#access-list 99 permit 192.168.100.0 0.0.0.255 Router1(config)#ip nat inside source list 99 interface gi1/0/0 overload Router1(config)#interface gi2/0/1.200 Router1(config)#ip nat inside Router1(config)#interface gi1/0/0 Router1(config)#ip nat outside",
      "C": "Router1(config)#access-list 99 permit 209.165.201.2 255.255.255.255 Router1(config)#ip nat inside source list 99 interface gi1/0/0 overload Router1(config)#interface gi2/0/1.200 Router1(config)#ip nat inside Router1(config)#interface gi1/0/0 Router1(config)#ip nat outside",
      "D": "Router1(config)#access- list 99 permit 209.165.201.2 0.0.0.0 Router1(config)#ip nat inside source list 99 interface gi1/0/0 overload Router1(config)#interface gi2/0/1.200 Router1(config)#ip nat inside Router1(config)#interface gi1/0/0 Router1(config)#ip nat outside"
    },
    "answer": "A",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 55,
    "originalNum": 55,
    "chapter": "CCNA",
    "topic": "[CCNA-C05] Routing Concepts & OSPF (Nhóm 1: route)",
    "question": "Refer to the exhibit. Which route does R1 select for traffic that is destined to 192.168.16.2?",
    "images": [
      "/images/image37.png"
    ],
    "options": {
      "A": "192.168.16.0/21",
      "B": "192.168.16.0/24",
      "C": "192.168.16.0/26",
      "D": "192.168.16.0/27"
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": "The destination IP addresses match all four entries in the routing table but the 192.168.16.0/27 has the longest prefix so it will be chosen. This is called the 'longest prefix match' rule."
  },
  {
    "id": 56,
    "originalNum": 56,
    "chapter": "CCNA",
    "topic": "[CCNA-C05] Routing Concepts & OSPF (Nhóm 1: route)",
    "question": "Refer to exhibit. What Administrative distance has route to 192.168.10.1?",
    "images": [
      "/images/image38.png"
    ],
    "options": {
      "A": "1",
      "B": "90",
      "C": "110",
      "D": "120"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": "The route 192.168.10.1/32 shows 'D' which is EIGRP with administrative distance 90. The format is [90/52778] where 90 is the AD."
  },
  {
    "id": 57,
    "originalNum": 57,
    "chapter": "CCNA",
    "topic": "[CCNA-C05] Routing Concepts & OSPF (Nhóm 1: route)",
    "question": "Refer to the exhibit. With which metric was the route to host 172.16.0.202 learned?",
    "images": [
      "/images/image39.png"
    ],
    "options": {
      "A": "0",
      "B": "110",
      "C": "38443",
      "D": "3184439"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": "Both the line 'O 172.16.0.128/25' and 'S 172.16.0.0/24' cover the host 172.16.0.202 but with the 'longest prefix match' rule the router will choose the OSPF route with metric 38443."
  },
  {
    "id": 58,
    "originalNum": 58,
    "chapter": "CCNA",
    "topic": "[CCNA-C05] Routing Concepts & OSPF (Nhóm 1: route)",
    "question": "Refer to the exhibit. Router R2 is configured with multiple routes to reach network 10.1.1.0/24 from router R1. Which path is chosen by router R2 to reach the destination network 10.1.1.0/24?",
    "images": [
      "/images/image40.png"
    ],
    "options": {
      "A": "static",
      "B": "EIGRP",
      "C": "eBGP",
      "D": "OSPF"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 59,
    "originalNum": 59,
    "chapter": "CCNA",
    "topic": "[CCNA-C05] Routing Concepts & OSPF (Nhóm 1: route)",
    "question": "Refer to the exhibit. An IP packet with a destination address of the HTTP virtual IP of 192.168.1.250 must be forwarded. Which routing table entry does the router use?",
    "images": [
      "/images/image41.png"
    ],
    "options": {
      "A": "192.168.1.0/24 via 192.168.12.2",
      "B": "192.168.1.128/25 via 192.168.13.3",
      "C": "192.168.1.192/26 via 192.168.14.4",
      "D": "192.168.1.224/27 via 192.168.15.5"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 60,
    "originalNum": 60,
    "chapter": "CCNA",
    "topic": "[CCNA-C05] Routing Concepts & OSPF (Nhóm 1: route)",
    "question": "Refer to the exhibit. Which IP address is the source IP after the NAT has taken place?",
    "images": [
      "/images/image42.png"
    ],
    "options": {
      "A": "10.4.4.4",
      "B": "10.4.4.5",
      "C": "172.23.103.10",
      "D": "172.23.104.4"
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": "From the output it can be seen that the router is running Dynamic NAT with overloading and after NAT translation the new source address should be the inside global IP address (172.23.104.4)."
  },
  {
    "id": 61,
    "originalNum": 61,
    "chapter": "CCNA",
    "topic": "[CCNA-C05] Routing Concepts & OSPF (Nhóm 1: route)",
    "question": "Refer to the exhibit. Which prefix does Router 1 use for traffic to Host A?",
    "images": [
      "/images/image43.png"
    ],
    "options": {
      "A": "10.10.10.0/28",
      "B": "10.10.13.0/25",
      "C": "10.10.13.144/28",
      "D": "10.10.13.208/29"
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": "Host A address falls within multiple address ranges. However, the router uses the longest prefix match rule, which matches the most specific route to the subnet. The /29 route is more specific than the /28 route."
  },
  {
    "id": 62,
    "originalNum": 62,
    "chapter": "CCNA",
    "topic": "[CCNA-C05] Routing Concepts & OSPF (Nhóm 1: route)",
    "question": "Refer to the exhibit. Users on existing VLAN 100 can reach sites on the Internet. Which action must the administrator take to establish connectivity to the Internet for users in VLAN 200?",
    "images": [
      "/images/image44.png"
    ],
    "options": {
      "A": "Define a NAT pool on the router.",
      "B": "Configure static NAT translations for VLAN 200.",
      "C": "Configure the ip nat outside command on another interface for VLAN 200.",
      "D": "Update the NAT INSIDE RANGES ACL"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 63,
    "originalNum": 63,
    "chapter": "CCNA",
    "topic": "[CCNA-C05] Routing Concepts & OSPF (Nhóm 1: route)",
    "question": "Refer to the exhibit. When PC 1 sends a packet to PC2, which source and destination IP address when it arrives at interface Gi0/0 on router R2?",
    "images": [
      "/images/image45.png"
    ],
    "options": {
      "A": "source 192.168.10.10 and destination 10.10.2.2",
      "B": "source 192.168.20.10 and destination 192.168.20.1",
      "C": "source 192.168.10.10 and destination 192.168.20.10",
      "D": "source 10.10.1.1 and destination 10.10.2.2"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": "The source and destination IP addresses of the packets are unchanged on all the way. Only source and destination MAC addresses are changed as the packet moves through routers."
  },
  {
    "id": 64,
    "originalNum": 64,
    "chapter": "CCNA",
    "topic": "[CCNA-C05] Routing Concepts & OSPF (Nhóm 1: route)",
    "question": "Refer to the exhibit. To which device does Router1 send packets that are destined to host 10.10.13.165?",
    "images": [
      "/images/image46.jpg"
    ],
    "options": {
      "A": "Router2",
      "B": "Router3",
      "C": "Router4",
      "D": "Router5"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 65,
    "originalNum": 65,
    "chapter": "CCNA",
    "topic": "[CCNA-C05] Routing Concepts & OSPF (Nhóm 1: route)",
    "question": "Refer to the exhibit. A network engineer is verifying the settings on a new OSPF network. All OSPF configurations use the default values unless otherwise indicated. Which router does the engineer expect will be elected as the DR when all devices boot up simultaneously?",
    "images": [
      "/images/image47.jpg"
    ],
    "options": {
      "A": "R1",
      "B": "R2",
      "C": "R3",
      "D": "R4"
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 66,
    "originalNum": 66,
    "chapter": "CCNA",
    "topic": "[CCNA-C05] Routing Concepts & OSPF (Nhóm 1: route)",
    "question": "What is the primary function of a Layer 3 device?",
    "images": [],
    "options": {
      "A": "to analyze traffic and drop unauthorized traffic from the Internet",
      "B": "to transmit wireless traffic between hosts",
      "C": "to pass traffic between different networks",
      "D": "forward traffic within the same broadcast domain"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": "Router internally has two tables one for layer 2 information (MAC Address / ARP Table) and layer 3 information (Routing Table). Routing table is used for inter-network communication."
  },
  {
    "id": 67,
    "originalNum": 67,
    "chapter": "CCNA",
    "topic": "[CCNA-C05] Routing Concepts & OSPF (Nhóm 1: route)",
    "question": "Which goal is achieved by the implementation of private IPv4 addressing on a network?",
    "images": [],
    "options": {
      "A": "provides an added level of protection against Internet exposure",
      "B": "provides a reduction in size of the forwarding table on network routers",
      "C": "allows communication across the Internet to other private networks",
      "D": "allows servers and workstations to communicate across public network boundaries"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": "Private IP addresses are not routable on the public Internet, providing a basic level of security by hiding internal network structure from external threats."
  },
  {
    "id": 68,
    "originalNum": 68,
    "chapter": "CCNA",
    "topic": "[CCNA-C05] Routing Concepts & OSPF (Nhóm 1: route)",
    "question": "Which type of organization should use a collapsed-core architecture?",
    "images": [],
    "options": {
      "A": "small and needs to reduce networking costs",
      "B": "large and must minimize downtime when hardware fails",
      "C": "large and requires a flexible, scalable network design",
      "D": "currently small but is expected to grow dramatically in the near future"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 69,
    "originalNum": 69,
    "chapter": "CCNA",
    "topic": "[CCNA-C06] Routing Concepts & OSPF (Nhóm 2: password)",
    "question": "Which command prevents passwords from being stored in the configuration as plaintext on a router or switch?",
    "images": [],
    "options": {
      "A": "enable secret",
      "B": "service password-encryption",
      "C": "username Cisco password encrypt",
      "D": "enable password"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": "The 'service password-encryption' command encrypts all passwords in the configuration file, preventing them from being stored as plaintext."
  },
  {
    "id": 70,
    "originalNum": 70,
    "chapter": "CCNA",
    "topic": "[CCNA-C06] Routing Concepts & OSPF (Nhóm 2: password)",
    "question": "Refer to the exhibit. Which minimum configuration items are needed to enable Secure Shell version 2 access to R15?",
    "images": [
      "/images/image48.png"
    ],
    "options": {
      "A": "Router(config)#hostname R15 R15(config)#crypto key generate rsa general-keys modulus 1024 R15(config-line)#line vty 0 15 R15(config-line)# transport input ssh R15(config)#ip ssh source-interface Fa0/0 R15(config)#ip ssh stricthostkeycheck",
      "B": "Router(config)#crypto key generate rsa general-keys modulus 1024 Router(config)#ip ssh version 2 Router(config-line)#line vty 0 15 Router(config-line)# transport input ssh Router(config)#ip ssh logging events R15(config)#ip ssh stricthostkeycheck",
      "C": "Router(config)#ip domain-name cisco.com Router(config)#crypto key generate rsa general-keys modulus 1024 Router(config)#ip ssh version 2 Router(config-line)#line vty 0 15 Router(config-line)# transport input all Router(config)#ip ssh logging events",
      "D": "Router(config)#hostname R15 R15(config)#ip domain-name cisco.com R15(config)#crypto key generate rs4 general-keys modulus 1024 R15(config)#ip ssh version 2 R15(config-line)#line vty 0 15 R15(config-line)# transport input ssh"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 71,
    "originalNum": 71,
    "chapter": "CCNA",
    "topic": "[CCNA-C06] Routing Concepts & OSPF (Nhóm 2: password)",
    "question": "What protocol allows an engineer to back up 20 network router configurations globally while using the copy function?",
    "images": [],
    "options": {
      "A": "SMTP",
      "B": "SNMP",
      "C": "TCP",
      "D": "FTP"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 72,
    "originalNum": 72,
    "chapter": "CCNA",
    "topic": "[CCNA-C06] Routing Concepts & OSPF (Nhóm 2: password)",
    "question": "An engineer must configure R1 for a new user account. The account must meet these requirements: - It must be configured in the local database. - The username is engineer. - It must use the strongest password configurable. Which command must the engineer configure on the router?",
    "images": [],
    "options": {
      "A": "R1 (config)# username engineer2 algorithm-type scrypt secret test2021",
      "B": "R1(config)# username engineer2 secret 5 password S1$b1Ju$kZbBS1Pyh4QzwXyZ",
      "C": "R1(config)# username engineer2 privilege 1 password 7 test2021",
      "D": "R1(config)# username engineer2 secret 4 S1$b1Ju$kZbBS1Pyh4QzwXyZ"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 73,
    "originalNum": 73,
    "chapter": "CCNA",
    "topic": "[CCNA-C06] Routing Concepts & OSPF (Nhóm 2: password)",
    "question": "Refer to the exhibit. Which password must an engineer use to enter the enable mode?",
    "images": [
      "/images/image49.png"
    ],
    "options": {
      "A": "adminadmin123",
      "B": "default",
      "C": "testing1234",
      "D": "cisco123"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": "The 'enable secret' will be used first if available, then 'enable password' and line password. In this configuration, 'enable secret testing1234' is configured."
  },
  {
    "id": 74,
    "originalNum": 74,
    "chapter": "CCNA",
    "topic": "[CCNA-C06] Routing Concepts & OSPF (Nhóm 2: password)",
    "question": "Refer to the exhibit. The router has been configured with a supernet to accommodate the requirement for 380 users on a subnet. The requirement already considers 30% future growth. Which configuration verifies the IP subnet on router R4?",
    "images": [
      "/images/image50.png"
    ],
    "options": {
      "A": "Subnet: 10.7.54.0 Subnet mask: 255.255.254.0 Broadcast address: 10.7.54.255 Usable IP address range: 10.7.54.1 - 10.7.55.254",
      "B": "Subnet: 10.7.54.0 Subnet mask: 255.255.254.0 Broadcast address: 10.7.55.255 Usable IP address range: 10.7.54.1 - 10.7.55.254",
      "C": "Subnet: 10.7.54.0 Subnet mask: 255.255.128.0 Broadcast address: 10.7.55.255 Usable IP address range: 10.7.54.1 - 10.7.55.254",
      "D": "Subnet: 10.7.54.0 Subnet mask: 255.255.255.0 Broadcast address: 10.7.54.255 Usable IP address range: 10.7.54.1 - 10.7.55.254"
    },
    "answer": "B",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 75,
    "originalNum": 75,
    "chapter": "CCNA",
    "topic": "[CCNA-C06] Routing Concepts & OSPF (Nhóm 2: password)",
    "question": "Which set of action satisfy the requirement for multi-factor authentication?",
    "images": [],
    "options": {
      "A": "The user swipes a key fob, then clicks through an email link",
      "B": "The user enters a user name and password, and then clicks a notification in an authentication app on a mobile device",
      "C": "The user enters a PIN into an RSA token, and then enters the displayed RSA key on a login screen",
      "D": "The user enters a user name and password and then re-enters the credentials on a second screen"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": "Multi-factor authentication requires two or more factors: something you know (password), something you have (mobile device with authentication app), and/or something you are (biometrics). Option B demonstrates knowledge (password) and possession (mobile device)."
  },
  {
    "id": 76,
    "originalNum": 76,
    "chapter": "CCNA",
    "topic": "[CCNA-C06] Routing Concepts & OSPF (Nhóm 2: password)",
    "question": "An organization secures its network with multi-factor authentication using an authenticator app on employee smartphone. How is the application secured in the case of a user's smartphone being lost or stolen?",
    "images": [],
    "options": {
      "A": "The application requires an administrator password to reactivate after a configured Interval.",
      "B": "The application requires the user to enter a PIN before it provides the second factor.",
      "C": "The application challenges a user by requiring an administrator password to reactivate when the smartphone is rebooted.",
      "D": "The application verifies that the user is in a specific location before it provides the second factor."
    },
    "answer": "B",
    "difficulty": "Trung bình",
    "explanation": "Authenticator apps typically require a PIN, biometric authentication, or device unlock before generating or displaying authentication codes."
  },
  {
    "id": 77,
    "originalNum": 77,
    "chapter": "CCNA",
    "topic": "[CCNA-C06] Routing Concepts & OSPF (Nhóm 2: password)",
    "question": "A corporate office uses four floors in a building. Floor 1 has 24 users. Floor 2 has 29 users. Floor 3 has 28 users. Floor 4 has 22 users. Which subnet summarizes and gives the most efficient distribution of IP addresses for the router configuration?",
    "images": [],
    "options": {
      "A": "192.168.0.0/24 as summary and 192.168.0.0/28 for each floor",
      "B": "192.168.0.0/23 as summary and 192.168.0.0/25 for each floor",
      "C": "192.168.0.0/25 as summary and 192.168.0.0/27 for each floor",
      "D": "192.168.0.0/26 as summary and 192.168.0.0/29 for each floor"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": "/27 subnet provides 30 usable addresses (32 total, minus network and broadcast), which accommodates all floors. /25 summary covers all four /27 subnets."
  },
  {
    "id": 78,
    "originalNum": 78,
    "chapter": "CCNA",
    "topic": "[CCNA-C07] IP Services, NAT, DHCP & Security",
    "question": "Which WLC management connection type is vulnerable to man-in-the-middle attacks?",
    "images": [],
    "options": {
      "A": "SSH",
      "B": "HTTPS",
      "C": "Telnet",
      "D": "console"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 79,
    "originalNum": 79,
    "chapter": "CCNA",
    "topic": "[CCNA-C07] IP Services, NAT, DHCP & Security",
    "question": "What is a practice that protects a network from VLAN hopping attacks?",
    "images": [],
    "options": {
      "A": "Enable dynamic ARP inspection",
      "B": "Configure an ACL to prevent traffic from changing VLANs",
      "C": "Change native VLAN to an unused VLAN ID",
      "D": "Implement port security on internet-facing VLANs"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 80,
    "originalNum": 80,
    "chapter": "CCNA",
    "topic": "[CCNA-C07] IP Services, NAT, DHCP & Security",
    "question": "Refer to the exhibit. Traffic sourced from the loopback0 Interface is trying to connect via ssh to the host at 10.0.1.15. What is the next hop to the destination address?",
    "images": [
      "/images/image51.png"
    ],
    "options": {
      "A": "192.168.0.7",
      "B": "192.168.0.4",
      "C": "192.168.0.40",
      "D": "192.168.3.5"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 81,
    "originalNum": 81,
    "chapter": "CCNA",
    "topic": "[CCNA-C07] IP Services, NAT, DHCP & Security",
    "question": "What is a function of a remote access VPN?",
    "images": [],
    "options": {
      "A": "used cryptographic tunneling to protect the privacy of data for multiple users simultaneously",
      "B": "used exclusively when a user is connected to a company's internal network",
      "C": "establishes a secure tunnel between two branch sites",
      "D": "allows the users to access company internal network resources through a secure tunnel"
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 82,
    "originalNum": 82,
    "chapter": "CCNA",
    "topic": "[CCNA-C07] IP Services, NAT, DHCP & Security",
    "question": "Which action implements physical access control as part of the security program of an organization?",
    "images": [],
    "options": {
      "A": "configuring a password for the console port",
      "B": "backing up syslogs at a remote location",
      "C": "configuring enable passwords on network devices",
      "D": "setting up IP cameras to monitor key infrastructure"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 83,
    "originalNum": 83,
    "chapter": "CCNA",
    "topic": "[CCNA-C07] IP Services, NAT, DHCP & Security",
    "question": "Refer to the exhibit. Which feature is enabled by this configuration?",
    "images": [
      "/images/image52.png"
    ],
    "options": {
      "A": "static NAT translation",
      "B": "a DHCP pool",
      "C": "a dynamic NAT address pool",
      "D": "PAT"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": "The 'ip nat pool' command creates a pool of IP addresses for dynamic NAT translation. This is not PAT (which requires the 'overload' keyword) or static NAT."
  },
  {
    "id": 84,
    "originalNum": 84,
    "chapter": "CCNA",
    "topic": "[CCNA-C07] IP Services, NAT, DHCP & Security",
    "question": "What is a DNS lookup operation?",
    "images": [],
    "options": {
      "A": "DNS server pings the destination to verify that it is available",
      "B": "serves requests over destination port 53",
      "C": "DNS server forwards the client to an alternate IP address when the primary IP is down",
      "D": "responds to a request for IP address to domain name resolution to the DNS server"
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 85,
    "originalNum": 1,
    "chapter": "CEH",
    "topic": "[CEH-C01] Reconnaissance, Footprinting & Scanning (Nhóm 1: server)",
    "question": "Which is the first step followed by Vulnerability Scanners for scanning a network?",
    "images": [],
    "options": {
      "A": "OS Detection",
      "B": "Firewall detection",
      "C": "TCP/UDP Port scanning",
      "D": "Checking if the remote host is alive"
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 86,
    "originalNum": 2,
    "chapter": "CEH",
    "topic": "[CEH-C01] Reconnaissance, Footprinting & Scanning (Nhóm 1: server)",
    "question": "Which Intrusion Detection System is the best applicable for large environments where critical assets on the network need extra scrutiny and is ideal for observing sensitive network segments?",
    "images": [],
    "options": {
      "A": "Honeypots",
      "B": "Firewalls",
      "C": "Network-based intrusion detection system (NIDS)",
      "D": "Host-based intrusion detection system (HIDS)"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 87,
    "originalNum": 3,
    "chapter": "CEH",
    "topic": "[CEH-C01] Reconnaissance, Footprinting & Scanning (Nhóm 1: server)",
    "question": "Mary found a high vulnerability during a vulnerability scan and notified her server team. After analysis, they sent her proof that a fix to that issue had already been applied. The vulnerability that Marry found is called what?",
    "images": [],
    "options": {
      "A": "False-negative",
      "B": "False-positive",
      "C": "Brute force attack",
      "D": "Backdoor"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 88,
    "originalNum": 4,
    "chapter": "CEH",
    "topic": "[CEH-C01] Reconnaissance, Footprinting & Scanning (Nhóm 1: server)",
    "question": "You just set up a security system in your network. In what kind of system would you find the following string of characters used as a rule within its configuration? alert tcp any any -> 192.168.100.0/24 21 (msg: \"\"FTP on the network!\"\";)",
    "images": [],
    "options": {
      "A": "A firewall IPTable",
      "B": "FTP Server rule",
      "C": "A Router IPTable",
      "D": "An Intrusion Detection System"
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 89,
    "originalNum": 5,
    "chapter": "CEH",
    "topic": "[CEH-C01] Reconnaissance, Footprinting & Scanning (Nhóm 1: server)",
    "question": "The tools which receive event logs from servers, network equipment, and applications, and perform analysis and correlation on those logs, and can generate alarms for security relevant issues, are known as what?",
    "images": [],
    "options": {
      "A": "network Sniffer",
      "B": "Vulnerability Scanner",
      "C": "Intrusion prevention Server",
      "D": "Security incident and event Monitoring"
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 90,
    "originalNum": 6,
    "chapter": "CEH",
    "topic": "[CEH-C01] Reconnaissance, Footprinting & Scanning (Nhóm 1: server)",
    "question": "What is the way to decide how a packet will move from an untrusted outside host to a protected inside that is behind a firewall, which permits the hacker to determine which ports are open and if the packets can pass through the packet-filtering of the firewall?",
    "images": [],
    "options": {
      "A": "Session hijacking",
      "B": "Firewalking",
      "C": "Man-in-the middle attack",
      "D": "Network sniffing"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 91,
    "originalNum": 7,
    "chapter": "CEH",
    "topic": "[CEH-C01] Reconnaissance, Footprinting & Scanning (Nhóm 1: server)",
    "question": "You need to deploy a new web-based software package for your organization. The package requires three separate servers and needs to be available on the Internet. What is the recommended architecture in terms of server placement?",
    "images": [],
    "options": {
      "A": "All three servers need to be placed internally",
      "B": "A web server facing the Internet, an application server on the internal network, a database server on the internal network",
      "C": "A web server and the database server facing the Internet, an application server on the internal network",
      "D": "All three servers need to face the Internet so that they can communicate between themselves"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 92,
    "originalNum": 8,
    "chapter": "CEH",
    "topic": "[CEH-C01] Reconnaissance, Footprinting & Scanning (Nhóm 1: server)",
    "question": "What hacking attack is challenge/response authentication used to prevent?",
    "images": [],
    "options": {
      "A": "Replay attacks",
      "B": "Scanning attacks",
      "C": "Session hijacking attacks",
      "D": "Password cracking attacks"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 93,
    "originalNum": 9,
    "chapter": "CEH",
    "topic": "[CEH-C01] Reconnaissance, Footprinting & Scanning (Nhóm 1: server)",
    "question": "When a security analyst prepares for the formal security assessment - what of the following should be done in order to determine inconsistencies in the secure assets database and verify that system is compliant to the minimum security baseline?",
    "images": [],
    "options": {
      "A": "Data items and vulnerability scanning",
      "B": "Interviewing employees and network engineers",
      "C": "Reviewing the firewalls configuration",
      "D": "Source code review"
    },
    "answer": "A",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 94,
    "originalNum": 10,
    "chapter": "CEH",
    "topic": "[CEH-C01] Reconnaissance, Footprinting & Scanning (Nhóm 1: server)",
    "question": "Given below are different steps involved in the vulnerability-management life cycle. 1) Remediation 2) Identify assets and create a baseline 3) Verification 4) Monitor 5) Vulnerability scan 6) Risk assessment Identify the correct sequence of steps involved in vulnerability management.",
    "images": [],
    "options": {
      "A": "2-->5-->6-->1-->3-->4",
      "B": "2-->1-->5-->6-->4-->3",
      "C": "2-->4-->5-->3-->6--> 1",
      "D": "1-->2-->3-->4-->5-->6"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 95,
    "originalNum": 11,
    "chapter": "CEH",
    "topic": "[CEH-C01] Reconnaissance, Footprinting & Scanning (Nhóm 1: server)",
    "question": "A large mobile telephony and data network operator has a data center that houses network elements. These are essentially large computers running on Linux. The perimeter of the data center is secured with firewalls and IPS systems. What is the best security policy concerning this setup?",
    "images": [],
    "options": {
      "A": "Network elements must be hardened with user ids and strong passwords. Regular security tests and audits should be performed.",
      "B": "As long as the physical access to the network elements is restricted, there is no need for additional measures.",
      "C": "There is no need for specific security measures on the network elements as long as firewalls and IPS systems exist.",
      "D": "The operator knows that attacks and down time are inevitable and should have a backup site."
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 96,
    "originalNum": 12,
    "chapter": "CEH",
    "topic": "[CEH-C01] Reconnaissance, Footprinting & Scanning (Nhóm 1: server)",
    "question": "To invisibly maintain access to a machine, an attacker utilizes a toolkit that sits undetected In the core components of the operating system. What is this type of rootkit an example of?",
    "images": [],
    "options": {
      "A": "Mypervisor rootkit",
      "B": "Kernel toolkit",
      "C": "Hardware rootkit",
      "D": "Firmware rootkit"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 97,
    "originalNum": 13,
    "chapter": "CEH",
    "topic": "[CEH-C01] Reconnaissance, Footprinting & Scanning (Nhóm 1: server)",
    "question": "Which of the following is a low-tech way of gaining unauthorized access to systems?",
    "images": [],
    "options": {
      "A": "Social Engineering",
      "B": "Eavesdropping",
      "C": "Scanning",
      "D": "Sniffing"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 98,
    "originalNum": 14,
    "chapter": "CEH",
    "topic": "[CEH-C01] Reconnaissance, Footprinting & Scanning (Nhóm 1: server)",
    "question": "Which of the following allows attackers to draw a map or outline the target organization's network infrastructure to know about the actual environment that they are going to hack.",
    "images": [],
    "options": {
      "A": "Enumeration",
      "B": "Vulnerability analysis",
      "C": "Malware analysis",
      "D": "Scanning networks"
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 99,
    "originalNum": 15,
    "chapter": "CEH",
    "topic": "[CEH-C01] Reconnaissance, Footprinting & Scanning (Nhóm 1: server)",
    "question": "Based on the below log, which of the following sentences are true? Mar 1, 2016, 7:33:28 AM 10.240.250.23 - 54373 10.249.253.15 - 22 tcp_ip",
    "images": [],
    "options": {
      "A": "Application is FTP and 10.240.250.23 is the client and 10.249.253.15 is the server.",
      "B": "Application is SSH and 10.240.250.23 is the server and 10.249.253.15 is the client.",
      "C": "SSH communications are encrypted; it's impossible to know who is the client or the server.",
      "D": "Application is SSH and 10.240.250.23 is the client and 10.249.253.15 is the server."
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 100,
    "originalNum": 16,
    "chapter": "CEH",
    "topic": "[CEH-C01] Reconnaissance, Footprinting & Scanning (Nhóm 1: server)",
    "question": "If a token and 4-digit personal identification number (PIN) are used to access a computer system and the token performs off-line checking for the correct PIN, what type of attack is possible?",
    "images": [],
    "options": {
      "A": "Birthday",
      "B": "Brute force",
      "C": "Man-in-the-middle",
      "D": "Smurf"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 101,
    "originalNum": 17,
    "chapter": "CEH",
    "topic": "[CEH-C01] Reconnaissance, Footprinting & Scanning (Nhóm 1: server)",
    "question": "Harris is attempting to identify the OS running on his target machine. He inspected the initial TTL in the IP header and the related TCP window size and obtained the following results: TTL: 64 Window Size: 5840 What is the OS running on the target machine?",
    "images": [],
    "options": {
      "A": "Solaris OS",
      "B": "Windows OS",
      "C": "Mac OS",
      "D": "Linux OS"
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 102,
    "originalNum": 18,
    "chapter": "CEH",
    "topic": "[CEH-C01] Reconnaissance, Footprinting & Scanning (Nhóm 1: server)",
    "question": "What is the purpose of a demilitarized zone on a network?",
    "images": [],
    "options": {
      "A": "To scan all traffic coming through the DMZ to the internal network",
      "B": "To only provide direct access to the nodes within the DMZ and protect the network behind it",
      "C": "To provide a place to put the honeypot",
      "D": "To contain the network devices you wish to protect"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 103,
    "originalNum": 19,
    "chapter": "CEH",
    "topic": "[CEH-C01] Reconnaissance, Footprinting & Scanning (Nhóm 1: server)",
    "question": "Which of the following options represents a conceptual characteristic of an anomaly-based IDS over a signature-based IDS?",
    "images": [],
    "options": {
      "A": "Produces less false positives",
      "B": "Can identify unknown attacks",
      "C": "Requires vendor updates for a new threat",
      "D": "Cannot deal with encrypted network traffic"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 104,
    "originalNum": 20,
    "chapter": "CEH",
    "topic": "[CEH-C01] Reconnaissance, Footprinting & Scanning (Nhóm 1: server)",
    "question": "The establishment of a TCP connection involves a negotiation called three-way handshake. What type of message does the client send to the server in order to begin this negotiation?",
    "images": [],
    "options": {
      "A": "ACK",
      "B": "SYN",
      "C": "RST",
      "D": "SYN-ACK"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 105,
    "originalNum": 21,
    "chapter": "CEH",
    "topic": "[CEH-C01] Reconnaissance, Footprinting & Scanning (Nhóm 1: server)",
    "question": "What is the BEST alternative if you discover that a rootkit has been installed on one of your computers?",
    "images": [],
    "options": {
      "A": "Copy the system files from a known good system",
      "B": "Delete the files and try to determine the source",
      "C": "Reload from a previous backup",
      "D": "Reload from known good media"
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 106,
    "originalNum": 22,
    "chapter": "CEH",
    "topic": "[CEH-C01] Reconnaissance, Footprinting & Scanning (Nhóm 1: server)",
    "question": "An attacker attaches a rogue router in a network. He wants to redirect traffic to a LAN attached to his router as part of a man-in-the-middle attack. What measure on behalf of the legitimate admin can mitigate this attack?",
    "images": [],
    "options": {
      "A": "Make sure that legitimate network routers are configured to run routing protocols with authentication.",
      "B": "Disable all routing protocols and only use static routes",
      "C": "Only using OSPFv3 will mitigate this risk.",
      "D": "Redirection of the traffic cannot happen unless the admin allows it explicitly."
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 107,
    "originalNum": 23,
    "chapter": "CEH",
    "topic": "[CEH-C01] Reconnaissance, Footprinting & Scanning (Nhóm 1: server)",
    "question": "Which tier in the N-tier application architecture is responsible for moving and processing data between the tiers?",
    "images": [],
    "options": {
      "A": "Presentation tier",
      "B": "Application Layer",
      "C": "Logic tier",
      "D": "Data tier"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 108,
    "originalNum": 24,
    "chapter": "CEH",
    "topic": "[CEH-C01] Reconnaissance, Footprinting & Scanning (Nhóm 1: server)",
    "question": "Identify the UDP port that Network Time Protocol (NTP) uses as its primary means of communication?",
    "images": [],
    "options": {
      "A": "113",
      "B": "69",
      "C": "123",
      "D": "161"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 109,
    "originalNum": 25,
    "chapter": "CEH",
    "topic": "[CEH-C01] Reconnaissance, Footprinting & Scanning (Nhóm 1: server)",
    "question": "Which protocol is used for setting up secure channels between two devices, typically in VPNs?",
    "images": [],
    "options": {
      "A": "PEM",
      "B": "ppp",
      "C": "IPSEC",
      "D": "SET"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 110,
    "originalNum": 26,
    "chapter": "CEH",
    "topic": "[CEH-C01] Reconnaissance, Footprinting & Scanning (Nhóm 1: server)",
    "question": "An attacker can employ many methods to perform social engineering against unsuspecting employees, including scareware. What is the best example of a scareware attack?",
    "images": [],
    "options": {
      "A": "A pop-up appears to a user stating, \"You have won a free cruise! Click here to claim your prize!\"",
      "B": "A banner appears to a user stating, \"Your account has been locked. Click here to reset your password and unlock your account.\"",
      "C": "A banner appears to a user stating, \"Your Amazon order has been delayed. Click here to find out your new delivery date.\"",
      "D": "A pop-up appears to a user stating, \"Your computer may have been infected with spyware. Click here to install an anti-spyware tool to resolve this issue.\""
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 111,
    "originalNum": 27,
    "chapter": "CEH",
    "topic": "[CEH-C01] Reconnaissance, Footprinting & Scanning (Nhóm 1: server)",
    "question": "Fingerprinting an Operating System helps a cracker because:",
    "images": [],
    "options": {
      "A": "It defines exactly what software you have installed",
      "B": "It opens a security-delayed window based on the port being scanned",
      "C": "It doesn't depend on the patches that have been applied to fix existing security holes",
      "D": "It informs the cracker of which vulnerabilities he may be able to exploit on your system"
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 112,
    "originalNum": 28,
    "chapter": "CEH",
    "topic": "[CEH-C01] Reconnaissance, Footprinting & Scanning (Nhóm 1: server)",
    "question": "What type of analysis is performed when an attacker has partial knowledge of inner-workings of the application?",
    "images": [],
    "options": {
      "A": "Black-box",
      "B": "Announced",
      "C": "White-box",
      "D": "Grey-box"
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 113,
    "originalNum": 29,
    "chapter": "CEH",
    "topic": "[CEH-C01] Reconnaissance, Footprinting & Scanning (Nhóm 1: server)",
    "question": "ViruXine.W32 virus hides their presence by changing the underlying executable code. This Virus code mutates while keeping the original algorithm intact, the code changes itself each time it runs, but the function of the code (its semantics) will not change at all. Here is a section of the Virus code: What is this technique called?",
    "images": [],
    "options": {
      "A": "Polymorphic Virus",
      "B": "Metamorphic Virus",
      "C": "Dravidic Virus",
      "D": "Stealth Virus"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 114,
    "originalNum": 30,
    "chapter": "CEH",
    "topic": "[CEH-C01] Reconnaissance, Footprinting & Scanning (Nhóm 1: server)",
    "question": "Which utility will tell you in real time which ports are listening or in another state?",
    "images": [],
    "options": {
      "A": "Netstat",
      "B": "TCPView",
      "C": "Nmap",
      "D": "Loki"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 115,
    "originalNum": 31,
    "chapter": "CEH",
    "topic": "[CEH-C01] Reconnaissance, Footprinting & Scanning (Nhóm 1: server)",
    "question": "Which of the following is a command line packet analyzer similar to GUI-based Wireshark?",
    "images": [],
    "options": {
      "A": "nessus",
      "B": "tcpdump",
      "C": "ethereal",
      "D": "jack the ripper"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 116,
    "originalNum": 32,
    "chapter": "CEH",
    "topic": "[CEH-C01] Reconnaissance, Footprinting & Scanning (Nhóm 1: server)",
    "question": "Which of the following incident handling process phases is responsible for defining rules, collaborating human workforce, creating a back-up plan, and testing the plans for an organization?",
    "images": [],
    "options": {
      "A": "Preparation phase",
      "B": "Containment phase",
      "C": "Identification phase",
      "D": "Recovery phase"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 117,
    "originalNum": 33,
    "chapter": "CEH",
    "topic": "[CEH-C02] Reconnaissance, Footprinting & Scanning (Nhóm 2: dns)",
    "question": "What is the first step for a hacker conducting a DNS cache poisoning (DNS spoofing) attack against an organization?",
    "images": [],
    "options": {
      "A": "The attacker queries a nameserver using the DNS resolver.",
      "B": "The attacker makes a request to the DNS resolver.",
      "C": "The attacker forges a reply from the DNS resolver.",
      "D": "The attacker uses TCP to poison the ONS resofver."
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 118,
    "originalNum": 34,
    "chapter": "CEH",
    "topic": "[CEH-C02] Reconnaissance, Footprinting & Scanning (Nhóm 2: dns)",
    "question": "Which address translation scheme would allow a single public IP address to always correspond to a single machine on an internal network, allowing \"server publishing\"?",
    "images": [],
    "options": {
      "A": "Overloading Port Address Translation",
      "B": "Dynamic Port Address Translation",
      "C": "Dynamic Network Address Translation",
      "D": "Static Network Address Translation"
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 119,
    "originalNum": 35,
    "chapter": "CEH",
    "topic": "[CEH-C02] Reconnaissance, Footprinting & Scanning (Nhóm 2: dns)",
    "question": "is a set of extensions to DNS that provide the origin authentication of DNS data to DNS clients (resolvers) so as to reduce the threat of DNS poisoning, spoofing, and similar types of attacks.",
    "images": [],
    "options": {
      "A": "DNSSEC",
      "B": "Resource records",
      "C": "Resource transfer",
      "D": "Zone transfer"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 120,
    "originalNum": 36,
    "chapter": "CEH",
    "topic": "[CEH-C02] Reconnaissance, Footprinting & Scanning (Nhóm 2: dns)",
    "question": "Study the snort rule given below and interpret the rule. alert tcp any any --> 192.168.1.0/24 111 (content:\"|00 01 86 a5|\"; msG. \"mountd access\";)",
    "images": [],
    "options": {
      "A": "An alert is generated when a TCP packet is generated from any IP on the 192.168.1.0 subnet and destined to any IP on port 111",
      "B": "An alert is generated when any packet other than a TCP packet is seen on the network and destined for the 192.168.1.0 subnet",
      "C": "An alert is generated when a TCP packet is originated from port 111 of any IP address to the 192.168.1.0 subnet",
      "D": "An alert is generated when a TCP packet originating from any IP address is seen on the network and destined for any IP address on the 192.168.1.0 subnet on port 111"
    },
    "answer": "D",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 121,
    "originalNum": 37,
    "chapter": "CEH",
    "topic": "[CEH-C02] Reconnaissance, Footprinting & Scanning (Nhóm 2: dns)",
    "question": "Nedved is an IT Security Manager of a bank in his country. One day. he found out that there is a security breach to his company's email server based on analysis of a suspicious connection from the email server to an unknown IP Address. What is the first thing that Nedved needs to do before contacting the incident response team ?",
    "images": [],
    "options": {
      "A": "Leave it as it Is and contact the incident response te3m right away",
      "B": "Block the connection to the suspicious IP Address from the firewall",
      "C": "Disconnect the email server from the network",
      "D": "Migrate the connection to the backup email server"
    },
    "answer": "C",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 122,
    "originalNum": 38,
    "chapter": "CEH",
    "topic": "[CEH-C02] Reconnaissance, Footprinting & Scanning (Nhóm 2: dns)",
    "question": "Nathan is testing some of his network devices. Nathan is using Macof to try and flood the ARP cache of these switches. If these switches' ARP cache is successfully flooded, what will be the result?",
    "images": [],
    "options": {
      "A": "The switches will drop into hub mode if the ARP cache is successfully flooded.",
      "B": "If the ARP cache is flooded, the switches will drop into pix mode making it less susceptible to attacks.",
      "C": "Depending on the switch manufacturer, the device will either delete every entry in its ARP cache or reroute packets to the nearest switch.",
      "D": "The switches will route all traffic to the broadcast address created collisions."
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 123,
    "originalNum": 39,
    "chapter": "CEH",
    "topic": "[CEH-C02] Reconnaissance, Footprinting & Scanning (Nhóm 2: dns)",
    "question": "DHCP snooping is a great solution to prevent rogue DHCP servers on your network. Which security feature on switchers leverages the DHCP snooping database to help prevent man- in-the-middle attacks?",
    "images": [],
    "options": {
      "A": "Spanning tree",
      "B": "Dynamic ARP Inspection (DAI)",
      "C": "Port security",
      "D": "Layer 2 Attack Prevention Protocol (LAPP)"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 124,
    "originalNum": 40,
    "chapter": "CEH",
    "topic": "[CEH-C02] Reconnaissance, Footprinting & Scanning (Nhóm 2: dns)",
    "question": "In an internal security audit, the white hat hacker gains control over a user account and attempts to acquire access to another account's confidential files and information. How can he achieve this?",
    "images": [],
    "options": {
      "A": "Privilege Escalation",
      "B": "Shoulder-Surfing",
      "C": "Hacking Active Directory",
      "D": "Port Scanning"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 125,
    "originalNum": 41,
    "chapter": "CEH",
    "topic": "[CEH-C03] Enumeration & Service Probing",
    "question": "which of the following protocols can be used to secure an LDAP service against anonymous queries?",
    "images": [],
    "options": {
      "A": "SSO",
      "B": "RADIUS",
      "C": "WPA",
      "D": "NTLM"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 126,
    "originalNum": 42,
    "chapter": "CEH",
    "topic": "[CEH-C04] Vulnerability Analysis & System Hacking",
    "question": "Bob, your senior colleague, has sent you a mail regarding a deal with one of the clients. You are requested to accept the offer and you oblige. After 2 days. Bob denies that he had ever sent a mail. What do you want to \"\"know\"\" to prove yourself that it was Bob who had sent a mail?",
    "images": [],
    "options": {
      "A": "Authentication",
      "B": "Confidentiality",
      "C": "Integrity",
      "D": "Non-Repudiation"
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 127,
    "originalNum": 43,
    "chapter": "CEH",
    "topic": "[CEH-C04] Vulnerability Analysis & System Hacking",
    "question": "PGP, SSL, and IKE are all examples of which type of cryptography?",
    "images": [],
    "options": {
      "A": "Digest",
      "B": "Secret Key",
      "C": "Public Key",
      "D": "Hash Algorithm"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 128,
    "originalNum": 44,
    "chapter": "CEH",
    "topic": "[CEH-C04] Vulnerability Analysis & System Hacking",
    "question": "Which of the following algorithms can be used to guarantee the integrity of messages being sent, in transit, or stored?",
    "images": [],
    "options": {
      "A": "symmetric algorithms",
      "B": "asymmetric algorithms",
      "C": "hashing algorithms",
      "D": "integrity algorithms"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 129,
    "originalNum": 45,
    "chapter": "CEH",
    "topic": "[CEH-C04] Vulnerability Analysis & System Hacking",
    "question": "This kind of password cracking method uses word lists in combination with numbers and special characters:",
    "images": [],
    "options": {
      "A": "Hybrid",
      "B": "Linear",
      "C": "Symmetric",
      "D": "Brute Force"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 130,
    "originalNum": 46,
    "chapter": "CEH",
    "topic": "[CEH-C04] Vulnerability Analysis & System Hacking",
    "question": "Matthew, a black hat, has managed to open a meterpreter session to one of the kiosk machines in Evil Corp's lobby. He checks his current SID, which is S-1-5-21-1223352397- 1872883824-861252104-501. What needs to happen before Matthew has full administrator access?",
    "images": [],
    "options": {
      "A": "He must perform privilege escalation.",
      "B": "He needs to disable antivirus protection.",
      "C": "He needs to gain physical access.",
      "D": "He already has admin privileges, as shown by the \"501\" at the end of the SID."
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 131,
    "originalNum": 47,
    "chapter": "CEH",
    "topic": "[CEH-C04] Vulnerability Analysis & System Hacking",
    "question": "By using a smart card and pin, you are using a two-factor authentication that satisfies",
    "images": [],
    "options": {
      "A": "Something you are and something you remember",
      "B": "Something you have and something you know",
      "C": "Something you know and something you are",
      "D": "Something you have and something you are"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 132,
    "originalNum": 48,
    "chapter": "CEH",
    "topic": "[CEH-C04] Vulnerability Analysis & System Hacking",
    "question": "John the Ripper is a technical assessment tool used to test the weakness of which of the following?",
    "images": [],
    "options": {
      "A": "Passwords",
      "B": "File permissions",
      "C": "Firewall rulesets",
      "D": "Usernames"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 133,
    "originalNum": 49,
    "chapter": "CEH",
    "topic": "[CEH-C04] Vulnerability Analysis & System Hacking",
    "question": "Mr. Omkar performed tool-based vulnerability assessment and found two vulnerabilities. During analysis, he found that these issues are not true vulnerabilities. What will you call these issues?",
    "images": [],
    "options": {
      "A": "False positives",
      "B": "True negatives",
      "C": "True positives",
      "D": "False negatives"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 134,
    "originalNum": 50,
    "chapter": "CEH",
    "topic": "[CEH-C04] Vulnerability Analysis & System Hacking",
    "question": "Which among the following is the best example of the hacking concept called \"clearing tracks\"?",
    "images": [],
    "options": {
      "A": "After a system is breached, a hacker creates a backdoor to allow re-entry into a system.",
      "B": "During a cyberattack, a hacker injects a rootkit into a server.",
      "C": "An attacker gains access to a server through an exploitable vulnerability.",
      "D": "During a cyberattack, a hacker corrupts the event logs on all machines."
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 135,
    "originalNum": 51,
    "chapter": "CEH",
    "topic": "[CEH-C04] Vulnerability Analysis & System Hacking",
    "question": "In the context of Windows Security, what is a 'null' user?",
    "images": [],
    "options": {
      "A": "A user that has no skills",
      "B": "An account that has been suspended by the admin",
      "C": "A pseudo account that has no username and password",
      "D": "A pseudo account that was created for security administration purpose"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 136,
    "originalNum": 52,
    "chapter": "CEH",
    "topic": "[CEH-C05] Malware, Sniffing & Network Attacks",
    "question": "Which of the following programs is usually targeted at Microsoft Office products?",
    "images": [],
    "options": {
      "A": "Polymorphic virus",
      "B": "Multipart virus",
      "C": "Macro virus",
      "D": "Stealth virus"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 137,
    "originalNum": 53,
    "chapter": "CEH",
    "topic": "[CEH-C05] Malware, Sniffing & Network Attacks",
    "question": "Which of the following viruses tries to hide from anti-virus programs by actively altering and corrupting the chosen service call interruptions when they are being run?",
    "images": [],
    "options": {
      "A": "Macro virus",
      "B": "Stealth/Tunneling virus",
      "C": "Cavity virus",
      "D": "Polymorphic virus"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 138,
    "originalNum": 54,
    "chapter": "CEH",
    "topic": "[CEH-C05] Malware, Sniffing & Network Attacks",
    "question": "Which of the following describes the characteristics of a Boot Sector Virus?",
    "images": [],
    "options": {
      "A": "Modifies directory table entries so that directory entries point to the virus code instead of the actual program.",
      "B": "Moves the MBR to another location on the RAM and copies itself to the original location of the MBR.",
      "C": "Moves the MBR to another location on the hard disk and copies itself to the original location of the MBR.",
      "D": "Overwrites the original MBR and only executes the new virus code."
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 139,
    "originalNum": 55,
    "chapter": "CEH",
    "topic": "[CEH-C05] Malware, Sniffing & Network Attacks",
    "question": "Which type of malware spreads from one system to another or from one network to another and causes similar types of damage as viruses do to the infected system?",
    "images": [],
    "options": {
      "A": "Rootkit",
      "B": "Trojan",
      "C": "Worm",
      "D": "Adware"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 140,
    "originalNum": 56,
    "chapter": "CEH",
    "topic": "[CEH-C05] Malware, Sniffing & Network Attacks",
    "question": "When conducting a penetration test, it is crucial to use all means to get all available information about the target network. One of the ways to do that is by sniffing the network. Which of the following cannot be performed by the passive network sniffing?",
    "images": [],
    "options": {
      "A": "Identifying operating systems, services, protocols and devices",
      "B": "Modifying and replaying captured network traffic",
      "C": "Collecting unencrypted information about usernames and passwords",
      "D": "Capturing a network traffic for further analysis"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 141,
    "originalNum": 57,
    "chapter": "CEH",
    "topic": "[CEH-C05] Malware, Sniffing & Network Attacks",
    "question": "Which type of sniffing technique is generally referred as MiTM attack?",
    "images": [
      "/images/image53.jpg"
    ],
    "options": {
      "A": "Password Sniffing",
      "B": "ARP Poisoning",
      "C": "Mac Flooding",
      "D": "DHCP Sniffing"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 142,
    "originalNum": 58,
    "chapter": "CEH",
    "topic": "[CEH-C05] Malware, Sniffing & Network Attacks",
    "question": "An attacker redirects the victim to malicious websites by sending them a malicious link by email. The link appears authentic but redirects the victim to a malicious web page, which allows the attacker to steal the victim's data. What type of attack is this?",
    "images": [],
    "options": {
      "A": "Phishing",
      "B": "Vishing",
      "C": "Spoofing",
      "D": "DDoS"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 143,
    "originalNum": 59,
    "chapter": "CEH",
    "topic": "[CEH-C05] Malware, Sniffing & Network Attacks",
    "question": "A hacker has successfully infected an internet-facing server which he will then use to send junk mail, take part in coordinated attacks, or host junk email content. Which sort of trojan infects this server?",
    "images": [],
    "options": {
      "A": "Botnet Trojan",
      "B": "Banking Trojans",
      "C": "Turtle Trojans",
      "D": "Ransomware Trojans"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 144,
    "originalNum": 60,
    "chapter": "CEH",
    "topic": "[CEH-C05] Malware, Sniffing & Network Attacks",
    "question": "Which of the following is the best countermeasure to encrypting ransomwares?",
    "images": [],
    "options": {
      "A": "Use multiple antivirus softwares",
      "B": "Pay a ransom",
      "C": "Keep some generation of off-line backup",
      "D": "Analyze the ransomware to get decryption key of encrypted data"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 145,
    "originalNum": 61,
    "chapter": "CEH",
    "topic": "[CEH-C05] Malware, Sniffing & Network Attacks",
    "question": "The configuration allows a wired or wireless network interface controller to pass all traffic it receives to the Central Processing Unit (CPU), rather than passing only the frames that the controller is intended to receive. Which of the following is being described?",
    "images": [],
    "options": {
      "A": "Multi-cast mode",
      "B": "Promiscuous mode",
      "C": "WEM",
      "D": "Port forwarding"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 146,
    "originalNum": 62,
    "chapter": "CEH",
    "topic": "[CEH-C05] Malware, Sniffing & Network Attacks",
    "question": "Some clients of TPNQM SA were redirected to a malicious site when they tried to access the TPNQM main site. Bob, a system administrator at TPNQM SA, found that they were victims of DNS Cache Poisoning. What should Bob recommend to deal with such a threat?",
    "images": [],
    "options": {
      "A": "The use of security agents in clients' computers",
      "B": "The use of DNSSEC",
      "C": "The use of double-factor authentication",
      "D": "Client awareness"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 147,
    "originalNum": 63,
    "chapter": "CEH",
    "topic": "[CEH-C05] Malware, Sniffing & Network Attacks",
    "question": "_______ is a tool that can hide processes from the process list, can hide files, registry entries, and intercept keystrokes.",
    "images": [],
    "options": {
      "A": "Trojan",
      "B": "RootKit",
      "C": "DoS tool",
      "D": "Scanner"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 148,
    "originalNum": 64,
    "chapter": "CEH",
    "topic": "[CEH-C05] Malware, Sniffing & Network Attacks",
    "question": "Which command can be used to show the current TCP/IP connections?",
    "images": [],
    "options": {
      "A": "Netsh",
      "B": "Netstat",
      "C": "Net use connection",
      "D": "Net use"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 149,
    "originalNum": 65,
    "chapter": "CEH",
    "topic": "[CEH-C05] Malware, Sniffing & Network Attacks",
    "question": "Your company performs penetration tests and security assessments for small and medium- sized business in the local area. During a routine security assessment, you discover information that suggests your client is involved with human trafficking. What should you do?",
    "images": [],
    "options": {
      "A": "Confront the client in a respectful manner and ask her about the data.",
      "B": "Copy the data to removable media and keep it in case you need it.",
      "C": "Ignore the data and continue the assessment until completed as agreed.",
      "D": "Immediately stop work and contact the proper legal authorities."
    },
    "answer": "D",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 150,
    "originalNum": 66,
    "chapter": "CEH",
    "topic": "[CEH-C05] Malware, Sniffing & Network Attacks",
    "question": "You are tasked to configure the DHCP server to lease the last 100 usable IP addresses in subnet to. 1.4.0/23. Which of the following IP addresses could be teased as a result of the new configuration?",
    "images": [],
    "options": {
      "A": "210.1.55.200",
      "B": "10.1.4.254",
      "C": "10.1.5.200",
      "D": "10.1.4.156"
    },
    "answer": "C",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 151,
    "originalNum": 67,
    "chapter": "CEH",
    "topic": "[CEH-C05] Malware, Sniffing & Network Attacks",
    "question": "When analyzing the IDS logs, the system administrator noticed an alert was logged when the external router was accessed from the administrator's Computer to update the router configuration. What type of an alert is this?",
    "images": [],
    "options": {
      "A": "False negative",
      "B": "True negative",
      "C": "True positive",
      "D": "False positive"
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 152,
    "originalNum": 68,
    "chapter": "CEH",
    "topic": "[CEH-C05] Malware, Sniffing & Network Attacks",
    "question": "The collection of potentially actionable, overt, and publicly available information is known as",
    "images": [],
    "options": {
      "A": "Open-source intelligence",
      "B": "Real intelligence",
      "C": "Social intelligence",
      "D": "Human intelligence"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 153,
    "originalNum": 69,
    "chapter": "CEH",
    "topic": "[CEH-C05] Malware, Sniffing & Network Attacks",
    "question": "Which of the following is a component of a risk assessment?",
    "images": [],
    "options": {
      "A": "Administrative safeguards",
      "B": "Physical security",
      "C": "DMZ",
      "D": "Logical interface"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 154,
    "originalNum": 70,
    "chapter": "CEH",
    "topic": "[CEH-C06] Web Server, Web App & SQL Injection",
    "question": "While testing a web application in development, you notice that the web server does not properly ignore the \"dot dot slash\" (../) character string and instead returns the file listing of a folder structure of the server. What kind of attack is possible in this scenario?",
    "images": [],
    "options": {
      "A": "Cross-site scripting",
      "B": "Denial of service",
      "C": "SQL injection",
      "D": "Directory traversal"
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 155,
    "originalNum": 71,
    "chapter": "CEH",
    "topic": "[CEH-C06] Web Server, Web App & SQL Injection",
    "question": "This is an attack that takes advantage of a web site vulnerability in which the site displays content that includes un-sanitized user-provided data. What is this attack?",
    "images": [
      "/images/image54.jpg"
    ],
    "options": {
      "A": "Cross-site-scripting attack",
      "B": "SQL Injection",
      "C": "URL Traversal attack",
      "D": "Buffer Overflow attack"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 156,
    "originalNum": 72,
    "chapter": "CEH",
    "topic": "[CEH-C06] Web Server, Web App & SQL Injection",
    "question": "When you are testing a web application, it is very useful to employ a proxy tool to save every request and response. You can manually test every request and analyze the response to find vulnerabilities. You can test parameter and headers manually to get more precise results than if using web vulnerability scanners. What proxy tool will help you find web vulnerabilities?",
    "images": [],
    "options": {
      "A": "Maskgen",
      "B": "Dimitry",
      "C": "Burpsuite",
      "D": "Proxychains"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 157,
    "originalNum": 73,
    "chapter": "CEH",
    "topic": "[CEH-C06] Web Server, Web App & SQL Injection",
    "question": "During a black-box pen test you attempt to pass IRC traffic over port 80/TCP from a compromised web enabled host. The traffic gets blocked; however, outbound HTTP traffic is unimpeded. What type of firewall is inspecting outbound traffic?",
    "images": [],
    "options": {
      "A": "Circuit",
      "B": "Stateful",
      "C": "Application",
      "D": "Packet Filtering"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 158,
    "originalNum": 74,
    "chapter": "CEH",
    "topic": "[CEH-C06] Web Server, Web App & SQL Injection",
    "question": "To reach a bank web site, the traffic from workstations must pass through a firewall. You have been asked to review the firewall configuration to ensure that workstations in network 10.10.10.0/24 can only reach the bank web site 10.20.20.1 using https. Which of the following firewall rules meets this requirement?",
    "images": [],
    "options": {
      "A": "If (source matches 10.10.10.0/24 and destination matches 10.20.20.1 and port matches 443) then permit",
      "B": "If (source matches 10.10.10.0/24 and destination matches 10.20.20.1 and port matches 80 or 443) then permit",
      "C": "If (source matches 10.20.20.1 and destination matches 10.10.10.0/24 and port matches 443) then permit",
      "D": "If (source matches 10.10.10.0 and destination matches 10.20.20.1 and port matches 443) then permit"
    },
    "answer": "A",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 159,
    "originalNum": 75,
    "chapter": "CEH",
    "topic": "[CEH-C06] Web Server, Web App & SQL Injection",
    "question": "To hide the file on a Linux system, you have to start the filename with a specific character. What is the character?",
    "images": [],
    "options": {
      "A": "Exclamation mark (!)",
      "B": "Underscore (_)",
      "C": "Tilde H",
      "D": "Period (.)"
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 160,
    "originalNum": 76,
    "chapter": "CEH",
    "topic": "[CEH-C07] Wireless, Cloud, IoT & Cryptography",
    "question": "Alice needs to send a confidential document to her coworker. Bryan. Their company has public key infrastructure set up. Therefore. Alice both encrypts the message and digitally signs it. Alice uses to encrypt the message, and Bryan uses to confirm the digital signature.",
    "images": [],
    "options": {
      "A": "Bryan's public key; Bryan's public key",
      "B": "Alice's public key; Alice's public key",
      "C": "Bryan's private key; Alice's public key",
      "D": "Bryan's public key; Alice's public key"
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 161,
    "originalNum": 77,
    "chapter": "CEH",
    "topic": "[CEH-C07] Wireless, Cloud, IoT & Cryptography",
    "question": "Dorian Is sending a digitally signed email to Polly, with which key is Dorian signing this message and how is Poly validating It?",
    "images": [],
    "options": {
      "A": "Dorian is signing the message with his public key. and Poly will verify that the message came from Dorian by using Dorian's private key.",
      "B": "Dorian Is signing the message with Polys public key. and Poly will verify that the message came from Dorian by using Dorian's public key.",
      "C": "Dorian is signing the message with his private key. and Poly will verify that the message came from Dorian by using Dorian's public key.",
      "D": "Dorian is signing the message with Polys private key. and Poly will verify mat the message came from Dorian by using Dorian's public key."
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 162,
    "originalNum": 78,
    "chapter": "CEH",
    "topic": "[CEH-C07] Wireless, Cloud, IoT & Cryptography",
    "question": "User A is writing a sensitive email message to user B outside the local network. User A has chosen to use PKI to secure his message and ensure only user B can read the sensitive email. At what layer of the OSI layer does the encryption and decryption of the message take place?",
    "images": [],
    "options": {
      "A": "Application",
      "B": "Transport",
      "C": "Session",
      "D": "Presentation"
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 163,
    "originalNum": 79,
    "chapter": "CEH",
    "topic": "[CEH-C07] Wireless, Cloud, IoT & Cryptography",
    "question": "In this form of encryption algorithm, every Individual block contains 64-bit data, and three keys are used, where each key consists of 56 bits. Which is this encryption algorithm?",
    "images": [],
    "options": {
      "A": "IDEA",
      "B": "Triple Data Encryption standard",
      "C": "MDS encryption algorithm",
      "D": "AES"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 164,
    "originalNum": 80,
    "chapter": "CEH",
    "topic": "[CEH-C07] Wireless, Cloud, IoT & Cryptography",
    "question": "What is one of the advantages of using both symmetric and asymmetric cryptography in SSL/TLS?",
    "images": [],
    "options": {
      "A": "Supporting both types of algorithms allows less-powerful devices such as mobile phones to use symmetric encryption instead.",
      "B": "Symmetric algorithms such as AES provide a failsafe when asymmetric methods fail.",
      "C": "Symmetric encryption allows the server to security transmit the session keys out-of-band.",
      "D": "Asymmetric cryptography is computationally expensive in comparison. However, it is well- suited to securely negotiate keys for use with symmetric cryptography."
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 165,
    "originalNum": 81,
    "chapter": "CEH",
    "topic": "[CEH-C07] Wireless, Cloud, IoT & Cryptography",
    "question": "Internet Protocol Security IPsec is actually a suite of protocols. Each protocol within the suite provides different functionality. Collective IPsec does everything except.",
    "images": [],
    "options": {
      "A": "Protect the payload and the headers",
      "B": "Encrypt",
      "C": "Work at the Data Link Layer",
      "D": "Authenticate"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 166,
    "originalNum": 82,
    "chapter": "CEH",
    "topic": "[CEH-C07] Wireless, Cloud, IoT & Cryptography",
    "question": "Which of the following is the structure designed to verify and authenticate the identity of individuals within the enterprise taking part in a data exchange?",
    "images": [],
    "options": {
      "A": "SOA",
      "B": "biometrics",
      "C": "single sign on",
      "D": "PKI"
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 167,
    "originalNum": 83,
    "chapter": "CEH",
    "topic": "[CEH-C07] Wireless, Cloud, IoT & Cryptography",
    "question": "Which service in a PKI will vouch for the identity of an individual or company?",
    "images": [],
    "options": {
      "A": "KDC",
      "B": "CR",
      "C": "CBC",
      "D": "CA"
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 168,
    "originalNum": 84,
    "chapter": "CEH",
    "topic": "[CEH-C07] Wireless, Cloud, IoT & Cryptography",
    "question": "which type of virus can change its own code and then cipher itself multiple times as it replicates?",
    "images": [],
    "options": {
      "A": "Stealth virus",
      "B": "Tunneling virus",
      "C": "Cavity virus",
      "D": "Encryption virus"
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 169,
    "originalNum": 1,
    "chapter": "Cloud+",
    "topic": "[Cloud+-C01] Cloud Architecture & Deployment Models",
    "question": "A cross-site request forgery vulnerability exploited a web application that was hosted in a public IaaS network. A security engineer determined that deploying a WAF in blocking mode at a CDN would prevent the application from being exploited again. However, a week after implementing the WAF, the application was exploited again. Which of the following should the security engineer do to make the WAF control effective?",
    "images": [],
    "options": {
      "A": "Configure the DDoS protection on the CDN.",
      "B": "Install endpoint protection software on the VMs.",
      "C": "Add an ACL to the VM subnet.",
      "D": "Deploy an IDS on the IaaS network."
    },
    "answer": "C",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 170,
    "originalNum": 2,
    "chapter": "Cloud+",
    "topic": "[Cloud+-C01] Cloud Architecture & Deployment Models",
    "question": "A developer is trying to pull a container image from a repository and receives an authentication error. Which of the following best explains the difference between public and private repositories?",
    "images": [],
    "options": {
      "A": "A private repository requires authorization; a public repository does not",
      "B": "A public repository stores proprietary code; a private repository stores open-source code",
      "C": "A private repository is accessible from any network; a public repository is not",
      "D": "A public repository requires VPN access; a private repository does not"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 171,
    "originalNum": 3,
    "chapter": "Cloud+",
    "topic": "[Cloud+-C01] Cloud Architecture & Deployment Models",
    "question": "A company's content management system (CMS) service runs on an IaaS cluster on a public cloud. The CMS service is frequently targeted by a malicious threat actor using DDoS. Which of the following should a cloud engineer monitor to identify attacks?",
    "images": [],
    "options": {
      "A": "Network flow logs",
      "B": "Endpoint detection and response logs",
      "C": "Cloud provider event logs",
      "D": "Instance syslog"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 172,
    "originalNum": 4,
    "chapter": "Cloud+",
    "topic": "[Cloud+-C01] Cloud Architecture & Deployment Models",
    "question": "A DevOps team wants to prevent secrets such as API keys and passwords from being exposed during the CI/CD pipeline. Which of the following is the BEST approach?",
    "images": [],
    "options": {
      "A": "Encrypt all source code before committing",
      "B": "Use public repositories with secret scanning enabled",
      "C": "Store container images in private repositories",
      "D": "Rotate secrets after every deployment"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 173,
    "originalNum": 5,
    "chapter": "Cloud+",
    "topic": "[Cloud+-C01] Cloud Architecture & Deployment Models",
    "question": "A cloud engineer is designing a cloud native, three-tier application. The engineer must adhere to the following security best practices: - Minimal services should run on all layers of the stack. - The solution should be vendor agnostic. - Virtualization could be used over physical hardware. Which of the following concepts should the engineer use to design the system to best meet these requirements?",
    "images": [],
    "options": {
      "A": "Virtual machine",
      "B": "Microservices",
      "C": "Fan-out",
      "D": "Cloud-provided managed services"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 174,
    "originalNum": 6,
    "chapter": "Cloud+",
    "topic": "[Cloud+-C01] Cloud Architecture & Deployment Models",
    "question": "A company needs to deploy its own code directly in the cloud without provisioning additional infrastructure. Which of the following is the best cloud service model for the company to use?",
    "images": [],
    "options": {
      "A": "PaaS",
      "B": "SaaS",
      "C": "IaaS",
      "D": "XaaS"
    },
    "answer": "A",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 175,
    "originalNum": 7,
    "chapter": "Cloud+",
    "topic": "[Cloud+-C01] Cloud Architecture & Deployment Models",
    "question": "Which of the following migration types is best to use when migrating a highly available application, which is normally hosted on a local VM cluster, for usage with an external user population?",
    "images": [],
    "options": {
      "A": "Cloud to on-premises",
      "B": "Cloud to cloud",
      "C": "On-premises to cloud",
      "D": "On-premises to on-premises"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 176,
    "originalNum": 8,
    "chapter": "Cloud+",
    "topic": "[Cloud+-C01] Cloud Architecture & Deployment Models",
    "question": "Which of the following compute resources is the most optimal for running a single scripted task on a schedule?",
    "images": [],
    "options": {
      "A": "Bare-metal server",
      "B": "Managed container",
      "C": "Virtual machine",
      "D": "Serverless function"
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 177,
    "originalNum": 9,
    "chapter": "Cloud+",
    "topic": "[Cloud+-C01] Cloud Architecture & Deployment Models",
    "question": "A cloud engineer suspects that a compromised virtual machine is performing cryptojacking. Which of the following metrics would BEST confirm this suspicion?",
    "images": [],
    "options": {
      "A": "Memory utilization",
      "B": "Network bandwidth",
      "C": "Disk I/O operations",
      "D": "CPU utilization percentage"
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 178,
    "originalNum": 10,
    "chapter": "Cloud+",
    "topic": "[Cloud+-C01] Cloud Architecture & Deployment Models",
    "question": "An organization is hosting a seminar with eight individuals who need to connect to their own dedicated VM. The technician used the following VM configurations: IP address: DHCP NIC: 1Gbps Network: 10.1.10.0/29 Several users are unable to access their VMs. Which of the following best describes the reason?",
    "images": [],
    "options": {
      "A": "Not enough addresses are available.",
      "B": "The routes are misconfigured.",
      "C": "Too much traffic is on the network.",
      "D": "DHCP is not working correctly on the VM."
    },
    "answer": "A",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 179,
    "originalNum": 11,
    "chapter": "Cloud+",
    "topic": "[Cloud+-C01] Cloud Architecture & Deployment Models",
    "question": "A developer sends multiple requests to a SaaS application in a short amount of time. The developer realizes that the entire server and all other users can no longer send requests to the application. Which of the following best describes the issue?",
    "images": [],
    "options": {
      "A": "Service quotas",
      "B": "API rate limiting",
      "C": "Full outage",
      "D": "Regional service availability"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 180,
    "originalNum": 12,
    "chapter": "Cloud+",
    "topic": "[Cloud+-C02] Cloud Security & Identity Management",
    "question": "Which of the following vulnerability management phases includes the process of discovering newly introduced security vulnerabilities?",
    "images": [],
    "options": {
      "A": "Scanning",
      "B": "Identification",
      "C": "Reporting",
      "D": "Remediation"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 181,
    "originalNum": 13,
    "chapter": "Cloud+",
    "topic": "[Cloud+-C02] Cloud Security & Identity Management",
    "question": "A cloud engineer is configuring two servers in the same /28 subnet. Server 1 is at 172.16.12.10. The engineer needs to move Server 2 to a DIFFERENT /28 subnet. Which of the following IP addresses should be assigned to Server 2?",
    "images": [],
    "options": {
      "A": "172.16.12.11",
      "B": "172.16.12.14",
      "C": "172.16.12.18",
      "D": "172.16.12.8"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 182,
    "originalNum": 14,
    "chapter": "Cloud+",
    "topic": "[Cloud+-C02] Cloud Security & Identity Management",
    "question": "A cloud engineer needs to integrate a new payment processor with an existing e-commerce website. Which of the following technologies is the best fit for this integration?",
    "images": [],
    "options": {
      "A": "RPC over SSL",
      "B": "Transactional SQL",
      "C": "REST API over HTTPS",
      "D": "Secure web socket"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 183,
    "originalNum": 15,
    "chapter": "Cloud+",
    "topic": "[Cloud+-C02] Cloud Security & Identity Management",
    "question": "A cloud engineer receives reports that some users are unable to access certain cloud resources after a recent change to IAM policies. Which of the following should the engineer do FIRST to identify the root cause?",
    "images": [],
    "options": {
      "A": "Roll back the IAM policy changes",
      "B": "Review the permissions that were changed",
      "C": "Create new IAM roles for the affected users",
      "D": "Check cloud provider status page"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 184,
    "originalNum": 16,
    "chapter": "Cloud+",
    "topic": "[Cloud+-C02] Cloud Security & Identity Management",
    "question": "A security analyst is investigating an intrusion in a cloud environment. After investigating and determining the malicious IP addresses, which of the following steps should be taken NEXT?",
    "images": [],
    "options": {
      "A": "Perform a root cause analysis",
      "B": "Block the IP addresses in the firewall",
      "C": "Notify law enforcement",
      "D": "Restore from backup"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 185,
    "originalNum": 17,
    "chapter": "Cloud+",
    "topic": "[Cloud+-C02] Cloud Security & Identity Management",
    "question": "Which of the following best describes the list of known security vulnerabilities?",
    "images": [],
    "options": {
      "A": "Common Weaknesses and Enumerations",
      "B": "Data Security Standards",
      "C": "Zero Trust",
      "D": "Common Vulnerabilities and Exposures"
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 186,
    "originalNum": 18,
    "chapter": "Cloud+",
    "topic": "[Cloud+-C03] Cloud Operations, Automation & IaC",
    "question": "A security team needs to assess the severity of a newly discovered vulnerability. Which of the following frameworks provides a standardized method for calculating a severity score?",
    "images": [],
    "options": {
      "A": "MITRE ATT&CK",
      "B": "CVSS",
      "C": "OWASP",
      "D": "NIST CSF"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 187,
    "originalNum": 19,
    "chapter": "Cloud+",
    "topic": "[Cloud+-C03] Cloud Operations, Automation & IaC",
    "question": "An organization's critical data was exfiltrated from a computer system in a cyberattack. A cloud analyst wants to identify the root cause and is reviewing the following security logs of a software web application: \"2021/12/18 09:33:12\" \"10.34.32.18\" \"104.224.123.119\" \"POST /login.php?u=administrator&p=or%201%20=1\" \"2021/12/18 09:33:13\" \"10.34.32.18\" \"104.224.123.119\" \"POST /login.php?u=administrator&p=%27%0A\" \"2021/12/18 09:33:14\" \"10.34.32.18\" \"104.224.123.119\" \"POST /login.php?u=administrator&p=%26\" \"2021/12/18 09:33:17\" \"10.34.32.18\" \"104.224.123.119\" \"POST /login.php?u=administrator&p=%3B\" \"2021/12/18 09:33:12\" \"10.34.32.18\" \"104.224.123.119\" \"POST /login.php?u=admin&p=or%201%20=1\" \"2021/12/18 09:33:19\" \"10.34.32.18\" \"104.224.123.119\" \"POST /login.php?u=admin&p=%27%0A\" \"2021/12/18 09:33:21\" \"10.34.32.18\" \"104.224.123.119\" \"POST /login.php?u=admin&p=%26\" \"2021/12/18 09:33:23\" \"10.34.32.18\" \"104.224.123.119\" \"POST /login.php?u=admin&p=%3B\" Which of the following types of attacks occurred?",
    "images": [],
    "options": {
      "A": "SQL injection",
      "B": "Cross-site scripting",
      "C": "Reuse of leaked credentials",
      "D": "Privilege escalation"
    },
    "answer": "A",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 188,
    "originalNum": 20,
    "chapter": "Cloud+",
    "topic": "[Cloud+-C04] Performance, Monitoring, Backup & DR",
    "question": "A company must retain compliance data for more than 10 years. The data is rarely accessed. Which of the following storage tiers would be the MOST cost-efficient?",
    "images": [],
    "options": {
      "A": "Archive tier",
      "B": "Cold tier",
      "C": "Warm tier",
      "D": "Hot tier"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 189,
    "originalNum": 21,
    "chapter": "Cloud+",
    "topic": "[Cloud+-C04] Performance, Monitoring, Backup & DR",
    "question": "A banking firm's cloud server will be decommissioned after a successful proof of concept using mirrored data. Which of the following is the best action to take regarding the storage used on the decommissioned server?",
    "images": [],
    "options": {
      "A": "Keep it temporarily.",
      "B": "Archive it.",
      "C": "Delete it.",
      "D": "Retain it permanently."
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 190,
    "originalNum": 22,
    "chapter": "Cloud+",
    "topic": "[Cloud+-C04] Performance, Monitoring, Backup & DR",
    "question": "Which of the following types of storage provides the greatest performance advantage for a traditional relational database?",
    "images": [],
    "options": {
      "A": "File",
      "B": "Object",
      "C": "Block",
      "D": "Ephemeral"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 191,
    "originalNum": 23,
    "chapter": "Cloud+",
    "topic": "[Cloud+-C04] Performance, Monitoring, Backup & DR",
    "question": "A cloud developer is creating a static website that customers will be accessing globally. Which of the following services will help reduce latency?",
    "images": [],
    "options": {
      "A": "VPC",
      "B": "Application load balancer",
      "C": "CDN",
      "D": "API gateway"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 192,
    "originalNum": 24,
    "chapter": "Cloud+",
    "topic": "[Cloud+-C04] Performance, Monitoring, Backup & DR",
    "question": "A cloud engineer is designing a disaster recovery solution. The solution requires a maximum of one second of data loss at the time of failover. Which of the following replication methods should the cloud engineer use?",
    "images": [],
    "options": {
      "A": "Asynchronous replication",
      "B": "Snapshot-based replication",
      "C": "Synchronous replication",
      "D": "Point-in-time replication"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 193,
    "originalNum": 25,
    "chapter": "Cloud+",
    "topic": "[Cloud+-C04] Performance, Monitoring, Backup & DR",
    "question": "Which of the following best describes a characteristic of a hot site?",
    "images": [],
    "options": {
      "A": "Servers in the hot site are clustered with the main site.",
      "B": "Network traffic is balanced between the main site and hot site servers.",
      "C": "Offline server backups are replicated hourly from the main site.",
      "D": "All servers are replicated from the main site in an online status."
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 194,
    "originalNum": 1,
    "chapter": "CSA",
    "topic": "[CSA-C01] SOC Operations, Workflow & Architecture (Nhóm 1: incident)",
    "question": "Daniel is a member of an IRT, which was started recently in a company named Mesh Tech. He wanted to find the purpose and scope of the planned incident response capabilities. What is he looking for?",
    "images": [],
    "options": {
      "A": "Incident Response Intelligence",
      "B": "Incident Response Mission",
      "C": "Incident Response Vision",
      "D": "Incident Response Resources"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 195,
    "originalNum": 2,
    "chapter": "CSA",
    "topic": "[CSA-C01] SOC Operations, Workflow & Architecture (Nhóm 1: incident)",
    "question": "At 9:15 AM EST, Marcus Wong, a Financial Operations analyst at GlobalTech, contacts the SOC team after noticing that his Excel spreadsheets are automatically encrypting themselves with unusual file extensions (e.g., .locked or .crypt). The SOC's Tier 1 analyst logs the incident as ticket #INC-89271 in the SIEM system and escalates it to Jennifer Park, a Tier 2 SOC analyst on the Security Team, for further investigation. Which phase of the Incident Response process is currently taking place?",
    "images": [],
    "options": {
      "A": "Notification",
      "B": "Incident Recording and Assignment",
      "C": "Incident Triage",
      "D": "Containment"
    },
    "answer": "B",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 196,
    "originalNum": 3,
    "chapter": "CSA",
    "topic": "[CSA-C01] SOC Operations, Workflow & Architecture (Nhóm 1: incident)",
    "question": "Emmanuel is working as a SOC analyst in a company named Tobey Tech. The manager of Tobey Tech recently recruited an Incident Response Team (IRT) for his company. In the process of collaboration with the IRT, Emmanuel just escalated an incident to the IRT. What is the first step that the IRT will do to the incident escalated by Emmanuel?",
    "images": [],
    "options": {
      "A": "Incident Analysis and Validation",
      "B": "Incident Recording",
      "C": "Incident Classification",
      "D": "Incident Prioritization"
    },
    "answer": "B",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 197,
    "originalNum": 4,
    "chapter": "CSA",
    "topic": "[CSA-C01] SOC Operations, Workflow & Architecture (Nhóm 1: incident)",
    "question": "Sarah, a financial analyst at a multinational corporation, is suspected of leaking sensitive financial data to an unauthorized external party. The SOC team has observed anomalous data transfer patterns originating from her account, flagged by the SIEM system, indicating potential data exfiltration. The incident response team within the SOC has been tasked with containing the incident swiftly to minimize data loss and protect critical assets. As a SOC analyst, which of the following should be prioritized as the initial containment measure to address this threat?",
    "images": [],
    "options": {
      "A": "Access Control",
      "B": "Change Passwords Regularly",
      "C": "Data Centric Audit and Protection (DCAP)",
      "D": "Isolate the Storage"
    },
    "answer": "A",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 198,
    "originalNum": 5,
    "chapter": "CSA",
    "topic": "[CSA-C01] SOC Operations, Workflow & Architecture (Nhóm 1: incident)",
    "question": "At 10:30 AM, during routine monitoring, SOC's Tier-1 Jennifer detects unusual network traffic and confirms an active LockBit ransomware infection targeting systems in the finance department. She escalates the issue to the SOC lead, Sarah, who activates the Incident Response Team (IRT) and instructs the network team to isolate the finance department's VLAN to prevent further spread across the network. Which phase of the Incident Response process is currently being implemented?",
    "images": [],
    "options": {
      "A": "Containment",
      "B": "Eradication",
      "C": "Notification",
      "D": "Evidence Gathering and Forensic Analysis"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 199,
    "originalNum": 6,
    "chapter": "CSA",
    "topic": "[CSA-C01] SOC Operations, Workflow & Architecture (Nhóm 1: incident)",
    "question": "A SOC team at a major financial institution detects unauthorized access attempts on its web application. The security team reviews the logs to find the web application is compromised. To determine the exact attack technique used and implement necessary mitigation measures, the forensic investigators assess cookie attributes (such as HttpOnly, Secure, and SameSite) for security weaknesses, and track anomalous request patterns that deviate from normal user behavior. Which of the following attack vectors is the forensic team investigating in the above investigation?",
    "images": [],
    "options": {
      "A": "SQL Injection",
      "B": "Cross-Site Scripting (XSS)",
      "C": "Man-in-the-Middle (MITM) Attack",
      "D": "Session Poisoning"
    },
    "answer": "D",
    "difficulty": "Khó",
    "explanation": ""
  },
  {
    "id": 200,
    "originalNum": 7,
    "chapter": "CSA",
    "topic": "[CSA-C01] SOC Operations, Workflow & Architecture (Nhóm 1: incident)",
    "question": "The Security Operations Center (SOC) team at Rapid Response Group, a leading cybersecurity firm, is facing challenges in managing security incidents efficiently. With an increasing volume of alerts and security events being generated daily in their Microsoft Sentinel environment, the team is struggling to respond to threats quickly and consistently. To enhance their incident response capabilities, they aim to automate routine security tasks, such as log collection, alert triaging, remediation steps, and notifications to stakeholders. By implementing automated workflows, they seek to reduce response times, eliminate manual intervention for repetitive actions, and ensure a standardized approach to handling security threats across the organization. Which component of Microsoft Sentinel should they utilize to create these automated workflows for incident response?",
    "images": [],
    "options": {
      "A": "Community",
      "B": "Workspace",
      "C": "Playbooks",
      "D": "Analytics"
    },
    "answer": "C",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 201,
    "originalNum": 8,
    "chapter": "CSA",
    "topic": "[CSA-C01] SOC Operations, Workflow & Architecture (Nhóm 1: incident)",
    "question": "The SOC team at a national cybersecurity agency has detected anomalous network traffic originating from a sensitive government server. Initial analysis suggests a potential intrusion, leading the SOC team to escalate the incident to the forensic team for deeper investigation. Upon forensic examination, the team discovers a trojan on the compromised server. The trojan is suspected of engaging in data exfiltration, raising concerns about potential backdoor access and long-term persistence mechanisms employed by the malware. Given the severity of the situation, the lead malware analyst is tasked with conducting an in-depth analysis of the trojan to determine its capabilities, e.g., command execution, privilege escalation, keylogging, its persistence mechanisms, e.g., registry modifications, scheduled tasks, startup entries, and any backdoor functionalities, e.g., remote access and hidden communication channels. However, due to the sensitive nature of the system and the risk of unintended execution, the analyst must analyze the trojan’s binary code at the instruction level without actually executing it. Which technique should the forensic analyst use?",
    "images": [],
    "options": {
      "A": "Network Behavior Monitoring",
      "B": "Malware Disassembly",
      "C": "Dynamic Code Injection",
      "D": "Interactive Debugging"
    },
    "answer": "B",
    "difficulty": "Khó",
    "explanation": ""
  },
  {
    "id": 202,
    "originalNum": 9,
    "chapter": "CSA",
    "topic": "[CSA-C01] SOC Operations, Workflow & Architecture (Nhóm 1: incident)",
    "question": "Katie is working in the Cyber Security department of an international Financial Corporation, INT FIN Corp., as a SOC analyst. She is responsible for monitoring logs to detect potential security threats in real time. Her team needs to implement a functionality as part of the incident response plan such that the system continuously scans logs for anomalies, identifies suspicious activities, and sends notifications when predefined security thresholds are reached, as well as generates incidents or issue tickets to ensure immediate response and mitigation. It must provide critical details such as the type of event, its duration, the affected device, and its OS version. Which function should she configure to achieve this?",
    "images": [],
    "options": {
      "A": "Alerting and Reporting",
      "B": "Log parsing",
      "C": "Log normalization",
      "D": "Log collection"
    },
    "answer": "A",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 203,
    "originalNum": 10,
    "chapter": "CSA",
    "topic": "[CSA-C01] SOC Operations, Workflow & Architecture (Nhóm 1: incident)",
    "question": "In the standard incident response escalation workflow within a SOC, which role is responsible for investigating the scope and impact of an alert escalated by Tier 1, and formally declaring it as a security incident?",
    "images": [],
    "options": {
      "A": "Security Analyst - Level 1",
      "B": "Incident Responder",
      "C": "Threat Hunter",
      "D": "Security Analyst - Level 2"
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 204,
    "originalNum": 11,
    "chapter": "CSA",
    "topic": "[CSA-C01] SOC Operations, Workflow & Architecture (Nhóm 1: incident)",
    "question": "Which analytical process within the SOC involves determining the sources of alerts, the affected system, and the main reason for the issue?",
    "images": [],
    "options": {
      "A": "Incident Triage",
      "B": "Incident Reporting",
      "C": "Incident Analysis",
      "D": "Vulnerability Discovery"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 205,
    "originalNum": 12,
    "chapter": "CSA",
    "topic": "[CSA-C01] SOC Operations, Workflow & Architecture (Nhóm 1: incident)",
    "question": "Jake Carter, a SOC analyst at a financial institution in New York, is responsible for monitoring network traffic to detect potential data exfiltration attempts. His team uses a security solution that inspects data packets in real time as they traverse the network. During an incident response, Jake observes that the solution struggles to analyze encrypted traffic, limiting its effectiveness in identifying threats hidden within secure communications. Which security control with this known limitation is the SOC team relying on?",
    "images": [],
    "options": {
      "A": "IPsec",
      "B": "VPN",
      "C": "Packet filters",
      "D": "SSH"
    },
    "answer": "C",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 206,
    "originalNum": 13,
    "chapter": "CSA",
    "topic": "[CSA-C01] SOC Operations, Workflow & Architecture (Nhóm 1: incident)",
    "question": "A telecommunications company wants to integrate external consultants for a short-term audit of their SOC environment. The SOC Manager needs to ensure these external personnel align their tasks with the SOC's daily operations without disrupting Tier 1 analysts. Based on SOC collaboration best practices, how should these external personnel interact within the SOC?",
    "images": [],
    "options": {
      "A": "They should directly instruct Tier 1 and Tier 2 analysts on new protocols.",
      "B": "They should bypass the SOC Manager and report only to the CISO.",
      "C": "They should communicate with the SOC Manager and relevant analysts to address specific needs or gaps identified during their involvement.",
      "D": "They should take over the role of the Incident Response Coordinator during the audit."
    },
    "answer": "C",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 207,
    "originalNum": 14,
    "chapter": "CSA",
    "topic": "[CSA-C01] SOC Operations, Workflow & Architecture (Nhóm 1: incident)",
    "question": "Charline is working as an L2 SOC Analyst. One day, an L1 SOC Analyst escalated an incident to her for further investigation and confirmation. Charline, after a thorough investigation, confirmed the incident and assigned it with an initial priority. What would be her next action according to the SOC workflow?",
    "images": [],
    "options": {
      "A": "She should immediately escalate this issue to the management",
      "B": "She should immediately contact the network administrator to solve the problem",
      "C": "She should communicate this incident to the media immediately",
      "D": "She should formally raise a ticket and forward it to the IRT"
    },
    "answer": "D",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 208,
    "originalNum": 15,
    "chapter": "CSA",
    "topic": "[CSA-C01] SOC Operations, Workflow & Architecture (Nhóm 1: incident)",
    "question": "In an effort to prepare for potential security breaches, a mid-sized financial firm purchases a policy from a third-party company. This policy guarantees cash compensation to help cover financial losses, legal fees, and recovery costs in the event of a ransomware attack. Which \"Preparation for Incident Response\" component has the firm acquired?",
    "images": [],
    "options": {
      "A": "A Data Backup Plan",
      "B": "Cyber Insurance",
      "C": "An Incident Response Ticketing System",
      "D": "A SOAR Platform"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 209,
    "originalNum": 16,
    "chapter": "CSA",
    "topic": "[CSA-C01] SOC Operations, Workflow & Architecture (Nhóm 1: incident)",
    "question": "A leading e-commerce company relies on backend servers for processing customer transactions. You are working with their cybersecurity team as a SOC analyst. One morning, you notice a sharp increase in CPU utilization on one of your backend servers. Your team scans and monitors the server and find out that an unknown process is running, which is consuming excessive resources. You further perform detailed forensic analysis and identify the presence of an unrecognized scheduled task that triggers a PowerShell script connecting to an unknown IP. What should you do to confirm whether this is an active attack?",
    "images": [],
    "options": {
      "A": "Analyze the system logs for unauthorized changes",
      "B": "Analyze the network logs to identify external connections",
      "C": "Check file integrity and detect recent unauthorized changes",
      "D": "Review user access logs for unauthorized activity"
    },
    "answer": "B",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 210,
    "originalNum": 17,
    "chapter": "CSA",
    "topic": "[CSA-C01] SOC Operations, Workflow & Architecture (Nhóm 1: incident)",
    "question": "Jannet works in a multinational corporation that operates multiple data centers, cloud environments, and on-premises systems. As a SOC analyst, she notices that security incidents are taking too long to detect and investigate. After analyzing this, she discovers that logs from firewalls, endpoint security solutions, authentication servers, and cloud applications are scattered across different systems in various formats; hence, her team has to manually convert logs into a readable format before investigating incidents. What approach should she implement to enable accepting the logs from heterogeneous sources with different formats and converting them into common format and improving incident detection and response time?",
    "images": [],
    "options": {
      "A": "Log collection",
      "B": "Log correlation",
      "C": "Log normalization",
      "D": "Log transformation"
    },
    "answer": "C",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 211,
    "originalNum": 18,
    "chapter": "CSA",
    "topic": "[CSA-C01] SOC Operations, Workflow & Architecture (Nhóm 1: incident)",
    "question": "The SOC team is tasked with enhancing the security of an organization’s network infrastructure. The organization’s public-facing web servers, which handle customer transactions, need to be isolated from the internal private network containing sensitive employee data and proprietary systems. The goal is to create a buffer zone that limits exposure of internal systems if the web servers are compromised during a cyberattack, such as a DDoS or SQL injection attempt. As a SOC analyst, which network architecture component would you recommend implementing to establish this isolated region?",
    "images": [],
    "options": {
      "A": "Honeypot",
      "B": "De-Militarized Zone (DMZ)",
      "C": "Intrusion Detection Systems (IDS)",
      "D": "Firewall"
    },
    "answer": "B",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 212,
    "originalNum": 19,
    "chapter": "CSA",
    "topic": "[CSA-C01] SOC Operations, Workflow & Architecture (Nhóm 1: incident)",
    "question": "A SOC team notices that malware-related incidents have increased over the past six months, targeting endpoints through phishing campaigns. They need to present a report to the security leadership team to justify investing in advanced email filtering solutions and end-user security training. Which SOC report will best support their case?",
    "images": [],
    "options": {
      "A": "Monitoring Summary Report",
      "B": "Incident Report",
      "C": "Real-Time Monitoring Report",
      "D": "Trend Analysis Report"
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 213,
    "originalNum": 20,
    "chapter": "CSA",
    "topic": "[CSA-C01] SOC Operations, Workflow & Architecture (Nhóm 1: incident)",
    "question": "NationalHealth, a government agency responsible for managing sensitive patient health records, is subject to strict data sovereignty regulations that require all data to be stored and processed within the country's borders. The agency's leadership is deeply concerned about the potential risks associated with outsourcing security operations, as they need to ensure complete control over the handling of patient data. They also face increasing cyber threats and require a 24/7 security monitoring capability. The agency has a large budget, and is able to hire many security professionals. They need 24/7 security monitoring, and the emphasis on maintaining complete control over sensitive data, which SOC model would be suitable for their needs?",
    "images": [],
    "options": {
      "A": "Outsourced SOC Model",
      "B": "A combination of multiple MSSP's",
      "C": "In-House/Internal SOC Model",
      "D": "Hybrid SOC Model expertise of an MSSP"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 214,
    "originalNum": 21,
    "chapter": "CSA",
    "topic": "[CSA-C01] SOC Operations, Workflow & Architecture (Nhóm 1: incident)",
    "question": "You are working with a team of SOC analysts in a large corporation company. The HR department receives an urgent email from someone impersonating a high-level executive, requesting immediate transfer of sensitive employee data. The email includes an official-looking document and a phone number for verification. Feeling pressured, the HR manager calls the number and confirms the request. After transfer of the data, you notice this unusual data transfer and your team investigates to discover that the email was fraudulent, and the executive had no knowledge of the request. What type of attack did your HR department face in this scenario?",
    "images": [],
    "options": {
      "A": "Application Exploit",
      "B": "Credential Theft",
      "C": "Social Engineering Attack",
      "D": "Web-Based Intrusion"
    },
    "answer": "C",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 215,
    "originalNum": 22,
    "chapter": "CSA",
    "topic": "[CSA-C01] SOC Operations, Workflow & Architecture (Nhóm 1: incident)",
    "question": "In the context of SOC components, what is the primary role of \"Processes\"?",
    "images": [],
    "options": {
      "A": "To act as the physical infrastructure that collects and stores data.",
      "B": "To automatically execute incident response actions without human intervention.",
      "C": "To act as a link between people and technology, ensuring the right team performs the right tasks seamlessly.",
      "D": "To design the organizational chart and hire new security analysts."
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 216,
    "originalNum": 23,
    "chapter": "CSA",
    "topic": "[CSA-C01] SOC Operations, Workflow & Architecture (Nhóm 1: incident)",
    "question": "David Reynolds, a SOC analyst at a healthcare organization, is investigating a series of suspicious login attempts flagged by the SIEM (Security Information and Event Management) system. To mitigate the risk of brute-force attacks on the target endpoints, he collaborates with the IT team to implement an automatic account lockout policy. This policy temporarily disables user accounts after multiple failed login attempts, preventing attackers from repeatedly guessing passwords to gain unauthorized access. Within the SOC’s eradication strategy, which category of measures does this action align with?",
    "images": [],
    "options": {
      "A": "Authentication and Authorization Measures",
      "B": "Physical Security Measures",
      "C": "Network Security Measures",
      "D": "Host Security Measures"
    },
    "answer": "A",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 217,
    "originalNum": 24,
    "chapter": "CSA",
    "topic": "[CSA-C01] SOC Operations, Workflow & Architecture (Nhóm 1: incident)",
    "question": "An employee reports receiving an email with an attachment named \"Q3_Invoice.doc.exe\". The email gateway logs show this file bypassed initial filters because of its obfuscated extension. The SOC team determines it is a malware delivery attempt. Which specific type of IoC does this represent?",
    "images": [],
    "options": {
      "A": "Social Media Post",
      "B": "Suspicious Email Attachment",
      "C": "Anomalous DNS Request",
      "D": "Unauthorized Port Scanning"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 218,
    "originalNum": 25,
    "chapter": "CSA",
    "topic": "[CSA-C01] SOC Operations, Workflow & Architecture (Nhóm 1: incident)",
    "question": "In the context of computer forensics and evidence gathering, what is the primary purpose of maintaining a \"Chain of Custody\" document?",
    "images": [],
    "options": {
      "A": "To automatically eradicate malware from the compromised systems.",
      "B": "To list all the software patches applied during the recovery phase.",
      "C": "To record every individual who accessed the evidence, their actions, and timestamps, ensuring legal admissibility.",
      "D": "To define the communication plan between the SOC and external media."
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 219,
    "originalNum": 26,
    "chapter": "CSA",
    "topic": "[CSA-C01] SOC Operations, Workflow & Architecture (Nhóm 1: incident)",
    "question": "A mid-sized hospital’s SOC team has recently detected multiple malware incidents that have disrupted access to patient records and caused operational inefficiencies. The SOC analysts have been tasked with eradicating the current infections and preventing future attacks by addressing the underlying vulnerabilities that allowed the malware to breach the hospital’s defenses. As an SOC analyst, you need to recommend a step that directly targets the weaknesses in the hospital’s network infrastructure or system configurations exploited by the malware. Which of the following eradication steps would best address these root causes?",
    "images": [],
    "options": {
      "A": "Implementing blacklist techniques for file execution",
      "B": "Using antivirus tools for quarantine",
      "C": "Fixing devices",
      "D": "Updating malware database with vendor signatures"
    },
    "answer": "C",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 220,
    "originalNum": 27,
    "chapter": "CSA",
    "topic": "[CSA-C01] SOC Operations, Workflow & Architecture (Nhóm 1: incident)",
    "question": "John , a SOC analyst, while monitoring and analyzing Apache web server logs, identified an event log matching Regex /(\\.|(%|%25)2E)(\\.|(%|%25)2E)(\\/|(%|%25)2F|\\\\|(%|%25)5C)/i. What does this event log indicate?",
    "images": [],
    "options": {
      "A": "XSS Attack",
      "B": "SQL injection Attack",
      "C": "Directory Traversal Attack",
      "D": "Parameter Tampering Attack"
    },
    "answer": "C",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 221,
    "originalNum": 28,
    "chapter": "CSA",
    "topic": "[CSA-C01] SOC Operations, Workflow & Architecture (Nhóm 1: incident)",
    "question": "Which of the following attack can be eradicated by filtering improper XML syntax?",
    "images": [],
    "options": {
      "A": "CAPTCHA Attacks",
      "B": "SQL Injection Attacks",
      "C": "Insufficient Logging and Monitoring Attacks",
      "D": "Web Services Attacks"
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 222,
    "originalNum": 29,
    "chapter": "CSA",
    "topic": "[CSA-C01] SOC Operations, Workflow & Architecture (Nhóm 1: incident)",
    "question": "When attempting to contain an incident involving a malicious web application payload, a SOC analyst notices the string %3Cscript%3E in the logs. What type of encoding is the attacker using to bypass basic text filters?",
    "images": [],
    "options": {
      "A": "16-bit Unicode Encoding",
      "B": "Base64 Encoding",
      "C": "HTML/URL Encoding",
      "D": "ASCII Encoding"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 223,
    "originalNum": 30,
    "chapter": "CSA",
    "topic": "[CSA-C01] SOC Operations, Workflow & Architecture (Nhóm 1: incident)",
    "question": "You are working in the Cyber Security team of Global Solutions Inc., a multinational corporation, as an L2 SOC analyst. The corporation utilizes syslog for centralized logging across its geographically diverse network. Your team is tasked with ensuring that security logs are reliably sent out from various remote sites to the central logging server, even across potentially unreliable network connections and diverse network infrastructure. To guarantee consistent and dependable log delivery in their syslog infrastructure, which architectural layer of syslog should your team primarily focus on optimizing and hardening?",
    "images": [],
    "options": {
      "A": "Syslog Transport Layer",
      "B": "Syslog Application Layer",
      "C": "Syslog Content Layer",
      "D": "Syslog Management and Filtering"
    },
    "answer": "A",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 224,
    "originalNum": 31,
    "chapter": "CSA",
    "topic": "[CSA-C01] SOC Operations, Workflow & Architecture (Nhóm 1: incident)",
    "question": "A large financial organization has recently experienced an increase in sophisticated cyber threats, including zero-day attacks and advanced persistent threats (APTs). The security team is struggling with traditional detection methods, which rely heavily on signature-based detection and manual intervention, causing delays in identifying and mitigating threats. To enhance their security posture, the Chief Information Security Officer (CISO) is exploring AI-driven solutions that can automatically analyze vast datasets, detect anomalies, and adapt to evolving threats in real time. The goal is to implement a system that can identify suspicious activity without predefined signatures, allowing for faster response times and minimal human oversight. Which key AI technology should the organization focus on to achieve this?",
    "images": [],
    "options": {
      "A": "Static IP Blocking",
      "B": "Heuristic-based Signature Detection",
      "C": "Natural Language Processing (NLP)",
      "D": "Machine Learning (ML)"
    },
    "answer": "D",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 225,
    "originalNum": 32,
    "chapter": "CSA",
    "topic": "[CSA-C02] SOC Operations, Workflow & Architecture (Nhóm 2: threat)",
    "question": "John, a threat analyst at GreenTech Solutions, wants to gather information about specific threats against the organization. He started collecting information from various sources, such as humans, social media, chat room, and so on, and created a report that contains malicious activity. Which of the following types of threat intelligence did he use?",
    "images": [],
    "options": {
      "A": "Strategic Threat Intelligence",
      "B": "Technical Threat Intelligence",
      "C": "Tactical Threat Intelligence",
      "D": "Operational Threat Intelligence"
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 226,
    "originalNum": 33,
    "chapter": "CSA",
    "topic": "[CSA-C02] SOC Operations, Workflow & Architecture (Nhóm 2: threat)",
    "question": "A threat intelligence analyst receives raw logs, malware hashes, and PDF reports from various trusted sharing communities (ISACs). The analyst uses an automated platform to delete duplicate data, eliminate fake indicators, and determine connected data across these multiple sources before correlating them. Which specific process within the Threat Intelligence Platform (TIP) is being executed?",
    "images": [],
    "options": {
      "A": "Data Collection",
      "B": "Data Dissemination",
      "C": "Data Normalization and Correlation",
      "D": "Data Enrichment"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 227,
    "originalNum": 34,
    "chapter": "CSA",
    "topic": "[CSA-C02] SOC Operations, Workflow & Architecture (Nhóm 2: threat)",
    "question": "A security analyst working in a multinational corporation’s Threat Intelligence team is tasked with enhancing the organization’s ability to detect stealthy malware infections. During an investigation, the analyst observes an unusually high volume of DNS requests directed toward domains that follow patterns commonly associated with Domain Generation Algorithms (DGAs). Recognizing that these automated domain queries could indicate a malware strain attempting to establish communication with its Command & Control (C2) infrastructure, the analyst realizes that existing detection capabilities may not be sufficient. To effectively counter such threats, the security team needs to define intelligence requirements—including identifying critical data sources, refining detection criteria, and improving threat-monitoring strategies. Which stage of the Cyber Threat Intelligence (CTI) process does this scenario align with?",
    "images": [],
    "options": {
      "A": "Automated tool",
      "B": "Filtering CTI",
      "C": "Intelligence Buy-In",
      "D": "Requirement Analysis"
    },
    "answer": "D",
    "difficulty": "Khó",
    "explanation": ""
  },
  {
    "id": 228,
    "originalNum": 35,
    "chapter": "CSA",
    "topic": "[CSA-C02] SOC Operations, Workflow & Architecture (Nhóm 2: threat)",
    "question": "TechSolutions, a software development firm, discovered a potential data leak after an external security researcher reported finding sensitive customer data on a public code repository. Level 1 SOC analysts confirmed the presence of the data and escalated the issue. Level 2 analysts have been tracking the source of the leak, and have found that the data was uploaded from an internal network account. The incident response team has been alerted, and the CISO is demanding a comprehensive analysis of the incident, including the extent of the data breach and the timeline of events. The SOC manager is overwhelmed and has to decide whom to assign to the task of the in-depth investigation. To accurately determine the timeline, extent, and root cause of the data leak, which of the following SOC role is critical in gathering and analyzing the digital evidence?",
    "images": [],
    "options": {
      "A": "Subject Matter Expert",
      "B": "Forensic Analyst",
      "C": "SOC Manager",
      "D": "Threat Intelligence Analyst"
    },
    "answer": "B",
    "difficulty": "Khó",
    "explanation": ""
  },
  {
    "id": 229,
    "originalNum": 36,
    "chapter": "CSA",
    "topic": "[CSA-C02] SOC Operations, Workflow & Architecture (Nhóm 2: threat)",
    "question": "A security operation center team in a large financial institution is working on implementing a threat intelligence strategy to proactively defend against cyber threats. To ensure the success of this initiative, they need to systematically allocate resources to gather relevant intelligence. The CISO has emphasized that simply collecting data is not enough; the team must focus on assigning specific personnel, tools, and time to gather intelligence that aligns with the organization’s most pressing security concerns, such as fraud detection, phishing campaigns, and nation-state threats targeting financial transactions. As part of this structured approach, the team must determine who will be responsible for collecting intelligence, what sources will be monitored, and how frequently data should be gathered. This step ensures that the right resources are applied to the most relevant intelligence efforts. What is this process called?",
    "images": [],
    "options": {
      "A": "High-Level Requirements",
      "B": "Prioritization",
      "C": "Tasking",
      "D": "Resources"
    },
    "answer": "C",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 230,
    "originalNum": 37,
    "chapter": "CSA",
    "topic": "[CSA-C02] SOC Operations, Workflow & Architecture (Nhóm 2: threat)",
    "question": "During the Threat Intelligence Lifecycle, which phase focuses on interpreting raw data, structuring it, decrypting it, and converting it into a usable format that can be directly used by analysts?",
    "images": [],
    "options": {
      "A": "Planning and Direction",
      "B": "Collection",
      "C": "Processing and Exploitation",
      "D": "Analysis and Production"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 231,
    "originalNum": 38,
    "chapter": "CSA",
    "topic": "[CSA-C02] SOC Operations, Workflow & Architecture (Nhóm 2: threat)",
    "question": "CyberNet Inc. recently faced a targeted cyberattack. To prevent similar future incidents, a senior team member actively researches publicly available threat intelligence, develops new threat detection analytics, and uses advanced network forensics to proactively search for hidden threats within the network. Which role does this team member hold?",
    "images": [],
    "options": {
      "A": "Compliance Analyst",
      "B": "SOC Analyst—Level 1",
      "C": "Forensic Analyst",
      "D": "Threat Hunter / Subject Matter Expert"
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 232,
    "originalNum": 39,
    "chapter": "CSA",
    "topic": "[CSA-C02] SOC Operations, Workflow & Architecture (Nhóm 2: threat)",
    "question": "A large financial institution SOC has recently identified a sophisticated phishing campaign targeting its employees, resulting in unauthorized access to sensitive customer data. The SOC team is under pressure to enhance their detection and response capabilities to manage this evolving threat. The organization already uses a SIEM system for log aggregation and alerting, alongside an EDR solution for endpoint visibility. Additionally, they have access to XDR for broader threat detection and XSOAR for security orchestration and automation. As a SOC analyst, you’ve been asked to recommend an integration strategy to improve real-time threat correlation, streamline incident response workflows, and maximize the use of existing tools. Which of the following integrations would meet these goals?",
    "images": [],
    "options": {
      "A": "Integrate XDR with XSOAR",
      "B": "Integrate XDR with SIEM",
      "C": "Integrate EDR with XSOAR",
      "D": "Integrate EDR with SIEM"
    },
    "answer": "A",
    "difficulty": "Khó",
    "explanation": ""
  },
  {
    "id": 233,
    "originalNum": 40,
    "chapter": "CSA",
    "topic": "[CSA-C02] SOC Operations, Workflow & Architecture (Nhóm 2: threat)",
    "question": "Which of the following is a primary responsibility of a Level 2 (L2) SOC Analyst?",
    "images": [],
    "options": {
      "A": "Performing initial investigations of security events and answering SOC phone lines.",
      "B": "Finalizing strategies, policies, and procedures regarding all aspects of cybersecurity.",
      "C": "Investigating, validating, and prioritizing security alerts forwarded by Tier 1 analysts.",
      "D": "Proactively searching for signs of advanced threats using threat intelligence."
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 234,
    "originalNum": 41,
    "chapter": "CSA",
    "topic": "[CSA-C02] SOC Operations, Workflow & Architecture (Nhóm 2: threat)",
    "question": "You are working as a SOC analyst in a multinational company with multiple data centers and remote offices. Security logs are stored locally at each site, making it difficult to correlate incidents across different locations. Recently, an advanced persistent threat (APT) compromised multiple servers, but due to multiple sources of logs and inconsistent monitoring, the attack was detected only after significant data exfiltration had occurred. To improve visibility, streamline log analysis, and enable faster incident response, you need to implement a solution that aggregates logs from all sources into a unified system. Which solution will you implement for your organization?",
    "images": [],
    "options": {
      "A": "Centralized logging",
      "B": "Local logging",
      "C": "Distributed logging",
      "D": "Event tracing"
    },
    "answer": "A",
    "difficulty": "Khó",
    "explanation": ""
  },
  {
    "id": 235,
    "originalNum": 42,
    "chapter": "CSA",
    "topic": "[CSA-C02] SOC Operations, Workflow & Architecture (Nhóm 2: threat)",
    "question": "You are part of a team of SOC analysts in a multinational organization that processes large volumes of security logs from various sources, including firewalls, IDS, and authentication servers. Your team realizes they are facing difficulties detecting security incidents because logs from different systems are analyzed in isolation, making it harder to link related events. What approach should you implement for future forensic investigations to automatically match related log events based on predefined rules?",
    "images": [],
    "options": {
      "A": "Log correlation",
      "B": "Log transformation",
      "C": "Log normalization",
      "D": "Log collection"
    },
    "answer": "A",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 236,
    "originalNum": 43,
    "chapter": "CSA",
    "topic": "[CSA-C02] SOC Operations, Workflow & Architecture (Nhóm 2: threat)",
    "question": "In a typical Centralized Logging Infrastructure, which tier is responsible for providing consoles to review the log data, manage log servers, and produce reports?",
    "images": [],
    "options": {
      "A": "Log Generator",
      "B": "Log Collection",
      "C": "Log Analysis and Storage",
      "D": "Log Monitoring"
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 237,
    "originalNum": 44,
    "chapter": "CSA",
    "topic": "[CSA-C02] SOC Operations, Workflow & Architecture (Nhóm 2: threat)",
    "question": "The SOC team found a suspicious document file on a user’s workstation. Upon initial inspection, the document appears benign, but deeper analysis reveals an embedded PowerShell script. The team suspects the script is designed to download and execute a malicious payload. They need to understand the script’s functionality without triggering it. Which malware analysis technique would be recommended for the SOC team to understand the PowerShell script’s functionality without executing it?",
    "images": [],
    "options": {
      "A": "Dynamic analysis",
      "B": "Automated behavioral analysis",
      "C": "Network traffic analysis",
      "D": "Static analysis"
    },
    "answer": "D",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 238,
    "originalNum": 45,
    "chapter": "CSA",
    "topic": "[CSA-C02] SOC Operations, Workflow & Architecture (Nhóm 2: threat)",
    "question": "Which Key Performance Indicator (KPI) evaluates the extent to which external feeds and sources are utilized for proactive threat hunting within the SOC operations?",
    "images": [],
    "options": {
      "A": "Detection Coverage",
      "B": "Operations Audit",
      "C": "Threat Intelligence Integration",
      "D": "Time to Investigate"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 239,
    "originalNum": 46,
    "chapter": "CSA",
    "topic": "[CSA-C02] SOC Operations, Workflow & Architecture (Nhóm 2: threat)",
    "question": "An organization with a complex IT infrastructure is planning to implement a SIEM solution to improve its threat detection and response capabilities. Due to the scale and complexity of its systems, the organization opts for a phased deployment approach to ensure a smooth implementation and reduce potential risks. Which of the following should be the first phase in their SIEM deployment strategy?",
    "images": [],
    "options": {
      "A": "Implement User and Entity Behavior Analytics (UEBA)",
      "B": "Automate incident response processes",
      "C": "Set up the log management component before deploying the SIEM component",
      "D": "Configure security analytics to identify potential threats"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 240,
    "originalNum": 47,
    "chapter": "CSA",
    "topic": "[CSA-C02] SOC Operations, Workflow & Architecture (Nhóm 2: threat)",
    "question": "Properly applied cyber threat intelligence to the SOC team help them in discovering TTPs. What does these TTPs refer to?",
    "images": [],
    "options": {
      "A": "Tactics, Techniques, and Procedures",
      "B": "Tactics, Threats, and Procedures",
      "C": "Targets, Threats, and Process",
      "D": "Tactics, Targets, and Process"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 241,
    "originalNum": 48,
    "chapter": "CSA",
    "topic": "[CSA-C02] SOC Operations, Workflow & Architecture (Nhóm 2: threat)",
    "question": "The executive board of a retail company asks the Chief Information Security Officer (CISO) to present a long-term plan regarding future cybersecurity risks and how the security procedures will complement business goals. Meanwhile, day-to-day resource allocation and analyst supervision are left to another role. Who is responsible for managing these day-to-day activities?",
    "images": [],
    "options": {
      "A": "Threat Intelligence Analyst",
      "B": "Level 3 SOC Analyst",
      "C": "SOC Manager",
      "D": "Incident Response Coordinator"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 242,
    "originalNum": 49,
    "chapter": "CSA",
    "topic": "[CSA-C02] SOC Operations, Workflow & Architecture (Nhóm 2: threat)",
    "question": "David is working as a SOC analyst in an institution, responsible for monitoring the security of critical infrastructure. During routine system monitoring, he detects several unauthorized applications running on a high-privilege Windows Server that is only accessible by a restricted set of users. These applications were not part of any approved software deployment, and no users have admitted to installing them. He noticed that the installations occurred outside of business hours, and the affected server logs indicate potential system configuration changes around the same timeframe. He suspects that an attacker may have exploited misconfigurations or gained unauthorized access to install malicious software. Which log file should he examine to determine when and how these installations occurred?",
    "images": [],
    "options": {
      "A": "Security Event Log",
      "B": "Setup Event Log",
      "C": "Application Event Log",
      "D": "System Event Log"
    },
    "answer": "C",
    "difficulty": "Khó",
    "explanation": ""
  },
  {
    "id": 243,
    "originalNum": 50,
    "chapter": "CSA",
    "topic": "[CSA-C02] SOC Operations, Workflow & Architecture (Nhóm 2: threat)",
    "question": "A major financial institution has strict policies preventing unauthorized data transfers. As a SOC analyst, you are conducting routine log analysis when you detect an anomaly—an employee’s workstation is initiating large file transfers outside of business hours. The files in question contain highly sensitive customer financial records. Upon further investigation, you discover that the employee has been remotely accessing the system from an unfamiliar IP address. Security logs also flag an unauthorized USB device connected to the workstation, violating corporate policy. Given the nature of the data involved and the possibility of data exfiltration, you need to act swiftly. What will be your first step in responding to this incident?",
    "images": [],
    "options": {
      "A": "Disable corporate VPN entirely",
      "B": "Conduct a full forensic analysis first",
      "C": "Isolate employee’s workstation and revoke remote access",
      "D": "Inform employee’s department and wait for evidence"
    },
    "answer": "C",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 244,
    "originalNum": 51,
    "chapter": "CSA",
    "topic": "[CSA-C02] SOC Operations, Workflow & Architecture (Nhóm 2: threat)",
    "question": "According to the evolutionary stages of malware analysis, which stage involves safely executing the malware in a controlled environment to uncover hidden functionality and assess potential impact?",
    "images": [],
    "options": {
      "A": "Static Properties Analysis",
      "B": "Interactive Behavior Analysis",
      "C": "Fully Automated Analysis",
      "D": "Manual Code Reversing"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 245,
    "originalNum": 52,
    "chapter": "CSA",
    "topic": "[CSA-C03] SIEM Deployment, Log Collection & Parsing",
    "question": "The threat intelligence, which will help you, understand adversary intent and make informed decision to ensure appropriate security in alignment with risk. What kind of threat intelligence described above?",
    "images": [],
    "options": {
      "A": "Tactical Threat Intelligence",
      "B": "Strategic Threat Intelligence",
      "C": "Functional Threat Intelligence",
      "D": "Operational Threat Intelligence"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 246,
    "originalNum": 53,
    "chapter": "CSA",
    "topic": "[CSA-C03] SIEM Deployment, Log Collection & Parsing",
    "question": "Which of the following threat intelligence helps cyber security professionals such as security operations managers, network operations center and incident responders to understand how the adversaries are expected to perform the attack on the organization, and the technical capabilities and goals of the attackers along with the attack vectors?",
    "images": [],
    "options": {
      "A": "Analytical Threat Intelligence",
      "B": "Operational Threat Intelligence",
      "C": "Strategic Threat Intelligence",
      "D": "Tactical Threat Intelligence"
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 247,
    "originalNum": 54,
    "chapter": "CSA",
    "topic": "[CSA-C03] SIEM Deployment, Log Collection & Parsing",
    "question": "An organization is implementing and deploying the SIEM with following capabilities. What kind of SIEM deployment architecture the organization is planning to implement?",
    "images": [],
    "options": {
      "A": "Cloud, MSSP Managed",
      "B": "Self-hosted, Jointly Managed",
      "C": "Self-hosted, Self-Managed",
      "D": "Self-hosted, MSSP Managed"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 248,
    "originalNum": 55,
    "chapter": "CSA",
    "topic": "[CSA-C03] SIEM Deployment, Log Collection & Parsing",
    "question": "Robin, a SOC engineer in a multinational company, is planning to implement a SIEM. He realized that his organization is capable of performing only Correlation, Analytics, Reporting, Retention, Alerting, and Visualization required for the SIEM implementation and has to take collection and aggregation services from a Managed Security Services Provider (MSSP). What kind of SIEM is Robin planning to implement?",
    "images": [],
    "options": {
      "A": "Self-hosted, Self-Managed",
      "B": "Self-hosted, MSSP Managed",
      "C": "Hybrid Model, Jointly Managed",
      "D": "Cloud, Self-Managed"
    },
    "answer": "C",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 249,
    "originalNum": 56,
    "chapter": "CSA",
    "topic": "[CSA-C03] SIEM Deployment, Log Collection & Parsing",
    "question": "Shawn is a security manager working at Lee Inc Solution. His organization wants to develop threat intelligent strategy plan. As a part of threat intelligent strategy plan, he suggested various components, such as threat intelligence requirement analysis, intelligence and collection planning, asset identification, threat reports, and intelligence buy-in. Which one of the following components he should include in the above threat intelligent strategy plan to make it effective?",
    "images": [],
    "options": {
      "A": "Threat pivoting",
      "B": "Threat trending",
      "C": "Threat buy-in",
      "D": "Threat boosting"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 250,
    "originalNum": 57,
    "chapter": "CSA",
    "topic": "[CSA-C03] SIEM Deployment, Log Collection & Parsing",
    "question": "A health corporation is implementing a SIEM solution to improve its ability to detect and respond to security incidents and comply with the HIPAA regulatory requirements for protecting sensitive patient data. They need to ensure that the implemented SIEM solution can efficiently collect, analyze, and correlate security events from various sources, including network devices, servers, and security applications, and generate timely alerts for potential HIPAA violations. Which of the following capabilities is needed for a corporation's SIEM solution to meet these needs?",
    "images": [],
    "options": {
      "A": "Centralized SIEM Implementation",
      "B": "Log management and security analytics",
      "C": "Log collection through agents",
      "D": "Threat hunting and intelligence"
    },
    "answer": "B",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 251,
    "originalNum": 58,
    "chapter": "CSA",
    "topic": "[CSA-C03] SIEM Deployment, Log Collection & Parsing",
    "question": "A rapidly growing e-commerce company wants to implement a SIEM solution to improve its security posture and comply with PCI DSS requirements. They need a solution that offers both the necessary technological features and the expertise to manage the system effectively. They also need to ensure continuous compliance support and data security assistance. Which of the following SIEM solutions is appropriate for this company?",
    "images": [],
    "options": {
      "A": "Security analytics",
      "B": "Cloud-based SIEM",
      "C": "In-house SIEM",
      "D": "Managed SIEM"
    },
    "answer": "D",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 252,
    "originalNum": 59,
    "chapter": "CSA",
    "topic": "[CSA-C03] SIEM Deployment, Log Collection & Parsing",
    "question": "A large financial institution receives thousands of security logs daily from firewalls, IDS systems, and user authentication platforms. The SOC team uses an AI-driven SIEM system with NLP capabilities to streamline threat detection. This approach enables faster response times, reduces manual rule creation, and helps detect advanced threats that traditional systems might overlook. Which of the following BEST illustrates the advantage of NLP in SIEM?",
    "images": [],
    "options": {
      "A": "Eliminates the need for data normalization and correlation in SIEM systems",
      "B": "Allows security analysts to write SIEM rules using complex programming languages",
      "C": "Simplifies infrastructure management by reducing hardware dependencies",
      "D": "Enables analysis of text-based data from logs and communications to detect threats"
    },
    "answer": "D",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 253,
    "originalNum": 60,
    "chapter": "CSA",
    "topic": "[CSA-C03] SIEM Deployment, Log Collection & Parsing",
    "question": "Which standard log format is an open log management standard specifically designed to provide a common event format for different SIEM systems?",
    "images": [],
    "options": {
      "A": "JavaScript Object Notation (JSON)",
      "B": "Extended Log Format (ELF)",
      "C": "W3C Extended Log File Format",
      "D": "Common Event Format (CEF)"
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 254,
    "originalNum": 61,
    "chapter": "CSA",
    "topic": "[CSA-C04] Use Cases, Correlation Rules & Alert Triage",
    "question": "The Syslog message severity levels are labelled from level 0 to level 7. What does level 0 indicate?",
    "images": [],
    "options": {
      "A": "Alert",
      "B": "Notification",
      "C": "Emergency",
      "D": "Debugging"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 255,
    "originalNum": 62,
    "chapter": "CSA",
    "topic": "[CSA-C04] Use Cases, Correlation Rules & Alert Triage",
    "question": "A security team is designing SIEM use-case logic to detect privilege escalation attempts on Windows servers. They have already identified and validated the necessary event sources, e.g., Active Directory logs and Windows Security logs. What should be their next step in the use-case logic development process?",
    "images": [],
    "options": {
      "A": "Collect historical security logs to confirm the use case is necessary",
      "B": "Define response actions for detected incidents before writing the rules",
      "C": "Implement and test the use case immediately in the production SIEM environment",
      "D": "Define correlation rules and conditions that detect specific privilege escalation patterns"
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 256,
    "originalNum": 63,
    "chapter": "CSA",
    "topic": "[CSA-C04] Use Cases, Correlation Rules & Alert Triage",
    "question": "A financial institution’s SIEM is generating a high number of false positives, causing alert fatigue among SOC analysts. To reduce this burden and improve threat detection accuracy, the organization integrates AI capabilities into the SIEM. After implementation, the SOC team observes a significant decrease in redundant alerts, along with faster detection of genuine threats. Which AI capability contributed to this improvement?",
    "images": [],
    "options": {
      "A": "Dynamic rule optimization",
      "B": "Automated rule generation",
      "C": "Data integration enhancement",
      "D": "Rule validation and testing"
    },
    "answer": "A",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 257,
    "originalNum": 64,
    "chapter": "CSA",
    "topic": "[CSA-C04] Use Cases, Correlation Rules & Alert Triage",
    "question": "Which of the following formula represents the risk levels?",
    "images": [],
    "options": {
      "A": "Level of risk = Consequence × Severity",
      "B": "Level of risk = Consequence × Impact",
      "C": "Level of risk = Consequence × Likelihood",
      "D": "Level of risk = Consequence × Asset Value"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 258,
    "originalNum": 65,
    "chapter": "CSA",
    "topic": "[CSA-C04] Use Cases, Correlation Rules & Alert Triage",
    "question": "Which of the following stage executed after identifying the required event sources?",
    "images": [],
    "options": {
      "A": "Identifying the monitoring Requirements",
      "B": "Defining Rule for the Use Case",
      "C": "Implementing and Testing the Use Case",
      "D": "Validating the event source against monitoring requirement"
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 259,
    "originalNum": 66,
    "chapter": "CSA",
    "topic": "[CSA-C04] Use Cases, Correlation Rules & Alert Triage",
    "question": "A security team is tasked with configuring a newly deployed SIEM system. With limited resources, they must prioritize specific monitoring scenarios that provide the greatest security benefit. The team understands that an effective SIEM relies on well-defined use cases tailored to the organization’s environment. Given the evolving threat landscape, they must carefully choose which use cases to implement first to maximize value and threat detection capabilities. Which factor should guide their selection of use cases?",
    "images": [],
    "options": {
      "A": "Prioritize use cases that address zero-day attacks",
      "B": "Focus on use cases required to meet industry compliance standards",
      "C": "Implement as many use cases as the SIEM supports to cover all threats",
      "D": "Select use cases based on the availability and quality of data from existing data sources"
    },
    "answer": "D",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 260,
    "originalNum": 67,
    "chapter": "CSA",
    "topic": "[CSA-C04] Use Cases, Correlation Rules & Alert Triage",
    "question": "An attacker attempts to gain unauthorized access to a secure network by repeatedly guessing login credentials. The SIEM is configured to generate an alert after detecting 10 consecutive failed login attempts within a short timeframe. However, the attacker successfully logs in on the 9th attempt, just before the threshold is reached, bypassing the alert mechanism. Security teams only become aware of the incident after detecting suspicious activity post-login, highlighting a gap in the SIEM’s detection rules. What type of alert classification does this represent?",
    "images": [],
    "options": {
      "A": "False Negative",
      "B": "True Positive",
      "C": "False Positive",
      "D": "True Negative"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 261,
    "originalNum": 68,
    "chapter": "CSA",
    "topic": "[CSA-C04] Use Cases, Correlation Rules & Alert Triage",
    "question": "Which of the following event detection techniques uses User and Entity Behavior Analytics (UEBA)?",
    "images": [],
    "options": {
      "A": "Rule-based detection",
      "B": "Heuristic-based detection",
      "C": "Anomaly-based detection",
      "D": "Signature-based detection"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 262,
    "originalNum": 69,
    "chapter": "CSA",
    "topic": "[CSA-C04] Use Cases, Correlation Rules & Alert Triage",
    "question": "A new SIEM correlation rule designed to detect \"Suspicious Login Activity\" is generating hundreds of alerts daily for remote employees logging in via VPN. The analysts verify these are legitimate employees following normal work routines. To eliminate these false positives and fine-tune the system, what is the best practice the SOC manager should implement?",
    "images": [],
    "options": {
      "A": "Disable the VPN logging entirely to reduce SIEM licensing costs.",
      "B": "Ignore all remote login alerts permanently.",
      "C": "Reinstall the SIEM software to clear the cached alerts.",
      "D": "Establish a network usage baseline and tune the rule thresholds to reflect normal, acceptable user behavior based on the organization's policies."
    },
    "answer": "D",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 263,
    "originalNum": 70,
    "chapter": "CSA",
    "topic": "[CSA-C04] Use Cases, Correlation Rules & Alert Triage",
    "question": "A multinational corporation's SOC currently relies heavily on manual email notifications and phone calls when correlation rules trigger alerts. The SOC manager decides it is time to automate these responses to reduce analyst fatigue. According to the SOC Maturity Models, which level is the SOC attempting to transition into?",
    "images": [],
    "options": {
      "A": "Maturity Level 1",
      "B": "Maturity Level 2",
      "C": "Maturity Level 3",
      "D": "Maturity Level 4"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 264,
    "originalNum": 71,
    "chapter": "CSA",
    "topic": "[CSA-C04] Use Cases, Correlation Rules & Alert Triage",
    "question": "A security system at a healthcare provider triggers an alert indicating abnormal network behavior. The system automatically associates this data stream with endpoint logs and active directory logs using a set of predefined rules to reduce false positives. Which specific SOC function is executing this task?",
    "images": [],
    "options": {
      "A": "Threat Identification",
      "B": "Event Correlation",
      "C": "Incident Management",
      "D": "Log Archival"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 265,
    "originalNum": 72,
    "chapter": "CSA",
    "topic": "[CSA-C04] Use Cases, Correlation Rules & Alert Triage",
    "question": "Identify the event severity level in Windows logs for the events that are not necessarily significant, but may indicate a possible future problem.",
    "images": [],
    "options": {
      "A": "Failure Audit",
      "B": "Warning",
      "C": "Error",
      "D": "Information"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 266,
    "originalNum": 73,
    "chapter": "CSA",
    "topic": "[CSA-C04] Use Cases, Correlation Rules & Alert Triage",
    "question": "If the SIEM generates the following four alerts at the same time: I. Firewall blocking traffic from getting into the network alerts II. SQL injection attempt alerts III. Data deletion attempt alerts IV. Brute-force attempt alerts Which alert should be given least priority as per effective alert triaging?",
    "images": [],
    "options": {
      "A": "III. Data deletion attempt alerts",
      "B": "IV. Brute-force attempt alerts",
      "C": "II. SQL injection attempt alerts",
      "D": "I. Firewall blocking traffic from getting into the network alerts"
    },
    "answer": "D",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 267,
    "originalNum": 74,
    "chapter": "CSA",
    "topic": "[CSA-C04] Use Cases, Correlation Rules & Alert Triage",
    "question": "In Linux logging severity levels, what does the \"Emergency\" level (Severity Value 0) indicate?",
    "images": [],
    "options": {
      "A": "Normal but significant conditions",
      "B": "Error conditions",
      "C": "Critical hardware errors",
      "D": "Conditions where the system becomes completely unusable (e.g., imminent system crash)"
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 268,
    "originalNum": 75,
    "chapter": "CSA",
    "topic": "[CSA-C05] Windows, Linux & Network Log Analysis",
    "question": "Which of the following data source can be used to detect the traffic associated with Bad Bot User- Agents?",
    "images": [],
    "options": {
      "A": "Windows Event Log",
      "B": "Web Server Logs",
      "C": "Router Logs",
      "D": "Switch Logs"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 269,
    "originalNum": 76,
    "chapter": "CSA",
    "topic": "[CSA-C05] Windows, Linux & Network Log Analysis",
    "question": "Jane, a security analyst, while analyzing IDS logs, detected an event matching Regex /((\\%3C)|<) ((\\%69) |i| (\\% 49)) ((\\%6D) |m|(\\%4D)) ((\\%67) |g| (\\%47)) [^\\n] +((\\%3E) |>)/|. What does this event log indicate?",
    "images": [],
    "options": {
      "A": "Directory Traversal Attack",
      "B": "Parameter Tampering Attack",
      "C": "XSS Attack",
      "D": "SQL Injection Attack"
    },
    "answer": "C",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 270,
    "originalNum": 77,
    "chapter": "CSA",
    "topic": "[CSA-C05] Windows, Linux & Network Log Analysis",
    "question": "According to Windows Event Types, which type of event is recorded when a user makes an unsuccessful attempt to access a network drive that is restricted by an audit policy?",
    "images": [],
    "options": {
      "A": "Warning",
      "B": "Error",
      "C": "Success Audit",
      "D": "Failure Audit"
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 271,
    "originalNum": 78,
    "chapter": "CSA",
    "topic": "[CSA-C05] Windows, Linux & Network Log Analysis",
    "question": "An investigator is reviewing Apache access logs and notices the following entry: GET /admin/config.php - Status: 403 - User_IP: 10.10.10.56 - Request: /../admin/config.php. What type of application security incident does this ../ pattern indicate?",
    "images": [],
    "options": {
      "A": "Cross-Site Scripting (XSS)",
      "B": "Directory Traversal",
      "C": "SQL Injection (SQLi)",
      "D": "Cross-Site Request Forgery (CSRF)"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 272,
    "originalNum": 79,
    "chapter": "CSA",
    "topic": "[CSA-C05] Windows, Linux & Network Log Analysis",
    "question": "To detect fileless malware or malicious scripts executed by an attacker, a SOC analyst queries the Windows Event Logs (EventCode=4104). The analyst searches for strings like *Invoke-Mimikatz* or *DownloadString*. What legitimate Windows tool is the attacker attempting to misuse in this scenario?",
    "images": [],
    "options": {
      "A": "Command Prompt (cmd.exe)",
      "B": "Windows Registry Editor (regedit.exe)",
      "C": "PowerShell (powershell.exe)",
      "D": "Task Scheduler (schtasks.exe)"
    },
    "answer": "C",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 273,
    "originalNum": 80,
    "chapter": "CSA",
    "topic": "[CSA-C05] Windows, Linux & Network Log Analysis",
    "question": "Which of the following Windows features is used to enable Security Auditing in Windows?",
    "images": [],
    "options": {
      "A": "Bitlocker",
      "B": "Windows Firewall",
      "C": "Local Group Policy Editor",
      "D": "Windows Defender"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 274,
    "originalNum": 81,
    "chapter": "CSA",
    "topic": "[CSA-C05] Windows, Linux & Network Log Analysis",
    "question": "During an active security incident, an attacker launches an automated script attempting to guess user passwords on a web portal. The SIEM detects thousands of HTTP 401 and 403 status codes originating from a single IP. What do these specific HTTP return codes signify to the responding analyst?",
    "images": [],
    "options": {
      "A": "The server successfully processed the requests but returned empty pages.",
      "B": "The requested directories do not exist on the server (Not Found).",
      "C": "The web server crashed due to an internal software bug.",
      "D": "The requests represent failed user authentication and authorization attempts."
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 275,
    "originalNum": 82,
    "chapter": "CSA",
    "topic": "[CSA-C05] Windows, Linux & Network Log Analysis",
    "question": "Bob is a SOC analyst in a multinational corporation that relies on a centralized file-sharing system for storing confidential project documents. One morning, he notices that a few critical financial records stored on the shared server appear to have been altered without authorization. Upon further analysis, he discovers that the version history confirms unexpected changes made outside of business hours. Now he must investigate by inspecting the logs. Which log should he check to determine who accessed the files and when the modifications occurred?",
    "images": [],
    "options": {
      "A": "Security logs",
      "B": "Firewall logs",
      "C": "Authentication logs",
      "D": "Network logs"
    },
    "answer": "A",
    "difficulty": "Khó",
    "explanation": ""
  },
  {
    "id": 276,
    "originalNum": 83,
    "chapter": "CSA",
    "topic": "[CSA-C05] Windows, Linux & Network Log Analysis",
    "question": "What does HTTPS Status code 403 represent?",
    "images": [],
    "options": {
      "A": "Unauthorized Error",
      "B": "Not Found Error",
      "C": "Internal Server Error",
      "D": "Forbidden Error"
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 277,
    "originalNum": 84,
    "chapter": "CSA",
    "topic": "[CSA-C05] Windows, Linux & Network Log Analysis",
    "question": "Which Web Server log file format is a customizable ASCII format that allows administrators to select different properties (such as time, client IP, method) and natively records the time in the Coordinated Universal Time (UTC) zone?",
    "images": [],
    "options": {
      "A": "NCSA Common Log File Format",
      "B": "IIS Log File Format",
      "C": "Apache Combined Log Format",
      "D": "W3C Extended Log File Format"
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 278,
    "originalNum": 85,
    "chapter": "CSA",
    "topic": "[CSA-C05] Windows, Linux & Network Log Analysis",
    "question": "A security engineer is trying to detect a newly identified Web Shell on a compromised Apache server. Using the NeoPI tool, the engineer scans the web directories and identifies a specific PHP file that exhibits a very high entropy score and contains unusually long strings of characters. What does this high entropy most likely indicate to the threat hunter?",
    "images": [],
    "options": {
      "A": "The file is a standard, uncompiled PHP template.",
      "B": "The file contains heavily commented developer notes.",
      "C": "The file may be encoded or encrypted, suggesting obfuscation techniques used by malware.",
      "D": "The file is a legitimate database backup file in CSV format."
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 279,
    "originalNum": 86,
    "chapter": "CSA",
    "topic": "[CSA-C06] Threat Intelligence, Kill Chain & Incident Response",
    "question": "Identify the attack in which the attacker exploits a target system through publicly known but still unpatched vulnerabilities.",
    "images": [],
    "options": {
      "A": "Slow DoS Attack",
      "B": "DHCP Starvation",
      "C": "Zero-Day Attack",
      "D": "DNS Poisoning Attack"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 280,
    "originalNum": 87,
    "chapter": "CSA",
    "topic": "[CSA-C06] Threat Intelligence, Kill Chain & Incident Response",
    "question": "An SOC team is utilizing the Cyber Kill Chain to perform threat hunting. The hunters discover that adversaries are using tunneling techniques to disguise stolen database records as normal DNS traffic and are sending it to an external server. Which stage of the Kill Chain is the threat hunter currently disrupting?",
    "images": [],
    "options": {
      "A": "Weaponization",
      "B": "Exploitation",
      "C": "Command & Control (C2)",
      "D": "Actions on Objectives (Exfiltration)"
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 281,
    "originalNum": 88,
    "chapter": "CSA",
    "topic": "[CSA-C06] Threat Intelligence, Kill Chain & Incident Response",
    "question": "You are a SOC analyst on duty during a high-severity incident involving a DDoS attack targeting your organization’s e-commerce platform. The attack is disrupting online transactions, and the incident response team has tasked you with analyzing live network traffic using the SOC’s SIEM tools and packet capture systems. After identifying unusual traffic patterns and dissecting communication protocols, you trace the activity back to several command-and-control (C2) servers directing a botnet. Your goal is to recommend an eradication strategy that will sever the attackers’ control over the infected devices and halt the attack. Based on this scenario, which of the following strategies will your team implement?",
    "images": [],
    "options": {
      "A": "Neutralizing Handlers",
      "B": "Disabling Botnets",
      "C": "Blocking Potential Attacks",
      "D": "Rate Limiting"
    },
    "answer": "A",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 282,
    "originalNum": 89,
    "chapter": "CSA",
    "topic": "[CSA-C06] Threat Intelligence, Kill Chain & Incident Response",
    "question": "A software development company uses a popular open-source library for its application. An attacker manages to compromise the open-source repository and injects a backdoor into the library. When the company updates their software, they unknowingly distribute the backdoor to all their clients. Which type of attack did the company fall victim to?",
    "images": [],
    "options": {
      "A": "Man-in-the-Middle Attack",
      "B": "Brute-Force Attack",
      "C": "Supply Chain Attack,",
      "D": "DHCP Starvation Attack"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 283,
    "originalNum": 90,
    "chapter": "CSA",
    "topic": "[CSA-C06] Threat Intelligence, Kill Chain & Incident Response",
    "question": "One week after a ransomware attack disrupted operations, Sarah, a SOC analyst, leads a review meeting with the IT team, security engineers, and business unit representatives. The group reviews the incident timeline, calculates a business impact of $157,000 due to downtime and data loss, and identifies seven critical improvements to enhance detection and response processes. Which of the following Incident Response phases is this?",
    "images": [],
    "options": {
      "A": "Post-Incident Activities",
      "B": "Eradication",
      "C": "Recovery",
      "D": "Containment"
    },
    "answer": "A",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 284,
    "originalNum": 91,
    "chapter": "CSA",
    "topic": "[CSA-C06] Threat Intelligence, Kill Chain & Incident Response",
    "question": "A threat hunter analyzing an infected endpoint finds that malicious processes keep reappearing even after termination, making traditional remediation ineffective. The user of the endpoint reports occasional system slowdowns, abnormal pop-ups, and unauthorized application launches. Upon deeper inspection, the threat hunter discovers that the system has multiple scheduled tasks executing unknown scripts at specific intervals, along with suspicious registry modifications that enable automatic script execution upon startup. Further investigation reveals that the endpoint has made occasional outbound connections to an unclassified external server, though the traffic is encrypted and intermittent. Additionally, the organization recently experienced multiple failed login attempts on privileged accounts originating from the same subnet, raising concerns about potential credential theft or lateral movement. With the possibility of persistence mechanisms, lateral movement, or external C2 activity, which signs should the threat hunter look out for to confirm and mitigate the threat?",
    "images": [],
    "options": {
      "A": "Indicators of Attack (IoAs)",
      "B": "Host-Based Artifacts",
      "C": "Network-Based Artifacts",
      "D": "Threat Intelligence & Adversary"
    },
    "answer": "A",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 285,
    "originalNum": 92,
    "chapter": "CSA",
    "topic": "[CSA-C06] Threat Intelligence, Kill Chain & Incident Response",
    "question": "Sarah Chen works as a Security Analyst at Midwest Financial, a regional bank headquartered in Chicago. At 2 AM, her SOC team detects unusual data exfiltration patterns and evidence of lateral movement across multiple servers containing sensitive customer data. The activity appears sophisticated and may require forensic analysis and system restoration. Which team should take primary responsibility for managing this complex security incident?",
    "images": [],
    "options": {
      "A": "Security Engineering Team",
      "B": "SOC (Security Operations Center) Team",
      "C": "Threat Intelligence Team",
      "D": "IRT (Incident Response Team)"
    },
    "answer": "D",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 286,
    "originalNum": 93,
    "chapter": "CSA",
    "topic": "[CSA-C06] Threat Intelligence, Kill Chain & Incident Response",
    "question": "Which threat intelligence framework is defined as a globally accessible knowledge base of adversary tactics and techniques based on real-world observations?",
    "images": [],
    "options": {
      "A": "Diamond Model of Intrusion Analysis",
      "B": "Sqrrl Threat Hunting Reference Model",
      "C": "MITRE ATT&CK Framework",
      "D": "Unified Kill Chain"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 287,
    "originalNum": 94,
    "chapter": "CSA",
    "topic": "[CSA-C06] Threat Intelligence, Kill Chain & Incident Response",
    "question": "The incident response team is investigating a potential lateral movement incident. They notice a significant increase in NetBIOS traffic and multiple failed authentication attempts. The SIEM logs show Event Code 7036 with the message \"The TCP/IP NetBIOS Helper service entered the running state.\" Why is this behavior considered highly suspicious?",
    "images": [],
    "options": {
      "A": "It indicates the server is experiencing a Distributed Denial of Service (DDoS) attack.",
      "B": "It shows a legitimate IT administrator is installing a new software package.",
      "C": "NetBIOS is a legacy network protocol often exploited by attackers to move through a network after gaining initial access.",
      "D": "It proves that an insider has copied data to a USB drive."
    },
    "answer": "C",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 288,
    "originalNum": 95,
    "chapter": "CSA",
    "topic": "[CSA-C06] Threat Intelligence, Kill Chain & Incident Response",
    "question": "At GlobalTech, a multinational corporation, the SOC team detects a suspicious ransomware outbreak affecting multiple endpoints. After successfully isolating the infected systems from the network, the Digital Forensics team, led by Ray Martinez, begins their investigation. They deploy a forensics workstation to acquire RAM dumps, extract Windows Event Logs, and collect network PCAP files from the compromised hosts. Which phase of the Incident Response lifecycle is currently underway?",
    "images": [],
    "options": {
      "A": "Containment",
      "B": "Eradication",
      "C": "Recovery",
      "D": "Evidence Gathering and Forensic Analysis"
    },
    "answer": "D",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 289,
    "originalNum": 96,
    "chapter": "CSA",
    "topic": "[CSA-C06] Threat Intelligence, Kill Chain & Incident Response",
    "question": "Identify the password cracking attempt involving a precomputed dictionary of plaintext passwords and their corresponding hash values to crack the password.",
    "images": [],
    "options": {
      "A": "Dictionary Attack",
      "B": "Rainbow Table Attack",
      "C": "Brute force Attack",
      "D": "Syllable Attack"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 290,
    "originalNum": 97,
    "chapter": "CSA",
    "topic": "[CSA-C06] Threat Intelligence, Kill Chain & Incident Response",
    "question": "Which of the following attack can be eradicated by using a safe API to avoid the use of the interpreter entirely?",
    "images": [],
    "options": {
      "A": "Command Injection Attacks",
      "B": "SQL Injection Attacks",
      "C": "File Injection Attacks",
      "D": "LDAP Injection Attacks"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 291,
    "originalNum": 98,
    "chapter": "CSA",
    "topic": "[CSA-C06] Threat Intelligence, Kill Chain & Incident Response",
    "question": "A mid-sized healthcare organization is facing frequent phishing and ransomware attacks. They lack an internal SOC and want proactive threat detection and response capabilities. Compliance with HIPAA regulations is essential. The organization seeks a solution that includes both monitoring and rapid response to incidents. Which service best meets their needs?",
    "images": [],
    "options": {
      "A": "MSSP with 24/7 log monitoring and incident escalation",
      "B": "Cloud-based SIEM with MSSP-managed services",
      "C": "MDR with proactive threat hunting and incident containment",
      "D": "Self-hosted SIEM with in-house SOC analysts"
    },
    "answer": "C",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 292,
    "originalNum": 99,
    "chapter": "CSA",
    "topic": "[CSA-C06] Threat Intelligence, Kill Chain & Incident Response",
    "question": "You are a Threat Hunter in an IT company's security team that is working to enhance its threat hunting capabilities. You observed that relying solely on traditional security alerts often results in missed detections of sophisticated threats. To strengthen your approach, you decide to incorporate multiple data sources, including external threat intelligence feeds, internal security logs, network traffic data, and endpoint telemetry. To efficiently process this vast amount of data, you are implementing a new tool that can aggregate, normalize, and correlate threat intelligence with internal telemetry. You aim to gain a more holistic understanding of emerging threats and enhance detection accuracy. What is the key capability of threat detection being leveraged in this scenario?",
    "images": [],
    "options": {
      "A": "Data Integration",
      "B": "Intelligence Buy-In",
      "C": "Threat Reports",
      "D": "Threat Trending"
    },
    "answer": "A",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 293,
    "originalNum": 100,
    "chapter": "CSA",
    "topic": "[CSA-C06] Threat Intelligence, Kill Chain & Incident Response",
    "question": "A security operations center (SOC) team is investigating a phishing attack that targeted multiple employees. During the Containment Phase, they need to determine how users interacted with the malicious email, whether they opened it, clicked on links, downloaded attachments, or entered credentials. This information is critical to assessing the impact and preventing further compromise. Which specific activity helps the SOC team understand user interactions with the phishing email?",
    "images": [],
    "options": {
      "A": "Blocking C2 and email traffic",
      "B": "Malware infection check",
      "C": "Monitoring and containment validation",
      "D": "User action verification"
    },
    "answer": "D",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 294,
    "originalNum": 101,
    "chapter": "CSA",
    "topic": "[CSA-C06] Threat Intelligence, Kill Chain & Incident Response",
    "question": "TechInnovate, a software development company, has received an alert from a reputable security research group provider about a newly discovered zero-day vulnerability in a widely used web application framework. The vulnerability is being actively exploited in the wild, and there is an increased risk of targeted attacks against organizations using the affected framework. Since no official patch is available, the SOC team needs to stay ahead of emerging threats by monitoring adversary tactics, identifying indicators of compromise (IoCs), and proactively adjusting security controls. The CISO wants to implement immediate defensive measures to detect, track, and mitigate the impact of the zero-day threat. Which SOC technology would be crucial in providing real-time visibility into evolving threat intelligence and enabling proactive mitigation?",
    "images": [],
    "options": {
      "A": "Endpoint Detection and Response (EDR) Tools",
      "B": "Vulnerability Management Tools",
      "C": "Security Information and Event Management (SIEM) Solutions",
      "D": "Threat Intelligence Management Tools"
    },
    "answer": "D",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 295,
    "originalNum": 102,
    "chapter": "CSA",
    "topic": "[CSA-C06] Threat Intelligence, Kill Chain & Incident Response",
    "question": "A SOC analyst at a financial firm observes an unusually high frequency of DNS requests originating from an internal server to a newly registered, suspicious domain. The traffic patterns match known command-and-control (C2) communication profiles. Which category of IoC is the analyst actively investigating?",
    "images": [],
    "options": {
      "A": "Host Attack IoC",
      "B": "Application Attack IoC",
      "C": "Network Attack IoC",
      "D": "Insider Attack IoC"
    },
    "answer": "C",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 296,
    "originalNum": 103,
    "chapter": "CSA",
    "topic": "[CSA-C06] Threat Intelligence, Kill Chain & Incident Response",
    "question": "Which containment strategy is recommended when an organization is facing a DoS attack, has abundant available bandwidth, and is certain that the attack cannot consume all resources to cause service disruption?",
    "images": [],
    "options": {
      "A": "Divert the Traffic",
      "B": "Absorb the Attack",
      "C": "Degrade the Services",
      "D": "Shutdown the Services"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 297,
    "originalNum": 104,
    "chapter": "CSA",
    "topic": "[CSA-C06] Threat Intelligence, Kill Chain & Incident Response",
    "question": "During the \"Eradication\" phase of incident response, what is a crucial activity that must be performed to stop further exploitation before initiating the recovery process?",
    "images": [],
    "options": {
      "A": "Disclosing the incident to the media.",
      "B": "Backing up the active malware for long-term storage.",
      "C": "Patching all identified vulnerabilities and configuring network security devices to block attack paths.",
      "D": "Shutting down the entire corporate network permanently."
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 298,
    "originalNum": 105,
    "chapter": "CSA",
    "topic": "[CSA-C06] Threat Intelligence, Kill Chain & Incident Response",
    "question": "During the Incident Response lifecycle, which step immediately follows \"Incident Triage\" and involves communicating the issue to management to gain necessary approvals and permissions?",
    "images": [],
    "options": {
      "A": "Eradication",
      "B": "Recovery",
      "C": "Evidence Gathering",
      "D": "Notification"
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 299,
    "originalNum": 106,
    "chapter": "CSA",
    "topic": "[CSA-C06] Threat Intelligence, Kill Chain & Incident Response",
    "question": "According to the Advanced Persistent Threat (APT) Lifecycle, which phase involves the attacker covering their tracks to remain undetected while maintaining access?",
    "images": [],
    "options": {
      "A": "Initial Intrusion",
      "B": "Persistence",
      "C": "Search and Exfiltration",
      "D": "Cleanup"
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 300,
    "originalNum": 107,
    "chapter": "CSA",
    "topic": "[CSA-C06] Threat Intelligence, Kill Chain & Incident Response",
    "question": "Mark Reynolds, an SOC analyst at a global financial institution, is working on the eradication phase of an incident response plan after detecting a wave of phishing attacks targeting employees. To ensure attackers cannot reuse their malicious infrastructure, Mark implements a technique that blocks known malicious IP addresses used for sending spam emails at the Domain Name System level. Which of the following techniques is best suited for this purpose?",
    "images": [],
    "options": {
      "A": "SMTP Server Filtering",
      "B": "URL Blacklisting on Web Proxies",
      "C": "IP Address Blacklisting at the Firewall",
      "D": "DNS Blackholing"
    },
    "answer": "D",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 301,
    "originalNum": 108,
    "chapter": "CSA",
    "topic": "[CSA-C06] Threat Intelligence, Kill Chain & Incident Response",
    "question": "Which of the following attack inundates DHCP servers with fake DHCP requests to exhaust all available IP addresses?",
    "images": [],
    "options": {
      "A": "DHCP Starvation Attacks",
      "B": "DHCP Spoofing Attack",
      "C": "DHCP Port Stealing",
      "D": "DHCP Cache Poisoning"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 302,
    "originalNum": 1,
    "chapter": "CTIA",
    "topic": "[CTIA-C01] Threat Intelligence Concepts, Lifecycle & Types",
    "question": "As the CEO of a multinational corporation, you focus on making decisions that align with the organization's long-term goals and overall business strategies. What type of threat intelligence would be most valuable in guiding your decisions to enhance a company's resilience against emerging cyber threats?",
    "images": [],
    "options": {
      "A": "Strategic threat intelligence",
      "B": "Tactical threat intelligence",
      "C": "Technical threat intelligence",
      "D": "Operational threat intelligence"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 303,
    "originalNum": 2,
    "chapter": "CTIA",
    "topic": "[CTIA-C01] Threat Intelligence Concepts, Lifecycle & Types",
    "question": "Alice, an analyst, shared information with security operation managers and network operations center (NOC) staff for protecting the organizational resources against various threats. Information shared by Alice was highly technical and include threat actor TTPs, malware campaigns, tools used by threat actors, and so on. Which of the following types of threat intelligence was shared by Alice?",
    "images": [],
    "options": {
      "A": "Strategic threat intelligence",
      "B": "Tactical threat intelligence",
      "C": "Technical threat intelligence",
      "D": "Operational threat intelligence"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 304,
    "originalNum": 3,
    "chapter": "CTIA",
    "topic": "[CTIA-C01] Threat Intelligence Concepts, Lifecycle & Types",
    "question": "As a SOC analyst you receive an automated feed showing repeated connections from several internal hosts to an uncommon external IP that previously hosted malware. Which type of threat intelligence is this feed most likely providing?",
    "images": [],
    "options": {
      "A": "Operational intelligence",
      "B": "Tactical intelligence",
      "C": "Business intelligence",
      "D": "Strategic intelligence"
    },
    "answer": "B",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 305,
    "originalNum": 4,
    "chapter": "CTIA",
    "topic": "[CTIA-C01] Threat Intelligence Concepts, Lifecycle & Types",
    "question": "A company, TechSoft Solutions, implemented a threat intelligence program and began developing operational capabilities obtained in the previous levels and created an organized team approach for strategic analysis. The company also established necessary intelligence processes and workflows to extract their own threat intelligence. Identify the threat intelligence maturity level at which the company stands.",
    "images": [],
    "options": {
      "A": "Level 1: preparing for CTI",
      "B": "Level 3: CTI program in place",
      "C": "Level 4: well-defined CTI program",
      "D": "Level 2: increasing CTI capabilities"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 306,
    "originalNum": 5,
    "chapter": "CTIA",
    "topic": "[CTIA-C01] Threat Intelligence Concepts, Lifecycle & Types",
    "question": "Thomas, a CTI engineer, is tasked with automating the enrichment of threat intelligence indicators by integrating Python scripts with an intelligence sharing platform. What is the main benefit of this approach?",
    "images": [],
    "options": {
      "A": "Enhances scalability and integration of intelligence sharing",
      "B": "Eliminates the need for human analysts",
      "C": "Prevents all cyberattacks automatically",
      "D": "Provides only tactical threat intelligence"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 307,
    "originalNum": 6,
    "chapter": "CTIA",
    "topic": "[CTIA-C01] Threat Intelligence Concepts, Lifecycle & Types",
    "question": "Kira works as a security analyst in an organization. She was asked to define and set up the requirements before collecting threat intelligence information. The requirements should focus on what must be collected in order to fulfil production intelligence. Which of the following categories of threat intelligence requirements should Kira focus on?",
    "images": [],
    "options": {
      "A": "Business requirements",
      "B": "Intelligence requirements",
      "C": "Collection requirements",
      "D": "Production requirements"
    },
    "answer": "C",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 308,
    "originalNum": 7,
    "chapter": "CTIA",
    "topic": "[CTIA-C01] Threat Intelligence Concepts, Lifecycle & Types",
    "question": "Your organization needs to demonstrate the business value of its threat intelligence program to executives. Which Key Performance Indicator (KPI) best shows operational impact and justifies continued investment?",
    "images": [],
    "options": {
      "A": "Total number of Indicator of Compromise collected from all feeds",
      "B": "Reduction in mean time to detect (MTTD) and mean time to respond (MTTR) to threats through improved detection and actionable intelligence",
      "C": "Total annual spend on threat intelligence subscriptions",
      "D": "Number of Threat Intelligence Platform integrations completed"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 309,
    "originalNum": 8,
    "chapter": "CTIA",
    "topic": "[CTIA-C01] Threat Intelligence Concepts, Lifecycle & Types",
    "question": "Why is dissemination an important phase of the threat intelligence lifecycle?",
    "images": [],
    "options": {
      "A": "It ensures intelligence reaches the appropriate consumers in a usable form",
      "B": "It deletes all raw data after analysis",
      "C": "It eliminates the need for requirements",
      "D": "It prevents threat actors from changing TTPs"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 310,
    "originalNum": 9,
    "chapter": "CTIA",
    "topic": "[CTIA-C01] Threat Intelligence Concepts, Lifecycle & Types",
    "question": "Tracy works as a CISO in a large multinational company. She consumes threat intelligence to understand the changing trends of cyber security. She requires intelligence to understand the current business trends and make appropriate decisions regarding new technologies, security budget, improvement of processes, and staff. The intelligence helps her in minimizing business risks and protecting the new technology and business initiatives. Identify the type of threat intelligence consumer is Tracy.",
    "images": [],
    "options": {
      "A": "Tactical users",
      "B": "Technical users",
      "C": "Strategic users",
      "D": "Operational users"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 311,
    "originalNum": 10,
    "chapter": "CTIA",
    "topic": "[CTIA-C01] Threat Intelligence Concepts, Lifecycle & Types",
    "question": "John, a threat analyst, extracted adversary info such as modus operandi, tools, communication channels, evasion strategies. Which type of threat intelligence analysis is this?",
    "images": [],
    "options": {
      "A": "Tactical",
      "B": "Strategic",
      "C": "Operational",
      "D": "Technical"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 312,
    "originalNum": 11,
    "chapter": "CTIA",
    "topic": "[CTIA-C01] Threat Intelligence Concepts, Lifecycle & Types",
    "question": "Why is normalization important during Threat Intelligence processing?",
    "images": [],
    "options": {
      "A": "It removes all duplicate indicators and therefore eliminates false positives.",
      "B": "It converts heterogeneous data into consistent structures so records can be compared, correlated, and analyzed more reliably.",
      "C": "It converts tactical intelligence into operational intelligence by adding campaign context.",
      "D": "It raises the confidence score of intelligence from sources with inconsistent formatting."
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 313,
    "originalNum": 12,
    "chapter": "CTIA",
    "topic": "[CTIA-C01] Threat Intelligence Concepts, Lifecycle & Types",
    "question": "Which type of threat intelligence most directly describes attacker TTPs and is commonly used by security operations staff?",
    "images": [],
    "options": {
      "A": "Strategic",
      "B": "Tactical",
      "C": "Financial",
      "D": "Legal"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 314,
    "originalNum": 13,
    "chapter": "CTIA",
    "topic": "[CTIA-C01] Threat Intelligence Concepts, Lifecycle & Types",
    "question": "A threat intelligence team repeatedly collects, analyzes, disseminates, and receives feedback on intelligence products. What concept does this illustrate?",
    "images": [],
    "options": {
      "A": "A one-time audit",
      "B": "The threat intelligence lifecycle",
      "C": "A vulnerability scan",
      "D": "A static risk register"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 315,
    "originalNum": 14,
    "chapter": "CTIA",
    "topic": "[CTIA-C01] Threat Intelligence Concepts, Lifecycle & Types",
    "question": "Bob, a threat analyst, works in an organization named TechTop. He was asked to collect intelligence to fulfil the needs and requirements of the Red Team present within the organization. Which of the following are the needs of a Red Team?",
    "images": [],
    "options": {
      "A": "Intelligence extracted latest attacks analysis on similar organizations, which includes details about latest threats and TTPs",
      "B": "Intelligence on latest vulnerabilities, threat actors, and their tactics, techniques, and procedures (TTPs)",
      "C": "Intelligence that reveals risks related to various strategic business decisions",
      "D": "Intelligence related to increased attacks targeting a particular software or operating system vulnerability"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 316,
    "originalNum": 15,
    "chapter": "CTIA",
    "topic": "[CTIA-C01] Threat Intelligence Concepts, Lifecycle & Types",
    "question": "Which type of threat intelligence feed provides dynamic and constantly updated indicators of compromise such as malicious IP addresses, domains, and file hashes?",
    "images": [],
    "options": {
      "A": "Operational feeds",
      "B": "Advisory feeds",
      "C": "Strategic feeds",
      "D": "Tactical feeds"
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 317,
    "originalNum": 16,
    "chapter": "CTIA",
    "topic": "[CTIA-C01] Threat Intelligence Concepts, Lifecycle & Types",
    "question": "A threat intelligence program has not been updated despite major changes in the organization's infrastructure and threat landscape. What activity should be performed?",
    "images": [],
    "options": {
      "A": "Program review and reassessment of requirements",
      "B": "Disable all intelligence sharing",
      "C": "Remove management involvement",
      "D": "Stop asset inventory updates"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 318,
    "originalNum": 17,
    "chapter": "CTIA",
    "topic": "[CTIA-C01] Threat Intelligence Concepts, Lifecycle & Types",
    "question": "A CISO wants a quarterly report explaining likely threat actors, business impact, and changes in the threat landscape. Which intelligence type is most appropriate?",
    "images": [],
    "options": {
      "A": "Strategic",
      "B": "Technical",
      "C": "Packet capture",
      "D": "Host artifact"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 319,
    "originalNum": 18,
    "chapter": "CTIA",
    "topic": "[CTIA-C01] Threat Intelligence Concepts, Lifecycle & Types",
    "question": "In which of the following phases of the threat intelligence lifecycle is raw data converted into meaningful information by highly trained professionals using sophisticated technology and tools?",
    "images": [],
    "options": {
      "A": "Analysis and production",
      "B": "Planning and direction",
      "C": "Processing and exploitation",
      "D": "Data collection"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 320,
    "originalNum": 19,
    "chapter": "CTIA",
    "topic": "[CTIA-C01] Threat Intelligence Concepts, Lifecycle & Types",
    "question": "Why is management support important for a threat intelligence program?",
    "images": [],
    "options": {
      "A": "It provides authority, resources, and organizational alignment",
      "B": "It eliminates the need for analysts",
      "C": "It guarantees zero risk",
      "D": "It makes collection requirements unnecessary"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 321,
    "originalNum": 20,
    "chapter": "CTIA",
    "topic": "[CTIA-C01] Threat Intelligence Concepts, Lifecycle & Types",
    "question": "What is the PRIMARY purpose of enrichment during Threat Intelligence processing?",
    "images": [],
    "options": {
      "A": "To transform low-confidence intelligence into high-confidence intelligence automatically.",
      "B": "To add relevant context and relationships that improve interpretation, prioritization, or analysis of the original data.",
      "C": "To convert all indicators into a format suitable for direct firewall blocking.",
      "D": "To replace raw indicators with analyst judgments so technical artifacts are no longer required."
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 322,
    "originalNum": 21,
    "chapter": "CTIA",
    "topic": "[CTIA-C02] Cyber Threats, APT, Kill Chain & Frameworks",
    "question": "Your team maps observed adversary behaviors (e.g., process hollowing, credential dumping) to a standard framework to guide detection and response. What is the primary benefit of using MITRE ATT&CK for this mapping?",
    "images": [],
    "options": {
      "A": "It supports the development of incident response processes but does not replace the need for customized playbooks",
      "B": "It provides a common taxonomy of adversary tactics, techniques, and procedures you can map detections to and prioritize coverage for",
      "C": "It helps correlate log data with known adversary behaviors but requires additional analysis to detect threats",
      "D": "It offers a catalog of common threat actor tools and software that can support threat intelligence enrichment"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 323,
    "originalNum": 22,
    "chapter": "CTIA",
    "topic": "[CTIA-C02] Cyber Threats, APT, Kill Chain & Frameworks",
    "question": "What is the PRIMARY analytical risk of false-flag behavior in attribution?",
    "images": [],
    "options": {
      "A": "An adversary may encrypt traffic so analysts cannot recover packet payloads.",
      "B": "An adversary may deliberately imitate another actor's tools, language, infrastructure patterns, or TTPs to mislead analysts.",
      "C": "An adversary may rotate indicators too quickly for blocklists to remain current.",
      "D": "An adversary may accidentally reuse infrastructure previously attributed to another actor."
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 324,
    "originalNum": 23,
    "chapter": "CTIA",
    "topic": "[CTIA-C02] Cyber Threats, APT, Kill Chain & Frameworks",
    "question": "Which Diamond Model vertex represents tools, malware, exploits, or techniques used to conduct the activity?",
    "images": [],
    "options": {
      "A": "Victim",
      "B": "Infrastructure",
      "C": "Adversary",
      "D": "Capability"
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 325,
    "originalNum": 24,
    "chapter": "CTIA",
    "topic": "[CTIA-C02] Cyber Threats, APT, Kill Chain & Frameworks",
    "question": "After an incident, the CTI team has 40 indicators, 12 ATT&CK techniques, a suspected actor, and a timeline. Six months later, none of the indicators is active but the same techniques appear in a new intrusion. What should the team have preserved as the MOST durable intelligence?",
    "images": [],
    "options": {
      "A": "The suspected actor name because attribution is more durable than observable behavior.",
      "B": "The behavioral TTP profile, detection logic, context, and relationships linking those behaviors to the original campaign.",
      "C": "The original timeline because attack timing is more stable than infrastructure and malware.",
      "D": "The complete list of historical indicators because confirmed IoCs remain the strongest future detection source."
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 326,
    "originalNum": 25,
    "chapter": "CTIA",
    "topic": "[CTIA-C02] Cyber Threats, APT, Kill Chain & Frameworks",
    "question": "In the Diamond Model, which relationship is MOST useful when pivoting from a known C2 domain to other activity by the same actor?",
    "images": [],
    "options": {
      "A": "The relationship among infrastructure, capability, adversary, and victim across related events.",
      "B": "The relationship among source, confidence, relevance, and dissemination across related events.",
      "C": "The relationship among tactic, technique, procedure, and mitigation across related events.",
      "D": "The relationship among vulnerability, exploit, severity, and remediation across related events."
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 327,
    "originalNum": 26,
    "chapter": "CTIA",
    "topic": "[CTIA-C02] Cyber Threats, APT, Kill Chain & Frameworks",
    "question": "A defender identifies a domain and IP used for C2, but expects the attacker can change them quickly. Which type of indicator is generally more resilient for profiling the adversary?",
    "images": [],
    "options": {
      "A": "TTPs",
      "B": "A single IP address",
      "C": "A single hash value",
      "D": "A single domain"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 328,
    "originalNum": 27,
    "chapter": "CTIA",
    "topic": "[CTIA-C02] Cyber Threats, APT, Kill Chain & Frameworks",
    "question": "During collection against a suspected threat actor, an analyst considers visiting an adversary-controlled panel directly from the corporate network to inspect its behavior. What is the BEST decision?",
    "images": [],
    "options": {
      "A": "Use the corporate network but disable JavaScript so the collection remains passive.",
      "B": "Use an isolated, approved collection environment and a defined OPSEC plan before interacting with the infrastructure.",
      "C": "Visit the panel directly because passive browser access does not reveal meaningful information to the adversary.",
      "D": "Do not interact with adversary infrastructure under any circumstances because active collection is never appropriate."
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 329,
    "originalNum": 28,
    "chapter": "CTIA",
    "topic": "[CTIA-C02] Cyber Threats, APT, Kill Chain & Frameworks",
    "question": "What is the MAIN caution when interpreting traffic to a known sinkhole IP?",
    "images": [],
    "options": {
      "A": "A sinkholed connection may indicate historical or residual malware behavior, but the destination is defender-controlled rather than the original adversary infrastructure.",
      "B": "A sinkhole IP is equivalent to a passive DNS sensor and therefore contains no incident value.",
      "C": "A sinkhole IP proves the endpoint is currently controlled by the original threat actor.",
      "D": "A sinkhole IP means the endpoint has been fully remediated and can be closed automatically."
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 330,
    "originalNum": 29,
    "chapter": "CTIA",
    "topic": "[CTIA-C02] Cyber Threats, APT, Kill Chain & Frameworks",
    "question": "Jack is a professional hacker who wants to perform remote exploitation on the target system of an organization. He established a two-way communication channel between the victim's system and his server. He used encryption techniques to hide the presence of a communication channel on a victim's system and further applied privilege escalation techniques to exploit the system. What phase of the cyber kill chain methodology is Jack currently in?",
    "images": [],
    "options": {
      "A": "Command and control",
      "B": "Delivery",
      "C": "Reconnaissance",
      "D": "Weaponization"
    },
    "answer": "A",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 331,
    "originalNum": 30,
    "chapter": "CTIA",
    "topic": "[CTIA-C02] Cyber Threats, APT, Kill Chain & Frameworks",
    "question": "Which element of the Intent-Capability-Opportunity triad describes what an adversary wants to achieve?",
    "images": [],
    "options": {
      "A": "Intent",
      "B": "Capability",
      "C": "Opportunity",
      "D": "Impact"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 332,
    "originalNum": 31,
    "chapter": "CTIA",
    "topic": "[CTIA-C02] Cyber Threats, APT, Kill Chain & Frameworks",
    "question": "An alert is low severity, but the behavior matches a known adversary TTP and appears across several hosts. What should a threat hunter do?",
    "images": [],
    "options": {
      "A": "Delete the events",
      "B": "Ignore it because the alert is low severity",
      "C": "Investigate the broader pattern and context rather than relying only on alert severity",
      "D": "Wait until malware is confirmed by antivirus"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 333,
    "originalNum": 32,
    "chapter": "CTIA",
    "topic": "[CTIA-C02] Cyber Threats, APT, Kill Chain & Frameworks",
    "question": "Ryan, a threat analyst, is tasked with creating a knowledge base that captures adversary TTPs, attack patterns, and previous incidents. Which framework would best support structuring this knowledge base?",
    "images": [],
    "options": {
      "A": "ACH",
      "B": "MITRE ATT&CK",
      "C": "SWOT",
      "D": "Root cause analysis"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 334,
    "originalNum": 33,
    "chapter": "CTIA",
    "topic": "[CTIA-C02] Cyber Threats, APT, Kill Chain & Frameworks",
    "question": "A defender maps observed attacker actions to standardized techniques so that detections can be compared across incidents. Which framework best supports this?",
    "images": [],
    "options": {
      "A": "MITRE ATT&CK",
      "B": "A payroll framework",
      "C": "A data-retention schedule",
      "D": "A physical asset register"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 335,
    "originalNum": 34,
    "chapter": "CTIA",
    "topic": "[CTIA-C02] Cyber Threats, APT, Kill Chain & Frameworks",
    "question": "Which indicator type generally imposes GREATER cost on an adversary when defenders can detect it reliably?",
    "images": [],
    "options": {
      "A": "A domain name registered for one phishing wave.",
      "B": "A recurring behavioral technique central to the adversary's operating method.",
      "C": "A cryptographic hash of one malware build.",
      "D": "A single IPv4 address used for one campaign."
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 336,
    "originalNum": 35,
    "chapter": "CTIA",
    "topic": "[CTIA-C02] Cyber Threats, APT, Kill Chain & Frameworks",
    "question": "Which statement BEST explains why APT activity is difficult to evaluate using only atomic IoCs?",
    "images": [],
    "options": {
      "A": "APT operators use the same infrastructure for long periods, causing IoCs to become too common to prioritize.",
      "B": "APT activity can only be detected using strategic intelligence rather than technical intelligence.",
      "C": "APT operators can rotate infrastructure and malware artifacts while preserving campaign objectives and recurring behaviors.",
      "D": "APT operators rarely generate any network or endpoint artifacts during intrusions."
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 337,
    "originalNum": 36,
    "chapter": "CTIA",
    "topic": "[CTIA-C02] Cyber Threats, APT, Kill Chain & Frameworks",
    "question": "An analyst sees repeated failed logins from unusual locations followed by successful privileged access and data staging. What is the best next step for adversary behavioral identification?",
    "images": [],
    "options": {
      "A": "Correlate the behaviors and map them to known attacker techniques",
      "B": "Ignore the sequence because no malware hash is present",
      "C": "Treat each event as unrelated by default",
      "D": "Delete the authentication logs"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 338,
    "originalNum": 37,
    "chapter": "CTIA",
    "topic": "[CTIA-C02] Cyber Threats, APT, Kill Chain & Frameworks",
    "question": "Which expectation should a SOC MOST reasonably have of a CTI function?",
    "images": [],
    "options": {
      "A": "A complete list of all malicious infrastructure active on the Internet.",
      "B": "Automated remediation of every event that matches a known indicator.",
      "C": "Definitive attribution for every alert escalated by the SOC.",
      "D": "Timely, relevant, contextualized intelligence that can support detection, prioritization, investigation, and response decisions."
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 339,
    "originalNum": 38,
    "chapter": "CTIA",
    "topic": "[CTIA-C02] Cyber Threats, APT, Kill Chain & Frameworks",
    "question": "An organization wants to reduce false positives by adding known malicious indicators and adversary context to alerts. Which integration is most directly relevant?",
    "images": [],
    "options": {
      "A": "CTI with SIEM",
      "B": "CTI with payroll",
      "C": "CTI with physical inventory only",
      "D": "CTI with word processing"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 340,
    "originalNum": 39,
    "chapter": "CTIA",
    "topic": "[CTIA-C03] Data Collection, OSINT, Feeds & Enrichment",
    "question": "A threat intelligence team wants to collect data from cloud-native sources such as AWS GuardDuty, Azure Security Center, and Google Chronicle. Which category of data collection are they performing?",
    "images": [],
    "options": {
      "A": "Internal intelligence gathering",
      "B": "Cloud-based intelligence collection",
      "C": "External open-source collection",
      "D": "On-premises intelligence collection"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 341,
    "originalNum": 40,
    "chapter": "CTIA",
    "topic": "[CTIA-C03] Data Collection, OSINT, Feeds & Enrichment",
    "question": "Karen, a threat analyst, is working on a cloud-hosted environment. She wants to enhance the raw threat data collected from multiple cloud-based applications by adding context such as attacker identity, attack motivation, and observed techniques. What process is Karen performing?",
    "images": [],
    "options": {
      "A": "Threat data enrichment",
      "B": "Threat data normalization",
      "C": "Threat data aggregation",
      "D": "Threat data anonymization"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 342,
    "originalNum": 41,
    "chapter": "CTIA",
    "topic": "[CTIA-C03] Data Collection, OSINT, Feeds & Enrichment",
    "question": "John, a lead cybersecurity analyst preparing to gather threat intelligence for client organization. Arrange the following steps in the correct sequence, outlining the process that John would follow to plan an effective threat intelligence collection: Structuring/normalization, Sharing information, Data collection, Storing and visualizing data.",
    "images": [],
    "options": {
      "A": "2 --> 1 --> 4 --> 3",
      "B": "1 --> 2 --> 3 --> 4",
      "C": "4 --> 3 --> 2 --> 1",
      "D": "3 --> 1 --> 4 --> 2"
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 343,
    "originalNum": 42,
    "chapter": "CTIA",
    "topic": "[CTIA-C03] Data Collection, OSINT, Feeds & Enrichment",
    "question": "After analysis, a team assigns priority scores to findings based on significance and confidence. Which stage does this most closely resemble?",
    "images": [],
    "options": {
      "A": "Data ingestion only",
      "B": "Data collection",
      "C": "Data deletion",
      "D": "Data scoring"
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 344,
    "originalNum": 43,
    "chapter": "CTIA",
    "topic": "[CTIA-C03] Data Collection, OSINT, Feeds & Enrichment",
    "question": "Which data type is the end-level form that is analyzed and useful for decision-making?",
    "images": [],
    "options": {
      "A": "Production data",
      "B": "Raw data",
      "C": "Noise",
      "D": "Unvalidated collection"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 345,
    "originalNum": 44,
    "chapter": "CTIA",
    "topic": "[CTIA-C03] Data Collection, OSINT, Feeds & Enrichment",
    "question": "An analyst is conducting threat intelligence analysis in a client organization, and during the information gathering process, he gathered information from the publicly available sources and analyzed to obtain a rich useful form of intelligence. The information source that he used is primarily used for national security, law enforcement, and for collecting intelligence required for business or strategic decision making. Which of the following sources of intelligence did the analyst use to collect information?",
    "images": [],
    "options": {
      "A": "ISAC",
      "B": "OSINT",
      "C": "SIGINT",
      "D": "OPSEC"
    },
    "answer": "B",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 346,
    "originalNum": 45,
    "chapter": "CTIA",
    "topic": "[CTIA-C03] Data Collection, OSINT, Feeds & Enrichment",
    "question": "Organizations must choose a right threat intelligence platform to assess and leverage intelligence information, monitor multiple enforcement points, manage intelligence feeds, and select appropriate security for the digital assets. Which of the following key factors ensures that the TI platform offers a structured way to perform investigations on attacks by processing the threat intelligence and utilizing the internal security controls to automate the detection process?",
    "images": [],
    "options": {
      "A": "Open",
      "B": "Workflow",
      "C": "Search",
      "D": "Scoring"
    },
    "answer": "B",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 347,
    "originalNum": 46,
    "chapter": "CTIA",
    "topic": "[CTIA-C03] Data Collection, OSINT, Feeds & Enrichment",
    "question": "What is the PRIMARY purpose of OPSEC during intelligence collection?",
    "images": [],
    "options": {
      "A": "To reduce the chance that collection activities expose the organization's intent, identity, assets, or investigative methods.",
      "B": "To prevent analysts from using public sources that may contain deceptive information.",
      "C": "To ensure collection focuses only on sources with a high reliability rating.",
      "D": "To ensure every collected artifact is cryptographically hashed before analysis."
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 348,
    "originalNum": 47,
    "chapter": "CTIA",
    "topic": "[CTIA-C03] Data Collection, OSINT, Feeds & Enrichment",
    "question": "Enrage Tech Company hired Enrique, a security analyst, for performing threat intelligence analysis. While performing data collection process, he used a counterintelligence mechanism where a recursive DNS server is employed to perform interserver DNS communication. Which of the following CCI gathering techniques has Enrique used?",
    "images": [],
    "options": {
      "A": "DNS zone transfer",
      "B": "Passive DNS monitoring",
      "C": "Dynamic DNS (DDNS)",
      "D": "DNS interrogation"
    },
    "answer": "B",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 349,
    "originalNum": 48,
    "chapter": "CTIA",
    "topic": "[CTIA-C03] Data Collection, OSINT, Feeds & Enrichment",
    "question": "Which of the following threat intelligence sources provides paid, validated, and industry-specific feeds that help organizations in minimizing false positives and enhancing contextual data?",
    "images": [],
    "options": {
      "A": "Open-source feeds",
      "B": "Social media intelligence",
      "C": "Commercial intelligence feeds",
      "D": "Dark web monitoring"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 350,
    "originalNum": 49,
    "chapter": "CTIA",
    "topic": "[CTIA-C03] Data Collection, OSINT, Feeds & Enrichment",
    "question": "Your cloud environment produces massive DNS and flow logs. To collect threat-relevant data effectively while respecting privacy and cost, what collection approach should you adopt?",
    "images": [],
    "options": {
      "A": "Targeted collection driven by requirements, with retention and privacy controls and collection management",
      "B": "Don't collect anything --- rely only on vendor feeds",
      "C": "Indiscriminate bulk collection of everything forever",
      "D": "Share all raw logs externally to get collaborative insight"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 351,
    "originalNum": 50,
    "chapter": "CTIA",
    "topic": "[CTIA-C04] Data Analysis, Threat Modeling & Evaluation",
    "question": "An XYZ organization hired Mr. Andrews, a threat analyst. In order to identify the threats and mitigate the effect of such threats, Mr. Andrews was asked to perform threat modeling. During the process of threat modeling, he collected important information about the threat actor and characterized the analytic behavior of the adversary that includes technological details, goals, and motives that can be useful in building a strong countermeasure. What stage of the threat modeling is Mr. Andrews currently in?",
    "images": [],
    "options": {
      "A": "System modeling",
      "B": "Threat determination and identification",
      "C": "Threat ranking",
      "D": "Threat profiling and attribution"
    },
    "answer": "D",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 352,
    "originalNum": 51,
    "chapter": "CTIA",
    "topic": "[CTIA-C04] Data Analysis, Threat Modeling & Evaluation",
    "question": "In Analysis of Competing Hypotheses (ACH), why is disconfirming evidence especially important?",
    "images": [],
    "options": {
      "A": "Because each hypothesis must have an equal number of supporting and contradicting observations.",
      "B": "Because supporting evidence should be excluded to prevent analysts from becoming overconfident.",
      "C": "Because the hypothesis with the most contradicting evidence is normally selected as the leading explanation.",
      "D": "Because evidence inconsistent with a hypothesis is often more discriminating than evidence that several hypotheses can all explain."
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 353,
    "originalNum": 52,
    "chapter": "CTIA",
    "topic": "[CTIA-C04] Data Analysis, Threat Modeling & Evaluation",
    "question": "Which automation technique uses predefined queries and scripts to accelerate the identification of anomalies in large datasets during threat hunting?",
    "images": [],
    "options": {
      "A": "Playbook automation",
      "B": "Threat emulation",
      "C": "Threat modeling",
      "D": "Risk scoring"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 354,
    "originalNum": 53,
    "chapter": "CTIA",
    "topic": "[CTIA-C04] Data Analysis, Threat Modeling & Evaluation",
    "question": "Sarah, a CISO, is working on gaining executive and managerial support for the implementation of a new threat intelligence program. She prepares a business case that highlights ROI, reduced risks, compliance requirements, and improved decision-making. Which of the following factors is she leveraging to establish management support?",
    "images": [],
    "options": {
      "A": "Strategic alignment with business goals",
      "B": "Cost-benefit gap analysis",
      "C": "Threat modeling methodologies",
      "D": "Organizational risk appetite"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 355,
    "originalNum": 54,
    "chapter": "CTIA",
    "topic": "[CTIA-C04] Data Analysis, Threat Modeling & Evaluation",
    "question": "A threat hunter notices recurring, uncommon PowerShell command lines on multiple endpoints that bypassed antivirus and do not match any known Indicator of Compromise. The hunter wants to convert this observation into a repeatable hunt and eventual detection logic. Which sequence or immediate next step best follows the threat-hunting process informed by threat intelligence?",
    "images": [],
    "options": {
      "A": "Immediately quarantine all endpoints and publish the raw commands externally before internal analysis",
      "B": "Form a clear hypothesis about the suspicious behavior based on intelligence and context, identify the relevant data sources and queries, prioritize hunts by risk, iterate findings into detections and build runbooks, and validate before broad enforcement",
      "C": "Ignore the event --- it's probably benign because antivirus missed it",
      "D": "Replace all PowerShell on endpoints with a different shell"
    },
    "answer": "B",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 356,
    "originalNum": 55,
    "chapter": "CTIA",
    "topic": "[CTIA-C04] Data Analysis, Threat Modeling & Evaluation",
    "question": "Which of the following describes the main purpose of threat hunting hypotheses?",
    "images": [],
    "options": {
      "A": "To automate firewall configuration",
      "B": "To guide the investigation process based on assumptions about attacker behaviors",
      "C": "To ensure compliance with regulatory frameworks",
      "D": "To eliminate the need for endpoint monitoring"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 357,
    "originalNum": 56,
    "chapter": "CTIA",
    "topic": "[CTIA-C04] Data Analysis, Threat Modeling & Evaluation",
    "question": "Analysts strongly believe a known group is responsible for an incident, but several pieces of evidence conflict with that theory. What should they do?",
    "images": [],
    "options": {
      "A": "Stop analysis immediately",
      "B": "Discard conflicting evidence",
      "C": "Use a structured technique such as ACH and evaluate contradictory evidence",
      "D": "Attribute based only on intuition"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 358,
    "originalNum": 57,
    "chapter": "CTIA",
    "topic": "[CTIA-C04] Data Analysis, Threat Modeling & Evaluation",
    "question": "What is the purpose of continuous monitoring in a threat hunting process?",
    "images": [],
    "options": {
      "A": "To stop collecting data",
      "B": "To detect anomalies and gather evidence over time",
      "C": "To replace all investigations",
      "D": "To reduce visibility"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 359,
    "originalNum": 58,
    "chapter": "CTIA",
    "topic": "[CTIA-C04] Data Analysis, Threat Modeling & Evaluation",
    "question": "Jamie, an analyst, was asked to perform statistical data analysis process on the acquired data. While performing the analysis, he used conditional probability method so as to understand the data and build insights for response actions based on it. What stage of the statistical data analysis is Jamie currently in?",
    "images": [],
    "options": {
      "A": "Data preparation",
      "B": "Data validation",
      "C": "Data classification",
      "D": "Data correlation"
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 360,
    "originalNum": 59,
    "chapter": "CTIA",
    "topic": "[CTIA-C04] Data Analysis, Threat Modeling & Evaluation",
    "question": "Mr. Bob, performing ACH, reached the stage where he rejects hypotheses and selects the best based on evidence, creating a matrix of hypotheses vs. evidence. Which ACH stage is this?",
    "images": [],
    "options": {
      "A": "Evidence",
      "B": "Diagnostics",
      "C": "Refinement",
      "D": "Inconsistency"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 361,
    "originalNum": 60,
    "chapter": "CTIA",
    "topic": "[CTIA-C04] Data Analysis, Threat Modeling & Evaluation",
    "question": "What is the PRIMARY value of exploratory analysis in Threat Intelligence?",
    "images": [],
    "options": {
      "A": "To confirm a predefined hypothesis using evidence collected specifically for that test.",
      "B": "To discover patterns, relationships, or hypotheses when the relevant structure is not yet well understood.",
      "C": "To recommend the optimal defensive action after all alternatives have been scored.",
      "D": "To reconstruct a completed incident timeline using only validated evidence."
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 362,
    "originalNum": 61,
    "chapter": "CTIA",
    "topic": "[CTIA-C04] Data Analysis, Threat Modeling & Evaluation",
    "question": "You are a Security Operations Center (SOC) analyst responsible for monitoring and safeguarding the organization's network. During routine activities, you identify a potential vulnerability. In what specific aspects of cybersecurity would you actively engage?",
    "images": [],
    "options": {
      "A": "Vulnerability management",
      "B": "Incident response",
      "C": "Security awareness training",
      "D": "Threat intelligence analysis"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 363,
    "originalNum": 62,
    "chapter": "CTIA",
    "topic": "[CTIA-C04] Data Analysis, Threat Modeling & Evaluation",
    "question": "Which of the following best explains how threat intelligence supports risk management processes?",
    "images": [],
    "options": {
      "A": "By enabling better risk assessment through contextual information about threats",
      "B": "By ensuring that compliance audits require fewer resources",
      "C": "By automating patch deployment across all endpoints",
      "D": "By eliminating the need for penetration testing"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 364,
    "originalNum": 63,
    "chapter": "CTIA",
    "topic": "[CTIA-C04] Data Analysis, Threat Modeling & Evaluation",
    "question": "Which of the following tools would most likely be used in automated threat hunting to correlate threat intelligence with network telemetry?",
    "images": [],
    "options": {
      "A": "Backup software",
      "B": "Ticketing systems",
      "C": "Patch management systems",
      "D": "SIEM platforms"
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 365,
    "originalNum": 64,
    "chapter": "CTIA",
    "topic": "[CTIA-C05] Dissemination, STIX/TAXII, TIP & Sharing",
    "question": "What term describes the trust establishment process, wherein the first organization relies on a body of evidence presented to the second organization, and the level of trust is contingent upon the degree and quality of evidence provided by the initiating organization?",
    "images": [],
    "options": {
      "A": "Mandated trust",
      "B": "Mediated trust",
      "C": "Direct historical trust",
      "D": "Validated trust"
    },
    "answer": "D",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 366,
    "originalNum": 65,
    "chapter": "CTIA",
    "topic": "[CTIA-C05] Dissemination, STIX/TAXII, TIP & Sharing",
    "question": "Tech Knights Inc., a small-scale company, has decided to share the intelligence information with various organizations using a nonprofit association that provides a secure place to accumulate and share the information about the cyber threats in the industry, and it also provides an extended service of data analysis to the organizational network. Which of the following types of sharing organizations should Tech Knights Inc. use to share information?",
    "images": [],
    "options": {
      "A": "Information sharing and analysis centers (ISACs)",
      "B": "Informal contacts",
      "C": "Commercial vendors",
      "D": "Trading partners"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 367,
    "originalNum": 66,
    "chapter": "CTIA",
    "topic": "[CTIA-C05] Dissemination, STIX/TAXII, TIP & Sharing",
    "question": "Garry uses a trust model where trust depends on the quality of evidence provided by another org. Which trust model?",
    "images": [],
    "options": {
      "A": "Mandated",
      "B": "Validated",
      "C": "Mediated",
      "D": "Direct historical"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 368,
    "originalNum": 67,
    "chapter": "CTIA",
    "topic": "[CTIA-C05] Dissemination, STIX/TAXII, TIP & Sharing",
    "question": "A threat analyst wants to share validated intelligence with partners through a secure channel that ensures automated exchange of structured threat information. Which delivery mechanism is most suitable?",
    "images": [],
    "options": {
      "A": "CSV export",
      "B": "PDF reports",
      "C": "STIX/TAXII",
      "D": "Email attachments"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 369,
    "originalNum": 68,
    "chapter": "CTIA",
    "topic": "[CTIA-C05] Dissemination, STIX/TAXII, TIP & Sharing",
    "question": "An organization suffered many major attacks and lost critical information, such as employee records, and financial information. Therefore, the management decides to hire a threat analyst to extract the strategic threat intelligence that provides high-level information regarding current cyber-security posture, threats, details on the financial impact of various cyber-activities, and so on. Which of the following sources will help the analyst to collect the required intelligence?",
    "images": [],
    "options": {
      "A": "Human, social media, chat rooms",
      "B": "Campaign reports, malware, incident reports, attack group reports, human intelligence",
      "C": "OSINT, CTI vendors, ISAO/ISACs",
      "D": "Active campaigns, attacks on other organizations, data feeds from external third parties"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 370,
    "originalNum": 69,
    "chapter": "CTIA",
    "topic": "[CTIA-C05] Dissemination, STIX/TAXII, TIP & Sharing",
    "question": "Which of the following threat intelligence tools is primarily used for correlation and visualization of threat indicators?",
    "images": [],
    "options": {
      "A": "MISP (Malware Information Sharing Platform)",
      "B": "Burp Suite",
      "C": "Nmap",
      "D": "Wireshark"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 371,
    "originalNum": 70,
    "chapter": "CTIA",
    "topic": "[CTIA-C05] Dissemination, STIX/TAXII, TIP & Sharing",
    "question": "During an incident, analysts discover a C2 domain associated with the same threat actor seen in previous cases. What is the best use of this information?",
    "images": [],
    "options": {
      "A": "Delete the historical logs",
      "B": "Only add it to the final report",
      "C": "Enrich the incident, search historical telemetry, block or monitor related indicators as appropriate, and update detections",
      "D": "Stop scoping the incident"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 372,
    "originalNum": 71,
    "chapter": "CTIA",
    "topic": "[CTIA-C05] Dissemination, STIX/TAXII, TIP & Sharing",
    "question": "Henry, working as a threat analyst in an organization named MylesTech, wants to share gathered intelligence. He wants to share the intelligence with a broad range of communities that can be trusted more, but the sensitivity of information is less. Which of the following tiers of the sharing model must be employed by Henry?",
    "images": [],
    "options": {
      "A": "Multitier",
      "B": "Private tier",
      "C": "Targeted tier",
      "D": "Public tier"
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 373,
    "originalNum": 72,
    "chapter": "CTIA",
    "topic": "[CTIA-C05] Dissemination, STIX/TAXII, TIP & Sharing",
    "question": "A sharing community repeatedly circulates stale or inaccurate indicators. What should be improved?",
    "images": [],
    "options": {
      "A": "The report color scheme",
      "B": "The number of recipients only",
      "C": "Source validation, quality assessment, and feedback",
      "D": "The number of screenshots"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 374,
    "originalNum": 73,
    "chapter": "CTIA",
    "topic": "[CTIA-C05] Dissemination, STIX/TAXII, TIP & Sharing",
    "question": "What is the PRIMARY purpose of Traffic Light Protocol (TLP)-style handling designations in intelligence sharing?",
    "images": [],
    "options": {
      "A": "To rank the severity of the threat described by the intelligence.",
      "B": "To assign a confidence score to the analytical judgment in the report.",
      "C": "To communicate how recipients may further distribute or use shared information.",
      "D": "To identify whether an indicator was collected passively or actively."
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 375,
    "originalNum": 1,
    "chapter": "CHFI",
    "topic": "[CHFI-C01] Digital Forensics Process, Legal & Evidence",
    "question": "Planning and Budgeting for a Forensic Laboratory belongs to which phase of the Computer Forensics Investigation Process?",
    "images": [],
    "options": {
      "A": "Post-investigation Phase",
      "B": "Pre-investigation Phase",
      "C": "Reporting Phase",
      "D": "Investigation Phase"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 376,
    "originalNum": 2,
    "chapter": "CHFI",
    "topic": "[CHFI-C01] Digital Forensics Process, Legal & Evidence",
    "question": "Which of the following statements pertaining to First Response is true?",
    "images": [],
    "options": {
      "A": "First Response is a part of the pre-investigation phase",
      "B": "First Response is neither a part of pre-investigation phase nor a part of investigation phase. It only involves attending to a crime scene first and taking measures that assist forensic investigators in executing their tasks in the investigation phase more efficiently",
      "C": "First Response is a part of the investigation phase",
      "D": "First Response is a part of the post-investigation phase"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 377,
    "originalNum": 3,
    "chapter": "CHFI",
    "topic": "[CHFI-C01] Digital Forensics Process, Legal & Evidence",
    "question": "In a computer forensics investigation, what term describes the route that evidence takes from the time you find it until the case is closed or goes to court?",
    "images": [],
    "options": {
      "A": "Rules of evidence",
      "B": "Law of probability",
      "C": "Chain of custody",
      "D": "Policy of separation"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 378,
    "originalNum": 4,
    "chapter": "CHFI",
    "topic": "[CHFI-C01] Digital Forensics Process, Legal & Evidence",
    "question": "Which of the following is NOT a part of pre-investigation phase?",
    "images": [],
    "options": {
      "A": "Building forensics workstation",
      "B": "Gathering information about the incident",
      "C": "Gathering evidence data",
      "D": "Creating an investigation team"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 379,
    "originalNum": 5,
    "chapter": "CHFI",
    "topic": "[CHFI-C01] Digital Forensics Process, Legal & Evidence",
    "question": "A computer forensics investigator or forensic analyst is a specially trained professional who works with law enforcement as well as private businesses to retrieve information from computers and other types of data storage devices. For this, the analyst should have an excellent working knowledge of all aspects of the computer. Which of the following is not a duty of the analyst during a criminal investigation?",
    "images": [],
    "options": {
      "A": "To dismantle and rebuild the system when the data is damaged",
      "B": "To fill the chain of custody",
      "C": "To recover data from suspect devices",
      "D": "To enforce the security of all devices and software in the scene"
    },
    "answer": "A",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 380,
    "originalNum": 6,
    "chapter": "CHFI",
    "topic": "[CHFI-C01] Digital Forensics Process, Legal & Evidence",
    "question": "During a cybersecurity Incident Response process, who is the individual that arrives first at the scene to assess the situation, isolate the system, and protect digital evidence before the professional investigation team arrives?",
    "images": [],
    "options": {
      "A": "Expert Witness",
      "B": "First Responder",
      "C": "Defense Attorney",
      "D": "Threat Actor"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 381,
    "originalNum": 7,
    "chapter": "CHFI",
    "topic": "[CHFI-C01] Digital Forensics Process, Legal & Evidence",
    "question": "According to the \"Rules of Evidence\", which of the following characteristics is NOT a mandatory criterion for digital evidence to be admissible in court?",
    "images": [],
    "options": {
      "A": "Authentic",
      "B": "Complete",
      "C": "Incomprehensible",
      "D": "Believable"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 382,
    "originalNum": 8,
    "chapter": "CHFI",
    "topic": "[CHFI-C01] Digital Forensics Process, Legal & Evidence",
    "question": "For the purpose of preserving the evidentiary chain of custody. which of the following labels is not appropriate?",
    "images": [],
    "options": {
      "A": "SSN of the person collecting the evidence",
      "B": "Relevant circumstances surrounding the collection",
      "C": "General description of the evidence",
      "D": "Exact location the evidence was collected from"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 383,
    "originalNum": 9,
    "chapter": "CHFI",
    "topic": "[CHFI-C01] Digital Forensics Process, Legal & Evidence",
    "question": "Why should you never power on a suspect computer to collect digital evidence?",
    "images": [],
    "options": {
      "A": "Because when the computer boots, the CPU cache is permanently wiped.",
      "B": "Because when the computer boots, system files are altered, destroying the integrity of the evidence.",
      "C": "Because when the computer boots, the RAM automatically locks, preventing investigator access.",
      "D": "This is incorrect; powering on the computer is a mandatory step to collect virtual memory."
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 384,
    "originalNum": 10,
    "chapter": "CHFI",
    "topic": "[CHFI-C01] Digital Forensics Process, Legal & Evidence",
    "question": "Williamson is a forensic investigator. While investigating a case of data breach at a company, he is maintaining a document that records details such as the forensic processes applied on the collected evidence, particulars of people handling it, the dates and times when it is being handled. and the place of storage of the evidence. What do you call thịs document?",
    "images": [],
    "options": {
      "A": "Authortzation form",
      "B": "Log book",
      "C": "Consent form",
      "D": "Chain of custody"
    },
    "answer": "D",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 385,
    "originalNum": 11,
    "chapter": "CHFI",
    "topic": "[CHFI-C01] Digital Forensics Process, Legal & Evidence",
    "question": "What is the first step taken in an investigation for laboratory forensic staff members?",
    "images": [],
    "options": {
      "A": "Packaging the electronic evidence",
      "B": "Securing and evaluating the electronic crime scene",
      "C": "Conducting preliminary interviews",
      "D": "Transporting the electronic evidence"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 386,
    "originalNum": 12,
    "chapter": "CHFI",
    "topic": "[CHFI-C01] Digital Forensics Process, Legal & Evidence",
    "question": "Smith, a network administrator with a large MNC, was the first to arrive at a suspected crime scene involving criminal use of compromised computers. What should be his first response while maintaining the integrity of evidence?",
    "images": [],
    "options": {
      "A": "Record the system state by taking photographs of physical system and the display",
      "B": "Switch-off the systems and carry them to the laboratory",
      "C": "Open the systems, remove the hard disk and secure it",
      "D": "Perform data acquisition without disturbing the state of the systems"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 387,
    "originalNum": 13,
    "chapter": "CHFI",
    "topic": "[CHFI-C01] Digital Forensics Process, Legal & Evidence",
    "question": "A cybercriminal is attempting to remove evidence from a Windows computer. He deletes the file evidence 1.doc, sending it to Windows Recycle Bin. The cybercriminal then empties the Recycle Bin. After having been removed from the Recycle Bin, what will happen to the data?",
    "images": [],
    "options": {
      "A": "The data will be overwritten with zeroes",
      "B": "The data will be moved to new clusters in unallocated space",
      "C": "The data will become corrupted, making it unrecoverable",
      "D": "The data will remain in its original clusters until it is overwritten"
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 388,
    "originalNum": 14,
    "chapter": "CHFI",
    "topic": "[CHFI-C01] Digital Forensics Process, Legal & Evidence",
    "question": "Which of the following should a computer forensics lab used for investigations have?",
    "images": [],
    "options": {
      "A": "isolation",
      "B": "restricted access",
      "C": "open access",
      "D": "an entry log"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 389,
    "originalNum": 15,
    "chapter": "CHFI",
    "topic": "[CHFI-C01] Digital Forensics Process, Legal & Evidence",
    "question": "Rule 1002 of Federal Rules of Evidence (US) talks about",
    "images": [],
    "options": {
      "A": "Requirement of original",
      "B": "Admissibility of duplicates",
      "C": "Admissibility of other evidence of contents",
      "D": "Admissibility of original"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 390,
    "originalNum": 16,
    "chapter": "CHFI",
    "topic": "[CHFI-C01] Digital Forensics Process, Legal & Evidence",
    "question": "What must be obtained before an investigation is carried out at a location?",
    "images": [],
    "options": {
      "A": "Search warrant",
      "B": "Subpoena",
      "C": "Habeas corpus",
      "D": "Modus operandi"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 391,
    "originalNum": 17,
    "chapter": "CHFI",
    "topic": "[CHFI-C01] Digital Forensics Process, Legal & Evidence",
    "question": "\"In exceptional circumstances, where a person finds it necessary to access original data held on a computer or on storage media, that person must be competent to do so and be able to explain his/her actions and the impact of those actions on the evidence, in the court.\" Which ACPO principle states this?",
    "images": [],
    "options": {
      "A": "Principle 2",
      "B": "Principle 4",
      "C": "Principle 1",
      "D": "Principle 3"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 392,
    "originalNum": 18,
    "chapter": "CHFI",
    "topic": "[CHFI-C01] Digital Forensics Process, Legal & Evidence",
    "question": "You are working as an independent computer forensics investigator and received a call from a system administrator for a local school system requesting your assistance. One of the students at the local high school is suspected of downloading inappropriate images from the Internet to a PC in the computer lab. When you arrive at the school, the system administrator hands you a hard drive and tells you that he made a \"simple backup copy of the hard drive in the PC and put it on this drive and requests that you examine the drive for evidence of the suspected images. You inform him that a \"simple backup copy\" will not provide deleted files or recover file fragments. In this scenario, what type of copy do you need to make to ensure that the evidence found is complete and admissible in future proceedings?",
    "images": [],
    "options": {
      "A": "Robust copy",
      "B": "Bit-stream copy",
      "C": "Incremental backup copy",
      "D": "Full backup copy"
    },
    "answer": "B",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 393,
    "originalNum": 19,
    "chapter": "CHFI",
    "topic": "[CHFI-C02] Disk Acquisition, File Systems & Data Recovery",
    "question": "Which of the following describes the core process of \"Process Hollowing\"?",
    "images": [],
    "options": {
      "A": "Modifying the Import Address Table (IAT) of a legitimate process to point to malicious memory addresses.",
      "B": "Unmapping/unsharing the executable image of a suspended legitimate process and replacing its memory space with malicious payload code.",
      "C": "Writing malicious payload into the Global Atom Table to bypass Windows Defender.",
      "D": "Overwriting the master boot record to load malware before the OS kernel initializes."
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 394,
    "originalNum": 20,
    "chapter": "CHFI",
    "topic": "[CHFI-C02] Disk Acquisition, File Systems & Data Recovery",
    "question": "In forensics, __ are used to view stored or deleted data from both files and disk sectors.",
    "images": [],
    "options": {
      "A": "Hash algorithms",
      "B": "Hex editors",
      "C": "SIEM tools",
      "D": "Host interfaces"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 395,
    "originalNum": 21,
    "chapter": "CHFI",
    "topic": "[CHFI-C02] Disk Acquisition, File Systems & Data Recovery",
    "question": "Which component of a UEFI-based system is targeted by modern Bootkits to ensure execution before the Operating System kernel loads?",
    "images": [],
    "options": {
      "A": "Master Boot Record (MBR) Sector 0",
      "B": "EFI System Partition (ESP) / NVRAM variables",
      "C": "Volume Boot Record (VBR)",
      "D": "System Volume Information folder"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 396,
    "originalNum": 22,
    "chapter": "CHFI",
    "topic": "[CHFI-C02] Disk Acquisition, File Systems & Data Recovery",
    "question": "Which of the following is a list of recently used programs or opened files?",
    "images": [],
    "options": {
      "A": "Most Recently Used (MRU)",
      "B": "Recently Used Programs (RUP)",
      "C": "Master File Table (MFT)",
      "D": "GUID Partition Table (GPT)"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 397,
    "originalNum": 23,
    "chapter": "CHFI",
    "topic": "[CHFI-C02] Disk Acquisition, File Systems & Data Recovery",
    "question": "Which Windows database format (.sdb) is used by Application Compatibility Shims, which attackers can abuse to achieve persistent execution upon application startup?",
    "images": [],
    "options": {
      "A": "Custom Shim Database (sdbinst.exe)",
      "B": "Master Boot Record (MBR.sdb)",
      "C": "Volume Shadow Copy Database (VSS.sdb)",
      "D": "Registry Hive File (NTUSER.SDB)"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 398,
    "originalNum": 24,
    "chapter": "CHFI",
    "topic": "[CHFI-C02] Disk Acquisition, File Systems & Data Recovery",
    "question": "Storage location of Recycle Bin for NTFS file systems (Windows Vista and later) is located at:",
    "images": [],
    "options": {
      "A": "Drive:\\$Recycle.Bin",
      "B": "Drive:\\REYCLED",
      "C": "Drive:\\RECYCLER",
      "D": "Drive:\\RECYCLE.BIN"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 399,
    "originalNum": 25,
    "chapter": "CHFI",
    "topic": "[CHFI-C02] Disk Acquisition, File Systems & Data Recovery",
    "question": "Atom Bombing relies on which Windows mechanism to inject and execute malicious code in a target process?",
    "images": [],
    "options": {
      "A": "Windows Hooking mechanism via SetWindowsHookEx",
      "B": "Global Atom Tables combined with Asynchronous Procedure Calls (APC)",
      "C": "Transactional NTFS (TxF)",
      "D": "Direct Kernel Object Manipulation (DKOM)"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 400,
    "originalNum": 26,
    "chapter": "CHFI",
    "topic": "[CHFI-C02] Disk Acquisition, File Systems & Data Recovery",
    "question": "Where does Encase search to recover NTFS files and folders?",
    "images": [],
    "options": {
      "A": "MBR",
      "B": "MFT",
      "C": "Slack space",
      "D": "HAL"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 401,
    "originalNum": 27,
    "chapter": "CHFI",
    "topic": "[CHFI-C02] Disk Acquisition, File Systems & Data Recovery",
    "question": "Mark works for a government agency as a cyber-forensic investigator. He has been given the task of restoring data from a hard drive. The partition of the hard drive was deleted by a disgruntled employee in order to hide their nefarious actions. What tool should Mark use to restore the data?",
    "images": [],
    "options": {
      "A": "Diskmon",
      "B": "Diskview",
      "C": "EFSDump",
      "D": "R-Studio"
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 402,
    "originalNum": 28,
    "chapter": "CHFI",
    "topic": "[CHFI-C02] Disk Acquisition, File Systems & Data Recovery",
    "question": "Annie is searching for certain deleted files on a system running Windows XP OS. Where will she find the files if they were not completely deleted from the system?",
    "images": [],
    "options": {
      "A": "C:\\$Recycle Bin",
      "B": "C:\\RECYCLER",
      "C": "C:\\$Recycled.Bin",
      "D": "C:\\$SRECYCLER"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 403,
    "originalNum": 29,
    "chapter": "CHFI",
    "topic": "[CHFI-C02] Disk Acquisition, File Systems & Data Recovery",
    "question": "Hard disk data addressing is a method of allotting addresses to each _______ of data on a hard disk.",
    "images": [],
    "options": {
      "A": "Physical block",
      "B": "Operating system block",
      "C": "Hard disk block",
      "D": "Logical block"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 404,
    "originalNum": 30,
    "chapter": "CHFI",
    "topic": "[CHFI-C02] Disk Acquisition, File Systems & Data Recovery",
    "question": "Which API function is used in APC (Asynchronous Procedure Call) Injection to queue a malicious payload execution to a thread's APC queue?",
    "images": [],
    "options": {
      "A": "CreateRemoteThread",
      "B": "QueueUserAPC",
      "C": "SetThreadContext",
      "D": "NtmMapViewOfSection"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 405,
    "originalNum": 31,
    "chapter": "CHFI",
    "topic": "[CHFI-C02] Disk Acquisition, File Systems & Data Recovery",
    "question": "Donald made an OS disk snapshot of a compromised Azure VM under a resource group being used by the affected company as a part of forensic analysis process. He then created a vhd file out of the snapshot and stored it in a file share and as a page blob as backup in a storage account under different region. What is the next thing he should do as a security measure?",
    "images": [],
    "options": {
      "A": "Delete the OS disk of the affected VM altogether",
      "B": "Create another VM by using the snapshot",
      "C": "Recommend changing the access policies followed by the company",
      "D": "Delete the snapshot from the source resource group"
    },
    "answer": "D",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 406,
    "originalNum": 32,
    "chapter": "CHFI",
    "topic": "[CHFI-C02] Disk Acquisition, File Systems & Data Recovery",
    "question": "Which legitimate Windows utility is abused by Mustang Panda to execute malicious C# code embedded within .csproj files?",
    "images": [],
    "options": {
      "A": "PowerShell",
      "B": "MSBuild",
      "C": "WMI (Windows Management Instrumentation)",
      "D": "Task Scheduler"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 407,
    "originalNum": 33,
    "chapter": "CHFI",
    "topic": "[CHFI-C02] Disk Acquisition, File Systems & Data Recovery",
    "question": "What is the extension used by Windows OS for shortcut files present on the machine?",
    "images": [],
    "options": {
      "A": ".log",
      "B": ".dat",
      "C": ".pf",
      "D": ".Ink"
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 408,
    "originalNum": 34,
    "chapter": "CHFI",
    "topic": "[CHFI-C02] Disk Acquisition, File Systems & Data Recovery",
    "question": "Which of the following commands shows you the names of all open shared files on a server and the number of file locks on each file?",
    "images": [],
    "options": {
      "A": "Net config",
      "B": "Net file",
      "C": "Net share",
      "D": "Net sessions"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 409,
    "originalNum": 35,
    "chapter": "CHFI",
    "topic": "[CHFI-C03] Windows, Linux & macOS System Forensics",
    "question": "Which Registry key path is most frequently targeted by malware to achieve persistence for the current user upon login?",
    "images": [],
    "options": {
      "A": "HKLM\\SYSTEM\\CurrentControlSet\\Services",
      "B": "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Run",
      "C": "HKLM\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Winlogon",
      "D": "HKCU\\Environment"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 410,
    "originalNum": 36,
    "chapter": "CHFI",
    "topic": "[CHFI-C03] Windows, Linux & macOS System Forensics",
    "question": "Which registry value under HKLM\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Winlogon is frequently altered by malware to execute malicious binaries alongside userinit.exe during the Windows logon process?",
    "images": [],
    "options": {
      "A": "Shell",
      "B": "Userinit",
      "C": "VMApplet",
      "D": "Taskman"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 411,
    "originalNum": 37,
    "chapter": "CHFI",
    "topic": "[CHFI-C03] Windows, Linux & macOS System Forensics",
    "question": "How does DLL Side-Loading differ from standard DLL Hijacking in terms of malware persistence and execution?",
    "images": [],
    "options": {
      "A": "DLL Side-Loading replaces system-protected DLLs in C:\\Windows\\System32.",
      "B": "DLL Side-Loading places a malicious DLL with a legitimate name into the same directory as a clean, signed executable that loads it.",
      "C": "DLL Side-Loading modifies the KnownDLLs registry key to force malicious DLL loading.",
      "D": "DLL Side-Loading injects code directly into running kernel drivers without touching the disk."
    },
    "answer": "B",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 412,
    "originalNum": 38,
    "chapter": "CHFI",
    "topic": "[CHFI-C03] Windows, Linux & macOS System Forensics",
    "question": "What is the main objective of Inline Hooking performed by advanced malware?",
    "images": [],
    "options": {
      "A": "To modify the function prologue in memory to redirect API execution to malicious code.",
      "B": "To create a new user account with administrative permissions upon system reboot.",
      "C": "To force the target process to load a malicious DLL upon startup using Registry keys.",
      "D": "To encrypt user files using ransomware routines."
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 413,
    "originalNum": 39,
    "chapter": "CHFI",
    "topic": "[CHFI-C03] Windows, Linux & macOS System Forensics",
    "question": "In COM (Component Object Model) Hijacking for persistence, which registry key under HKCU\\Software\\Classes\\CLSID\\{GUID} is typically manipulated to point to a malicious DLL?",
    "images": [],
    "options": {
      "A": "InProcServer32",
      "B": "Environment",
      "C": "ShellExecute",
      "D": "UserInit"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 414,
    "originalNum": 40,
    "chapter": "CHFI",
    "topic": "[CHFI-C03] Windows, Linux & macOS System Forensics",
    "question": "An attacker successfully gained access to a remote Windows system and plans to install persistent backdoors on it. Before that, to avoid getting detected in future, he wants to cover his tracks by disabling the last-accessed timestamps of the machine. What would he do to achieve this?",
    "images": [],
    "options": {
      "A": "Set the registry value of HKLM\\SYSTEM\\CurrentControlSet\\Control\\FileSystem\\NtfsDisableLastAccessUpdate to 0",
      "B": "Run the command fsutil behavior set disablelastaccess 0",
      "C": "Set the registry value of HKLM\\SYSTEM\\CurrentControlSet\\Control\\FileSystem\\NtfsDisableLastAccessUpdate to 1",
      "D": "Run the command fsutil behavior set enablelastaccess 0"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 415,
    "originalNum": 41,
    "chapter": "CHFI",
    "topic": "[CHFI-C03] Windows, Linux & macOS System Forensics",
    "question": "Which API function is typically used by malware to allocate a new memory region inside a remote target process during a standard DLL Injection attack?",
    "images": [],
    "options": {
      "A": "VirtualAlloc",
      "B": "VirtualAllocEx",
      "C": "HeapAlloc",
      "D": "WriteProcessMemory"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 416,
    "originalNum": 42,
    "chapter": "CHFI",
    "topic": "[CHFI-C03] Windows, Linux & macOS System Forensics",
    "question": "In Sysinternals Process Explorer, what indicator strongly suggests that a running process may have been targeted by DLL or code injection?",
    "images": [],
    "options": {
      "A": "The process is running under the SYSTEM account.",
      "B": "The process contains memory regions marked as executable and writable (RWX) without a corresponding image file mapped on disk.",
      "C": "The process has high CPU utilization.",
      "D": "The process has a parent PID belonging to services.exe."
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 417,
    "originalNum": 43,
    "chapter": "CHFI",
    "topic": "[CHFI-C03] Windows, Linux & macOS System Forensics",
    "question": "Which registry key allows a DLL to be injected into every GUI application that links against User32.dll when LoadAppInit_DLLs is set to 1?",
    "images": [],
    "options": {
      "A": "AppInit_DLLs",
      "B": "AppCertDLLs",
      "C": "KnownDLLs",
      "D": "Image File Execution Options"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 418,
    "originalNum": 44,
    "chapter": "CHFI",
    "topic": "[CHFI-C03] Windows, Linux & macOS System Forensics",
    "question": "After successfully decrypting the configuration data, what mechanism did newer versions of SignLoader malware use to call and execute shellcode (leveraging Windows APIs) to evade AV systems, hide the stack structure, and bypass behavior analysis-based systems?",
    "images": [],
    "options": {
      "A": "Execution using the Process Hollowing technique to replace the code of a legitimate process.",
      "B": "Execution via a callback function.",
      "C": "Execution by creating a Remote Thread in another process.",
      "D": "Execution via APC (Asynchronous Procedure Call) Injection into a running thread."
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 419,
    "originalNum": 45,
    "chapter": "CHFI",
    "topic": "[CHFI-C03] Windows, Linux & macOS System Forensics",
    "question": "Which list contains the most recent actions performed by a Windows User?",
    "images": [],
    "options": {
      "A": "MRU",
      "B": "Activity",
      "C": "Recents",
      "D": "Windows Error Log"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 420,
    "originalNum": 46,
    "chapter": "CHFI",
    "topic": "[CHFI-C03] Windows, Linux & macOS System Forensics",
    "question": "Which part of the Windows Registry contains the user's password file?",
    "images": [],
    "options": {
      "A": "HKEY_LOCAL_MACHINE",
      "B": "HKEY_CURRENT_CONFIGURATION",
      "C": "HKEY_USER",
      "D": "HKEY_CURRENT_USER"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 421,
    "originalNum": 47,
    "chapter": "CHFI",
    "topic": "[CHFI-C03] Windows, Linux & macOS System Forensics",
    "question": "To maintain persistence on a victim's machine, which Windows features does ToneShell primarily abuse?",
    "images": [],
    "options": {
      "A": "Boot Configuration Data (BCD)",
      "B": "Registry Run keys and Task Scheduler",
      "C": "WMI Event Subscriptions",
      "D": "Browser extensions"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 422,
    "originalNum": 48,
    "chapter": "CHFI",
    "topic": "[CHFI-C03] Windows, Linux & macOS System Forensics",
    "question": "Which location in the Windows File System executes embedded shortcuts automatically whenever any user logs in?",
    "images": [],
    "options": {
      "A": "%SystemRoot%\\System32\\drivers",
      "B": "%ProgramData%\\Microsoft\\Windows\\Start Menu\\Programs\\StartUp",
      "C": "%SystemRoot%\\Prefetch",
      "D": "%SystemRoot%\\Temp"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 423,
    "originalNum": 49,
    "chapter": "CHFI",
    "topic": "[CHFI-C03] Windows, Linux & macOS System Forensics",
    "question": "Where is the Amcache.hve file located on a Windows system, and what critical persistence-related forensic evidence does it store?",
    "images": [],
    "options": {
      "A": "C:\\Windows\\System32\\config\\Amcache.hve — stores event log records.",
      "B": "C:\\Windows\\appcompat\\Programs\\Amcache.hve — stores SHA-1 hashes, execution paths, and compilation timestamps of executed binaries.",
      "C": "C:\\Users\\Default\\Amcache.hve — stores internet browser history.",
      "D": "C:\\Windows\\Prefetch\\Amcache.hve — stores CPU execution counts and prefetch hashes."
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 424,
    "originalNum": 50,
    "chapter": "CHFI",
    "topic": "[CHFI-C03] Windows, Linux & macOS System Forensics",
    "question": "Which of the following registry components (cells) contains registry key information and includes offsets to other cells as well as the LastWrite time for the key?",
    "images": [],
    "options": {
      "A": "Value list cell",
      "B": "Value cell",
      "C": "Key cell",
      "D": "Security descriptor cell"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 425,
    "originalNum": 51,
    "chapter": "CHFI",
    "topic": "[CHFI-C04] Network, Web, Email & Malware Forensics",
    "question": "Cybercriminals sometimes use compromised computers to commit other crimes, which may involve using Computers or networks to spread malware or illegal informatlon. Which type of cybercrime stops users from using a device or network, or prevents a company from providing a software service to its customers?",
    "images": [],
    "options": {
      "A": "Phishing",
      "B": "Denial-of-Service (DoS) attack",
      "C": "Malware attack",
      "D": "Ransomware attack"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 426,
    "originalNum": 52,
    "chapter": "CHFI",
    "topic": "[CHFI-C04] Network, Web, Email & Malware Forensics",
    "question": "Brian has the job of analyzing malware for a software security company. Brian has setup a virtual environment that includes virtual machines running various versions of OSes. Additionally, Brian has setup separated virtual networks within this environment. The virtual environment does not connect to the company’s Intranet nor does it connect to the external Internet. With everything setup, Brian now received an executable file from client that has undergone a cyberattack. Brian ran the executable file in the virtual environment to see what it would do. What type of analysts did Brian perform?",
    "images": [],
    "options": {
      "A": "Dynamic malware analysis",
      "B": "Static OS analysts",
      "C": "Status malware analysis",
      "D": "Static malware analysis"
    },
    "answer": "A",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 427,
    "originalNum": 53,
    "chapter": "CHFI",
    "topic": "[CHFI-C04] Network, Web, Email & Malware Forensics",
    "question": "To complicate matters for security analysts, which technique did the SignLoader malware use to hide its main execution flow?",
    "images": [],
    "options": {
      "A": "Encrypting the entire flow using base64",
      "B": "Using an exception mechanism to hide the execution flow",
      "C": "Using Process Hollowing technique on web browsers",
      "D": "Encrypting the PE structure with RSA-2048"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 428,
    "originalNum": 54,
    "chapter": "CHFI",
    "topic": "[CHFI-C04] Network, Web, Email & Malware Forensics",
    "question": "In DLL Side-Loading attacks conducted by Mustang Panda, the execution chain typically involves three core files. Which of the following is NOT one of them?",
    "images": [],
    "options": {
      "A": "A legitimate executable (.exe) with a valid certificate",
      "B": "A malicious kernel driver (.sys)",
      "C": "A malicious dynamic-link library (.dll)",
      "D": "An encrypted payload/config file (.dat)"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 429,
    "originalNum": 55,
    "chapter": "CHFI",
    "topic": "[CHFI-C04] Network, Web, Email & Malware Forensics",
    "question": "An Investigator is examining a file to identlfy any potentially malicious content. To avoid code execution and still be able to uncover hidden indicators of compromise (QC), which type of examination should the investlgator perform:",
    "images": [],
    "options": {
      "A": "Threat hunting",
      "B": "Threat analysis",
      "C": "Static analysis",
      "D": "Dynamic analysis"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 430,
    "originalNum": 56,
    "chapter": "CHFI",
    "topic": "[CHFI-C04] Network, Web, Email & Malware Forensics",
    "question": "In which lot attack does the attacker use multiple forged identities to create a strong illusion of traffic congestion, affecting communication between neighboring nodes and networks?",
    "images": [],
    "options": {
      "A": "Replay attack",
      "B": "Jamming attack",
      "C": "Sybil attack",
      "D": "Blueborne attack"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 431,
    "originalNum": 57,
    "chapter": "CHFI",
    "topic": "[CHFI-C04] Network, Web, Email & Malware Forensics",
    "question": "You are the incident response manager at a regional bank. While performing routine auditing of web application logs, you find several attempted login submissions that contain the following strings: <SCRIPT type=\"text/javascript\"> var adr = '../evil.php?cakemonster='+escape(document.cookie): </SCRIPT> What kind of attack has occurred?",
    "images": [],
    "options": {
      "A": "Cross-site scripting",
      "B": "Buffer overflow",
      "C": "Cross-site request forgery",
      "D": "SQL injection"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 432,
    "originalNum": 58,
    "chapter": "CHFI",
    "topic": "[CHFI-C04] Network, Web, Email & Malware Forensics",
    "question": "Which centralized administration tool did the attack group exploit to distribute and execute remote malware without leaving any files on the victim's machine?",
    "images": [],
    "options": {
      "A": "PsExec",
      "B": "SMBExec (SmbExec/ScExec)",
      "C": "WMIExec",
      "D": "DCOM"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 433,
    "originalNum": 59,
    "chapter": "CHFI",
    "topic": "[CHFI-C04] Network, Web, Email & Malware Forensics",
    "question": "Which organization's fake certificate file did the attacker install on the victim's computer to make the malware file appear to have a valid digital signature?",
    "images": [],
    "options": {
      "A": "Google",
      "B": "Kaspersky",
      "C": "Apple",
      "D": "Microsoft (Microsoft Corporation MSFT Publisher)"
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 434,
    "originalNum": 60,
    "chapter": "CHFI",
    "topic": "[CHFI-C04] Network, Web, Email & Malware Forensics",
    "question": "One technique for hiding information is to change the file extension from the correct one to the one that might not be noticed by an investigator. For example. changing a jpg extension to a.doc extension so that a picture file appears to be a document. What can an investigator examine to verify that a file has the correct extension?",
    "images": [],
    "options": {
      "A": "The file took",
      "B": "The sector map",
      "C": "The file header",
      "D": "The file allocation table"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 435,
    "originalNum": 61,
    "chapter": "CHFI",
    "topic": "[CHFI-C04] Network, Web, Email & Malware Forensics",
    "question": "Which code obfuscation technique is utilized by Mustang Panda to transform conditional statements and loops into a complex infinite loop governed by a switch statement?",
    "images": [],
    "options": {
      "A": "Instruction substitution",
      "B": "Code virtualization",
      "C": "Control flow flattening (OLLVM)",
      "D": "Dead code insertion"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 436,
    "originalNum": 62,
    "chapter": "CHFI",
    "topic": "[CHFI-C04] Network, Web, Email & Malware Forensics",
    "question": "An investigator is analyzing a checkpoint firewall log and comes across symbols. What type of log is he looking at?",
    "images": [],
    "options": {
      "A": "Security event was monitored but not stopped",
      "B": "Malicious URL detected",
      "C": "An email marked as potential spam",
      "D": "Connection rejected"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 437,
    "originalNum": 63,
    "chapter": "CHFI",
    "topic": "[CHFI-C04] Network, Web, Email & Malware Forensics",
    "question": "Which of the following attacks allows an attacker to access restricted directories, including application source code, configuration, and critical system files, and then execute commands outside of the web server's root directory?",
    "images": [],
    "options": {
      "A": "Directory traversal",
      "B": "Unvalidated input",
      "C": "Parameter/Form tampering",
      "D": "Security misconfiguration"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 438,
    "originalNum": 64,
    "chapter": "CHFI",
    "topic": "[CHFI-C04] Network, Web, Email & Malware Forensics",
    "question": "Which of the following attacks refers to unintentional download of malicious software via the Internet? Here, an attacker exploits flaws in browser software to install malware merely by the user visiting the malicious website.",
    "images": [],
    "options": {
      "A": "Drive-by downloads",
      "B": "Malvertising",
      "C": "Phishing",
      "D": "Internet relay chats"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 439,
    "originalNum": 65,
    "chapter": "CHFI",
    "topic": "[CHFI-C04] Network, Web, Email & Malware Forensics",
    "question": "During dynamic forensic analysis, an investigator observes a malware modifying the registry key HKCU\\Software\\Classes\\CLSID{GUID}\\InprocServer32. What persistence mechanism is being utilized?",
    "images": [],
    "options": {
      "A": "DLL Search Order Hijacking",
      "B": "COM (Component Object Model) Hijacking",
      "C": "Service Principal Name (SPN) Spoofing",
      "D": "Application Shimming"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 440,
    "originalNum": 66,
    "chapter": "CHFI",
    "topic": "[CHFI-C04] Network, Web, Email & Malware Forensics",
    "question": "What is the primary initial access vector used by Mustang Panda to deliver files like LNK, SVG, and CHM?",
    "images": [],
    "options": {
      "A": "Spear-phishing emails containing disguised malicious attachments or shortcuts",
      "B": "Exploiting zero-day vulnerabilities in VPN gateways",
      "C": "Brute-forcing Remote Desktop Protocol (RDP) passwords",
      "D": "Malvertising on popular websites"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 441,
    "originalNum": 67,
    "chapter": "CHFI",
    "topic": "[CHFI-C05] Cloud, Mobile, IoT & Dark Web Forensics",
    "question": "Which cloud model allows an investigator to acquire the instance of a virtual machine and initiate the forensics examination process?",
    "images": [],
    "options": {
      "A": "PaaS model",
      "B": "IaaS model",
      "C": "SaaS model",
      "D": "SecaaS model"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 442,
    "originalNum": 68,
    "chapter": "CHFI",
    "topic": "[CHFI-C05] Cloud, Mobile, IoT & Dark Web Forensics",
    "question": "An International Mobile Equipment Identifier (IMEI) is a 15-digit number that indicates the manufacturer, model type, and country of approval for GSM devices. The first eight digits of an IMEI number, which provide information about the model and origin of the mobile device, are also known as:",
    "images": [],
    "options": {
      "A": "Type allocation code (TAC)",
      "B": "Integrated circuit code (ICC)",
      "C": "Manufacturer identification code (MIC)",
      "D": "Device origin code (DOC)"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 443,
    "originalNum": 69,
    "chapter": "CHFI",
    "topic": "[CHFI-C05] Cloud, Mobile, IoT & Dark Web Forensics",
    "question": "Cloud forensic investigations impose challenges related to multi-jurisdiction and multi-tenancy aspects. To have a better understanding of the roles and responsibilities between the cloud service provider (CSP) and the client, which document should the forensic investigator review?",
    "images": [],
    "options": {
      "A": "Service level agreement",
      "B": "Service level management",
      "C": "National and local regulation",
      "D": "Key performance indicator"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 444,
    "originalNum": 70,
    "chapter": "CHFI",
    "topic": "[CHFI-C05] Cloud, Mobile, IoT & Dark Web Forensics",
    "question": "In the digital forensics process, the \"Order of Volatility\" principle requires the investigator to prioritize collecting data from where first?",
    "images": [],
    "options": {
      "A": "Hard disk",
      "B": "CPU Cache and Registers",
      "C": "Operating system Temp files",
      "D": "Cloud storage"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 445,
    "originalNum": 71,
    "chapter": "CHFI",
    "topic": "[CHFI-C05] Cloud, Mobile, IoT & Dark Web Forensics",
    "question": "An investigator enters the command sqlcmd - WIN-CQQMK62867E -e -s,\"\" -E as part of collecting the primary data file and logs from a database. What does \"WIN-CQQMK62867E\" represent?",
    "images": [],
    "options": {
      "A": "Name of the SQL servers",
      "B": "OS of the system",
      "C": "Network credentials of the database",
      "D": "Name of the database"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 446,
    "originalNum": 72,
    "chapter": "CHFI",
    "topic": "[CHFI-C05] Cloud, Mobile, IoT & Dark Web Forensics",
    "question": "Consider a scenario where the perpetrator of a dark web crime has uninstalled Tor browser from their computer after committing the crime. The computer has been seized by law enforcement so they can investigate it for artifacts of Tor browser usage. Which of the following should the investigators examine to establish the use of Tor browser on the suspect machine?",
    "images": [],
    "options": {
      "A": "Prefetch files",
      "B": "Files in Recycle Bin",
      "C": "Swap files",
      "D": "Security logs"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 447,
    "originalNum": 73,
    "chapter": "CHFI",
    "topic": "[CHFI-C05] Cloud, Mobile, IoT & Dark Web Forensics",
    "question": "Netstat is a tool for collecting information regarding network connections. It provides a simple view of TCP and UDP connections, and their state and network traffic statistics. Which of the following commands shows you the TCP and UDP network connections, listening ports, and the identifiers?",
    "images": [],
    "options": {
      "A": "netstat - 5",
      "B": "netstat-r",
      "C": "netstat - b",
      "D": "netstat - ano"
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 448,
    "originalNum": 1,
    "chapter": "ECIH",
    "topic": "[ECIH-C01] IH&R Process, Preparation & Risk Assessment",
    "question": "(LO#06 – Recovery after Email Security Incidents) After resetting credentials and removing malicious mailbox rules, the team restores full mailbox access and closes the incident without configuring any additional monitoring for further suspicious rule creation or unusual login locations. This approach reflects an incomplete execution of:",
    "images": [],
    "options": {
      "A": "Detection, since the phishing email itself was never properly identified",
      "B": "Recovery, since ongoing monitoring after restoration is part of this stage",
      "C": "Preparation, since a phishing awareness policy should have prevented this incident",
      "D": "Containment, since the mailbox was never actually isolated during the incident"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 449,
    "originalNum": 2,
    "chapter": "ECIH",
    "topic": "[ECIH-C01] IH&R Process, Preparation & Risk Assessment",
    "question": "(LO#06 – Process of Recovery after Insider Attacks) After removing the malicious insider's access and any secondary accounts they had created, the team restores normal departmental operations without conducting any review of whether other current employees now need adjusted permissions as a result of the incident, and without implementing any additional monitoring of the systems and data the insider previously had access to. This approach reflects an incomplete execution of:",
    "images": [],
    "options": {
      "A": "Recovery, since reviewing residual access risk and monitoring previously affected systems are part of this stage",
      "B": "Detection, since the original insider activity was never actually identified by any control",
      "C": "Preparation, since an offboarding checklist should have prevented this incident entirely",
      "D": "Containment, since the insider's account was never actually disabled during the incident"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 450,
    "originalNum": 3,
    "chapter": "ECIH",
    "topic": "[ECIH-C01] IH&R Process, Preparation & Risk Assessment",
    "question": "While managing a sudden influx of security alerts, a lead handler begins the process of classifying each event based on its potential severity and the sensitivity of the systems involved. The handler then prioritizes these events to determine which requires immediate intervention. Which phase of the incident handling process is the lead handler performing?",
    "images": [],
    "options": {
      "A": "Incident Recording",
      "B": "Incident Triage",
      "C": "Incident Containment",
      "D": "Incident Eradication"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 451,
    "originalNum": 4,
    "chapter": "ECIH",
    "topic": "[ECIH-C01] IH&R Process, Preparation & Risk Assessment",
    "question": "Elizabeth, working for OBC organization as an incident responder, is assessing the risks facing the organizational security. During the assessment process, she calculates the probability of a threat source exploiting an existing system vulnerability. Identify the risk assessment step Elizabeth is currently in.",
    "images": [],
    "options": {
      "A": "Impact analysis",
      "B": "Vulnerability identification",
      "C": "System characterization",
      "D": "Likelihood analysis"
    },
    "answer": "D",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 452,
    "originalNum": 5,
    "chapter": "ECIH",
    "topic": "[ECIH-C01] IH&R Process, Preparation & Risk Assessment",
    "question": "Bob, an incident responder at CyberTech Solutions, is investigating a cybercrime attack that occurred in the client company. He acquired the evidence data, preserved it, and started performing analysis on the acquired evidentiary data to identify the source of the crime and the culprit behind the incident. Identify the forensic investigation phase in which Bob is currently in.",
    "images": [],
    "options": {
      "A": "Post-investigation phase",
      "B": "Pre-investigation phase",
      "C": "Vulnerability assessment phase",
      "D": "Investigation phase"
    },
    "answer": "D",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 453,
    "originalNum": 6,
    "chapter": "ECIH",
    "topic": "[ECIH-C01] IH&R Process, Preparation & Risk Assessment",
    "question": "Raven is a part of an IH&R team and was info med by her manager to handle and lead the removal of the root cause for an incident and to close all attack vectors to prevent similar incidents in the future. Raven notifies the service providers and developers of affected resources. Which of the following steps of the incident handling and response process does Raven need to implement to remove the root cause of the incident?",
    "images": [],
    "options": {
      "A": "Containment",
      "B": "Eradication",
      "C": "Incident triage",
      "D": "Evidence gathering and forensic analysis"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 454,
    "originalNum": 7,
    "chapter": "ECIH",
    "topic": "[ECIH-C01] IH&R Process, Preparation & Risk Assessment",
    "question": "The following steps describe the key activities in forensic readiness planning: 1. Train the staff to handle the incident and preserve the evidence 2. Create a special process for documenting the procedure 3. Identify the potential evidence required for an incident 4. Determine the source of the evidence 5. Establish a legal advisory board to guide the investigation process 6. Identify if the incident requires full or formal investigation 7. Establish a policy for securely handing and storing the collected evidence 8. Define a policy that determines the pathway to legally extract electronic evidence with minimal disruption Identify the correct sequence of steps involved in forensic readiness planning.",
    "images": [],
    "options": {
      "A": "2--3-->1->4->6->5-->7-->8",
      "B": "3-->4-->8->7->6->1-->2-->5",
      "C": "3-->1-->4->5->8->2-->6-->7",
      "D": "1--2-->3->4->5->6-->7-->8"
    },
    "answer": "B",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 455,
    "originalNum": 8,
    "chapter": "ECIH",
    "topic": "[ECIH-C01] IH&R Process, Preparation & Risk Assessment",
    "question": "During a recent incident, the team eradicated the malware and fully restored the affected system to production before creating any forensic image of the compromised disk. Several days later, legal counsel requests evidence to support a potential law enforcement referral, but no usable forensic artifacts remain. This outcome most directly illustrates the consequence of:",
    "images": [],
    "options": {
      "A": "Skipping the notification step before informing law enforcement of the incident",
      "B": "Bypassing evidence gathering and forensic analysis before eradication and recovery",
      "C": "Performing containment before triage had been completed on the incident",
      "D": "Failing to update the incident handling policy after the previous incident"
    },
    "answer": "B",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 456,
    "originalNum": 9,
    "chapter": "ECIH",
    "topic": "[ECIH-C01] IH&R Process, Preparation & Risk Assessment",
    "question": "Which of the following processes is referred to as an approach to respond to the security incidents that occur in an organization and enables the response team by ensuring that they know exactly what process to follow in case of security incidents?",
    "images": [],
    "options": {
      "A": "Vulnerability management",
      "B": "Risk assessment",
      "C": "Incident response orchestration",
      "D": "Threat assessment"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 457,
    "originalNum": 10,
    "chapter": "ECIH",
    "topic": "[ECIH-C01] IH&R Process, Preparation & Risk Assessment",
    "question": "Ikeo Corp. has hired an incident response team to assess the enterprise security. As a part of the incident handing and response process, the IR team is reviewing the current security policies implemented by the enterprise. The IR team finds out that employees of the organization do not have any restrictions on Internet access, which means that they are allowed to visit any site, download any application, and access a computer or a network from a remote location. Considering this as a main security threat, the IR team plans to change this policy as it can be easily exploited by the attackers. Identify the security policy that the IR team is planning to modify.",
    "images": [],
    "options": {
      "A": "Promiscuous pol cy",
      "B": "Prudent policy",
      "C": "Permissive policy",
      "D": "Paranoid policy"
    },
    "answer": "A",
    "difficulty": "Khó",
    "explanation": ""
  },
  {
    "id": 458,
    "originalNum": 11,
    "chapter": "ECIH",
    "topic": "[ECIH-C01] IH&R Process, Preparation & Risk Assessment",
    "question": "During a high-priority security event, the intake specialist is currently recording the exact details of the occurrence in the tracking system. The specialist then assigns the ticket to a specific handler based on their current availability and technical expertise. Which specific stage of the incident handling process is being described?",
    "images": [],
    "options": {
      "A": "Incident Triage",
      "B": "Incident Recording and Assignment",
      "C": "Incident Containment",
      "D": "Post-Incident Activities"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 459,
    "originalNum": 12,
    "chapter": "ECIH",
    "topic": "[ECIH-C01] IH&R Process, Preparation & Risk Assessment",
    "question": "(LO#01 – Understand the Handling of Endpoint Security Incidents) An organization applies its standard corporate laptop incident response playbook — including full remote wipe capability, EDR agent-based memory acquisition, and OS-level forensic imaging tools — to an incident involving a compromised industrial control system (ICS) controller on the factory floor, only to discover that the same techniques cannot be applied because the device runs specialized real-time firmware with no support for standard forensic tooling, and remotely wiping or rebooting it would halt a physical manufacturing process with potential safety implications. This outcome most directly illustrates why:",
    "images": [],
    "options": {
      "A": "Endpoint security incident handling must be tailored to the specific device category involved, since traditional IT response techniques do not transfer directly to specialized environments such as OT",
      "B": "Remote wipe and EDR-based forensic tooling should always be deployed uniformly across every type of endpoint regardless of its function",
      "C": "Industrial control systems are inherently immune to compromise and therefore do not require any incident response planning",
      "D": "Corporate laptop incident response playbooks are entirely obsolete and should never be used for any type of endpoint"
    },
    "answer": "A",
    "difficulty": "Khó",
    "explanation": ""
  },
  {
    "id": 460,
    "originalNum": 13,
    "chapter": "ECIH",
    "topic": "[ECIH-C01] IH&R Process, Preparation & Risk Assessment",
    "question": "During the identification phase of a risk assessment, a security lead is documenting a person or entity responsible for recent unauthorized attempts to access the DMZ. The lead notes that these entities have the potential to impact the organization's security posture significantly. What is the correct term for these entities?",
    "images": [],
    "options": {
      "A": "Host Threats",
      "B": "Access Actors",
      "C": "Threat Actors",
      "D": "Infiltration Actors"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 461,
    "originalNum": 14,
    "chapter": "ECIH",
    "topic": "[ECIH-C01] IH&R Process, Preparation & Risk Assessment",
    "question": "An organization suffers significant delays during a ransomware event because employees were unsure who had authority to disconnect production systems from the network, and several individuals took conflicting actions before the designated incident manager was even notified. This breakdown primarily reflects a gap in the organization's:",
    "images": [],
    "options": {
      "A": "Vulnerability management program, since patching would have prevented the ransomware",
      "B": "Business continuity plan, since it defines long-term recovery timelines",
      "C": "Data classification scheme, since it determines which data requires encryption",
      "D": "Incident handling and response policy, which should define roles, authority, and escalation"
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 462,
    "originalNum": 15,
    "chapter": "ECIH",
    "topic": "[ECIH-C01] IH&R Process, Preparation & Risk Assessment",
    "question": "Qual Tech Solutions is a leading security services enterprise. Dickson, who works as an incident responder with this firm, is performing a vulnerability assessment to identify the security problems in the network by using automated tools for identifying the hosts, services, and vulnerabilities in the enterprise network. In the above scenario, which of the following types of vulnerability assessment is Dickson performing?",
    "images": [],
    "options": {
      "A": "External assessment",
      "B": "Passive assessment",
      "C": "Active assessment",
      "D": "Internal assessment"
    },
    "answer": "C",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 463,
    "originalNum": 16,
    "chapter": "ECIH",
    "topic": "[ECIH-C01] IH&R Process, Preparation & Risk Assessment",
    "question": "________ is the probability of a threat agent exploiting a vulnerability and the associated impact. (Note: Remember that a threat agent is defined as an entity that can exploit a vulnerability, and vulnerability is defined as a weakness or a lack of countermeasures.)",
    "images": [],
    "options": {
      "A": "Risk policy",
      "B": "Attack",
      "C": "Risk",
      "D": "Incident"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 464,
    "originalNum": 17,
    "chapter": "ECIH",
    "topic": "[ECIH-C01] IH&R Process, Preparation & Risk Assessment",
    "question": "A forensic architect is reviewing the logs of a successful breach and attempts to synthesize the event into a standard attack formula. The architect identifies the attacker’s specific goal, the use of a custom-coded malware tool, and the exploitation of a buffer overflow in a legacy application. Which formula correctly represents this synthesis according to ECIH standards?",
    "images": [],
    "options": {
      "A": "Risk + Threat + Asset = Attack",
      "B": "Motive + Method + Vulnerability = Attacks",
      "C": "Vulnerability + Exploit + Motive = Breach",
      "D": "Threat Actor + Method + Risk = Incident"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 465,
    "originalNum": 18,
    "chapter": "ECIH",
    "topic": "[ECIH-C01] IH&R Process, Preparation & Risk Assessment",
    "question": "(LO#04 – Handling of OT-based Security Incidents: Eradication) After identifying the specific vulnerability that allowed unauthorized Modbus commands to be issued, the team learns that the affected controller runs firmware that has not been updated by the manufacturer in over eight years, the manufacturer no longer supports the product line, and no patch exists or will ever be released for the identified vulnerability. Given that the controller cannot realistically be replaced for several more years due to cost and integration constraints, the most realistic path toward reducing risk in this situation is to:",
    "images": [],
    "options": {
      "A": "Wait indefinitely for the manufacturer to eventually release a patch, since no other option exists",
      "B": "Accept the risk entirely and take no further action, since the vulnerability cannot technically be fixed",
      "C": "Immediately replace every similar legacy controller across the entire facility within the current fiscal quarter",
      "D": "Implement compensating controls, such as network segmentation and strict access restrictions, since the underlying vulnerability itself cannot be directly patched"
    },
    "answer": "D",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 466,
    "originalNum": 19,
    "chapter": "ECIH",
    "topic": "[ECIH-C01] IH&R Process, Preparation & Risk Assessment",
    "question": "James has been appointed as an incident handing and response (IH&R) team lead and was assigned to build an IH&R plan and his own team in the company. Identify the IH&R process step James is currently working on.",
    "images": [],
    "options": {
      "A": "Eradication",
      "B": "Notification",
      "C": "Preparation",
      "D": "Recovery"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 467,
    "originalNum": 20,
    "chapter": "ECIH",
    "topic": "[ECIH-C01] IH&R Process, Preparation & Risk Assessment",
    "question": "Rica works as an incident handler for an international company. As part of her role, she must review the present security policy implemented. Upon inspection, Rica finds that the policy is wide open, and only known dangerous services/attacks or behaviors are blocked. Which of the following is the current policy that Rica identified?",
    "images": [],
    "options": {
      "A": "Promiscuous policy",
      "B": "Paranoid policy",
      "C": "Permissive policy",
      "D": "Prudent policy"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 468,
    "originalNum": 21,
    "chapter": "ECIH",
    "topic": "[ECIH-C01] IH&R Process, Preparation & Risk Assessment",
    "question": "After removing malicious files, disabling unauthorized accounts, and patching the exploited vulnerability on an affected server, the team's next planned activity is to restore the server to the production network and closely monitor it for any signs of reinfection over the following days. This next planned activity corresponds primarily to:",
    "images": [],
    "options": {
      "A": "Eradication, since remaining malicious artifacts are still being actively removed",
      "B": "Containment, since the server is still considered a threat to the network",
      "C": "Recovery, since the system is being restored to normal, monitored operation",
      "D": "Notification, since stakeholders must be informed before the server returns online"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 469,
    "originalNum": 22,
    "chapter": "ECIH",
    "topic": "[ECIH-C01] IH&R Process, Preparation & Risk Assessment",
    "question": "While investigating a network intrusion, a forensic analyst calculates the hash value for a specific suspicious binary found on multiple machines. This allows the analyst to identify and track the same file as it moves across the entire organizational network. What is this specific process called?",
    "images": [],
    "options": {
      "A": "File Fingerprinting",
      "B": "Data Triage",
      "C": "Incident Recording",
      "D": "Residual Risk Analysis"
    },
    "answer": "A",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 470,
    "originalNum": 23,
    "chapter": "ECIH",
    "topic": "[ECIH-C01] IH&R Process, Preparation & Risk Assessment",
    "question": "A Chief Information Security Officer (CISO) has deployed firewalls, EDR, and MFA to protect the corporate network. Despite these robust controls, the CISO acknowledges to the board that a small amount of risk remains that cannot be fully eliminated. What is the correct term for this remaining risk?",
    "images": [],
    "options": {
      "A": "Inherent Risk",
      "B": "Residual Risk",
      "C": "Threshold Risk",
      "D": "Inevitable Risk"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 471,
    "originalNum": 24,
    "chapter": "ECIH",
    "topic": "[ECIH-C01] IH&R Process, Preparation & Risk Assessment",
    "question": "Step 6 of the IH&R process explains that to gather evidence effectively, the organization must perform which of following?",
    "images": [],
    "options": {
      "A": "train employees in first responder services",
      "B": "enable login on all network devices and security systems",
      "C": "create and implement forensic readiness policy and procedures",
      "D": "All of these choices are correct."
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 472,
    "originalNum": 25,
    "chapter": "ECIH",
    "topic": "[ECIH-C01] IH&R Process, Preparation & Risk Assessment",
    "question": "(LO#08 – Handling of Network Security Incidents: Case Study) In a documented case, a company detected unusual internal scanning activity, blocked the source host's network access, and closed the incident the same day without determining how the host became compromised, without checking whether the scanning activity had already led to further compromise of other systems, and without reviewing logs from the days preceding detection. Reviewing this case, the most significant procedural gap was:",
    "images": [],
    "options": {
      "A": "Detecting the unusual scanning activity in the first place, which should not have occurred",
      "B": "Blocking the source host's network access, which was an unnecessary precaution",
      "C": "Taking any containment action before the incident was fully triaged",
      "D": "Closing the incident before determining root cause, scope, and further compromise"
    },
    "answer": "D",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 473,
    "originalNum": 26,
    "chapter": "ECIH",
    "topic": "[ECIH-C01] IH&R Process, Preparation & Risk Assessment",
    "question": "(LO#06 – Eradication of Malware Incidents) After removing the primary malware executable from an infected server, the team considers the eradication step complete without checking for any additional persistence mechanisms, such as scheduled tasks or registry run keys the malware may have created. This approach risks:",
    "images": [],
    "options": {
      "A": "Violating the chain of custody for any forensic evidence collected",
      "B": "Prematurely notifying stakeholders before the incident has been triaged",
      "C": "Skipping the containment step, since the host remains connected to the network",
      "D": "Leaving residual persistence mechanisms that could allow the malware to reappear"
    },
    "answer": "D",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 474,
    "originalNum": 27,
    "chapter": "ECIH",
    "topic": "[ECIH-C01] IH&R Process, Preparation & Risk Assessment",
    "question": "(LO#02 – Preparation for Handling Web Application Security Incidents) While responding to a large-scale web application attack that is being routed through a third-party content delivery network (CDN), the incident response team discovers that no one on staff has administrative access to the CDN's security console, no emergency contact procedure exists for reaching the CDN provider's support team outside of standard business hours, and no prior agreement specifies how quickly the provider is contractually obligated to respond to a security escalation. As a result, critical mitigation actions that only the CDN provider can perform are delayed by several hours during active exploitation. This gap is most directly a failure of:",
    "images": [],
    "options": {
      "A": "Preparation, since third-party access, escalation contacts, and response-time expectations should have been established in advance",
      "B": "Detection, since the CDN provider should have identified the malicious traffic pattern automatically",
      "C": "Containment, since the affected application should have been isolated from the internet entirely",
      "D": "Post-incident activity, since a lessons-learned report should have already addressed this gap"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 475,
    "originalNum": 28,
    "chapter": "ECIH",
    "topic": "[ECIH-C01] IH&R Process, Preparation & Risk Assessment",
    "question": "A firewall log shows a single blocked connection attempt from an unfamiliar external IP address targeting a closed port, with no further activity observed from that source over the following weeks and no impact confirmed on any asset. Under standard incident handling terminology, this occurrence is most accurately described, on its own, as a:",
    "images": [],
    "options": {
      "A": "Security incident, since any external contact from an unknown IP constitutes an incident by definition",
      "B": "Security event, an observable occurrence that does not by itself confirm harm or a violation of policy",
      "C": "Full-blown breach, since perimeter defenses were directly probed by an outsider",
      "D": "False positive that should be permanently excluded from all future log review"
    },
    "answer": "B",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 476,
    "originalNum": 29,
    "chapter": "ECIH",
    "topic": "[ECIH-C02] First Response, Evidence Collection & Forensics",
    "question": "Marley was asked by his incident handing and response (IH&R) team lead to collect volatile data such as system information and network information present in the registries, cache, and RAM of victim's system. Identify the data acquisition method Marley must employ to collect volatile data.",
    "images": [],
    "options": {
      "A": "Live data acquisition",
      "B": "Validate data acquisition",
      "C": "Remote data acquisition",
      "D": "Static data acquisition"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 477,
    "originalNum": 30,
    "chapter": "ECIH",
    "topic": "[ECIH-C02] First Response, Evidence Collection & Forensics",
    "question": "(LO#02 – Securing and Documenting the Crime Scene) A first responder secures a workstation and later hands it to a forensic examiner without completing any log noting the time of seizure, the responder's identity, or a description of the item's condition at that time. This omission primarily creates a gap in the:",
    "images": [],
    "options": {
      "A": "Chain of custody documentation for the seized item",
      "B": "Order of volatility followed during evidence collection",
      "C": "Malware analysis report describing the infection",
      "D": "Business continuity plan governing system recovery"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 478,
    "originalNum": 31,
    "chapter": "ECIH",
    "topic": "[ECIH-C02] First Response, Evidence Collection & Forensics",
    "question": "Farheen is an incident responder at reputed IT Firm based in Florida. Farheen was asked to investigate a recent cybercrime faced by the organization. As part of this process, she collected static data from a victim system. She used dd, a command line tool, to perform forensic duplication to obtain an NTFS image of the original disk. She created a sector-by-sector mirror imaging of the disk and saved the output image file as image.dd. Identify the static data collection process step performed by Farheen while collecting static data.",
    "images": [],
    "options": {
      "A": "Physical presentation",
      "B": "Administrative consideration",
      "C": "System preservation",
      "D": "Comparison"
    },
    "answer": "C",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 479,
    "originalNum": 32,
    "chapter": "ECIH",
    "topic": "[ECIH-C02] First Response, Evidence Collection & Forensics",
    "question": "(LO#01 – Concept of First Response) Multiple IT staff members arrive at a compromised server room at roughly the same time, each attempting to independently investigate different aspects of the incident by directly interacting with the same physical evidence. This uncoordinated approach primarily risks:",
    "images": [],
    "options": {
      "A": "Reducing the time required to restore the affected systems to normal operation",
      "B": "Improving the accuracy of the incident timeline through independent verification",
      "C": "Ensuring that different perspectives are captured for the final incident report",
      "D": "Contaminating the scene and compromising the integrity of evidence through uncontrolled access"
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 480,
    "originalNum": 33,
    "chapter": "ECIH",
    "topic": "[ECIH-C02] First Response, Evidence Collection & Forensics",
    "question": "What is one of the most common mistakes a first responder makes when dealing with a computer crime incident?",
    "images": [],
    "options": {
      "A": "leaving the computer turned on",
      "B": "None of these choices are correct.",
      "C": "shutting down the computer",
      "D": "collecting data while the computer is running"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 481,
    "originalNum": 34,
    "chapter": "ECIH",
    "topic": "[ECIH-C02] First Response, Evidence Collection & Forensics",
    "question": "(LO#01 – Concept of First Response) A first responder arrives at a workstation reported to be behaving abnormally and observes the screen displaying unusual pop-ups, while the machine remains powered on. Per the defined scope of the first responder role in this situation, the most appropriate action is to:",
    "images": [],
    "options": {
      "A": "Immediately begin full forensic analysis of the hard drive to identify the root cause",
      "B": "Document the visible state of the system and secure the scene before any technical action is taken",
      "C": "Uninstall the suspicious software directly from the desktop to stop the visible activity",
      "D": "Power off the system immediately to prevent any further malicious activity from occurring"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 482,
    "originalNum": 35,
    "chapter": "ECIH",
    "topic": "[ECIH-C02] First Response, Evidence Collection & Forensics",
    "question": "(LO#06 – Eradication of Malware Incidents) During eradication of a widespread malware infection, the team removes the malicious files and persistence mechanisms from every infected host, but does not patch the vulnerability that initially allowed the malware to gain a foothold. This omission most directly risks:",
    "images": [],
    "options": {
      "A": "Reinfection through the same exploited vulnerability in the near future",
      "B": "A violation of the order of volatility during evidence collection",
      "C": "An unnecessary delay in restoring normal business operations",
      "D": "A failure to properly document the scene before removing evidence"
    },
    "answer": "A",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 483,
    "originalNum": 36,
    "chapter": "ECIH",
    "topic": "[ECIH-C02] First Response, Evidence Collection & Forensics",
    "question": "LO#07 – Recovery after Malware Incidents) Before restoring a compromised database server from backup, the team specifically verifies that the chosen backup was created before the estimated time of initial compromise and confirms it does not contain the same malicious artifacts found on the live system. This verification step is critical primarily to avoid:",
    "images": [],
    "options": {
      "A": "Violating the documented chain of custody for the restored backup media",
      "B": "Reintroducing the same malware into the environment through a compromised backup",
      "C": "Missing the legally required deadline for notifying affected customers",
      "D": "Skipping the malware analysis step entirely during the eradication phase"
    },
    "answer": "B",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 484,
    "originalNum": 37,
    "chapter": "ECIH",
    "topic": "[ECIH-C02] First Response, Evidence Collection & Forensics",
    "question": "(LO#06 – Recovery after Web Application Security Incidents) After patching the exploited vulnerability and removing all identified malicious artifacts from the web application, the team restores the application to production and immediately closes the incident without configuring any heightened monitoring of the previously targeted endpoint, without validating the integrity of database records that may have been altered during the compromise, and without confirming that no additional backdoor accounts remain active. This approach reflects an incomplete execution of:",
    "images": [],
    "options": {
      "A": "Recovery, since validating data integrity and monitoring for recurrence are essential parts of this stage",
      "B": "Detection, since the original vulnerability was never actually identified by any control",
      "C": "Containment, since the application was never isolated at any point during the incident",
      "D": "Preparation, since a web application firewall should have been deployed before the incident occurred"
    },
    "answer": "A",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 485,
    "originalNum": 38,
    "chapter": "ECIH",
    "topic": "[ECIH-C02] First Response, Evidence Collection & Forensics",
    "question": "(LO#04 – Preserving, Packaging, and Transporting Evidence) A collected hard drive is packaged in a standard plastic bag and placed near other equipment in the transport vehicle without any protective anti-static or shock-resistant materials, and the vehicle's trunk reaches a high temperature during a multi-hour drive. This handling primarily risks:",
    "images": [],
    "options": {
      "A": "Breaking the chain of custody, since transport always requires a second witness present",
      "B": "Violating the order of volatility, since physical media should be collected last",
      "C": "Physically or electromagnetically damaging the media, compromising the integrity of the evidence",
      "D": "Invalidating the evidence solely due to the absence of a proper labeling scheme"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 486,
    "originalNum": 39,
    "chapter": "ECIH",
    "topic": "[ECIH-C02] First Response, Evidence Collection & Forensics",
    "question": "Which of the following terms refers to an organization's ability to make optimal use of digital evidence in a limited period of time and with minimal investigation costs?",
    "images": [],
    "options": {
      "A": "expert testimony",
      "B": "forensic readiness",
      "C": "data acquisition",
      "D": "first response"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 487,
    "originalNum": 40,
    "chapter": "ECIH",
    "topic": "[ECIH-C02] First Response, Evidence Collection & Forensics",
    "question": "(LO#03 – Detection of Network Security Incidents) An intrusion detection system flags a sudden sequence of connection attempts from a single internal host to hundreds of different internal IP addresses across multiple ports within a few minutes, a pattern never previously seen from that host. This pattern is most consistent with:",
    "images": [],
    "options": {
      "A": "Reconnaissance/port-scanning activity indicating a possible compromised internal host",
      "B": "A routine software update check performed automatically by every workstation",
      "C": "Normal backup traffic transferring data to a centralized backup server",
      "D": "A false positive generated by the intrusion detection system's signature database"
    },
    "answer": "A",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 488,
    "originalNum": 41,
    "chapter": "ECIH",
    "topic": "[ECIH-C02] First Response, Evidence Collection & Forensics",
    "question": "A forensic analyst is searching for permanent data stored on secondary storage devices to build a case against a suspect. The analyst focuses on evidence that will remain on the device even after the power is turned off. Which of the following is a source of non-volatile evidence?",
    "images": [],
    "options": {
      "A": "RAM",
      "B": "Cache",
      "C": "Hard Disk",
      "D": "Routing Table"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 489,
    "originalNum": 42,
    "chapter": "ECIH",
    "topic": "[ECIH-C02] First Response, Evidence Collection & Forensics",
    "question": "Before wiping and rebuilding a compromised server as part of eradication, the team creates a forensically sound image of the system and documents each transfer of that image between analysts. Performing this activity before eradication is important primarily because:",
    "images": [],
    "options": {
      "A": "Evidence needed for root-cause analysis or legal action may be destroyed once eradication begins",
      "B": "Forensic images are only considered valid if captured after the system has been fully cleaned",
      "C": "Chain of custody requirements only apply once a system has returned to production",
      "D": "Eradication procedures require a forensic image as a technical prerequisite in every case"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 490,
    "originalNum": 43,
    "chapter": "ECIH",
    "topic": "[ECIH-C02] First Response, Evidence Collection & Forensics",
    "question": "Rinni is an incident handler and she is performing memory dump analysis. Which of following tools she can use in order to perform a memory dump analysis?",
    "images": [],
    "options": {
      "A": "iNetSim",
      "B": "OllyDbg and IDA Pro",
      "C": "Proc mon and Process Explorer",
      "D": "Scylla and Olly DumpEx"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 491,
    "originalNum": 44,
    "chapter": "ECIH",
    "topic": "[ECIH-C02] First Response, Evidence Collection & Forensics",
    "question": "(LO#03 – Handling of IoT-based Security Incidents: Containment) A connected security camera on the corporate network is confirmed to be compromised and generating malicious traffic, but the manufacturer has not released a firmware update addressing the underlying vulnerability, and the device offers no built-in mechanism for the organization to directly remove malware from its firmware. Given these constraints, the most practical and immediately available containment action is to:",
    "images": [],
    "options": {
      "A": "Wait indefinitely for the manufacturer to release a firmware patch before taking any action",
      "B": "Physically destroy every similar camera model deployed across the organization immediately",
      "C": "Ignore the compromised device, since IoT devices are assumed to have no meaningful access to sensitive systems",
      "D": "Isolate the device onto a restricted network segment or VLAN with no access to other internal systems, limiting its ability to cause further harm"
    },
    "answer": "D",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 492,
    "originalNum": 45,
    "chapter": "ECIH",
    "topic": "[ECIH-C02] First Response, Evidence Collection & Forensics",
    "question": "After a recent email attack, Harry is analyzing the incident to obtain important information. While investigating the incident, he is trying to extract information such as sender identity, mail server, sender's IP address, location, etc. Which of the following tools should Harry use to perform this task?",
    "images": [],
    "options": {
      "A": "shARP",
      "B": "Yes ware",
      "C": "Clamwin",
      "D": "Logl"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 493,
    "originalNum": 46,
    "chapter": "ECIH",
    "topic": "[ECIH-C02] First Response, Evidence Collection & Forensics",
    "question": "Michael is an incident handler at CyberTech Solutions. He is performing detection and analysis of a cloud security incident. He is also analyzing the file systems, slack spaces, and metadata within the storage units to find hidden malware and evidence of malice. Identify the cloud security incident handled by Michael:",
    "images": [],
    "options": {
      "A": "Server-related incident",
      "B": "Storage-related incident",
      "C": "Application-related incident",
      "D": "Network-related incident"
    },
    "answer": "B",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 494,
    "originalNum": 47,
    "chapter": "ECIH",
    "topic": "[ECIH-C02] First Response, Evidence Collection & Forensics",
    "question": "A US Federal Agency network was the target of a DoS attack that prevented and impaired the normal authorized functionality of the networks. According to the agency's reporting timeframe guidelines, this incident should be reported within 2h of discovery/detection if the successful attack is still ongoing and the agency is unable to successfully mitigate the activity. Which incident category of US Federal Agency does this incident belong to?",
    "images": [],
    "options": {
      "A": "CAT 5",
      "B": "CAT 6",
      "C": "CAT 2",
      "D": "CAT 1"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 495,
    "originalNum": 48,
    "chapter": "ECIH",
    "topic": "[ECIH-C02] First Response, Evidence Collection & Forensics",
    "question": "A first responder arrives at a scene where a suspect computer is already turned off. The responder explains to the supervisor that any data residing in the system's temporary memory that was not saved to the disk before shutdown is likely lost. What is the status of this unsaved data?",
    "images": [],
    "options": {
      "A": "It is automatically encrypted by the OS.",
      "B": "It is moved to a hidden partition.",
      "C": "It can be lost permanently.",
      "D": "It is mirrored to the BIOS."
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 496,
    "originalNum": 49,
    "chapter": "ECIH",
    "topic": "[ECIH-C03] Malware & Ransomware Incident Handling",
    "question": "(LO#05 – Performing Malware Analysis) An analyst examines a suspicious executable's code, strings, and file structure without ever running the file, in order to identify indicators such as embedded URLs and suspicious API references. This approach is best described as:",
    "images": [],
    "options": {
      "A": "Dynamic analysis, since the file's real-time behavior is being directly observed",
      "B": "Behavioral containment, since the malware's spread is being actively limited",
      "C": "Static analysis, since the file is examined without being executed",
      "D": "Live forensics, since volatile memory of a running system is being captured"
    },
    "answer": "C",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 497,
    "originalNum": 50,
    "chapter": "ECIH",
    "topic": "[ECIH-C03] Malware & Ransomware Incident Handling",
    "question": "(LO#08 – Handling of Malware Incidents: Case Study) In a documented case, an organization detected unusual outbound traffic, immediately restored affected servers from the most recent backup to resume operations, and only afterward began analyzing a sample of the malware to determine how it had entered the network. Days later, the same malware reappeared on the restored servers. Reviewing this case, the most significant procedural failure was:",
    "images": [],
    "options": {
      "A": "Detecting the unusual outbound traffic in the first place, which should not have occurred",
      "B": "Performing malware analysis at any point during the incident response process",
      "C": "Restoring the servers before completing the initial detection step",
      "D": "Restoring systems before containment, eradication, and root-cause analysis were completed"
    },
    "answer": "D",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 498,
    "originalNum": 51,
    "chapter": "ECIH",
    "topic": "[ECIH-C03] Malware & Ransomware Incident Handling",
    "question": "A company’s servers are suddenly encrypted, and a message appears on the screen demanding a cryptocurrency payment to restore access. The IT team determines the malware has caused irreversible damage to the data accessibility unless the key is obtained. What type of malware is this?",
    "images": [],
    "options": {
      "A": "Trojan Horse",
      "B": "Ransomware",
      "C": "Rootkit",
      "D": "Backdoor"
    },
    "answer": "B",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 499,
    "originalNum": 52,
    "chapter": "ECIH",
    "topic": "[ECIH-C03] Malware & Ransomware Incident Handling",
    "question": "(LO#09 – Best Practices against Malware Incidents) An organization that experiences frequent malware incidents discovers that most infections originate from outdated software on endpoints that were not patched despite fixes being available for months, combined with users routinely operating with unnecessary administrative privileges. Based on recognized best practices for reducing malware risk, the most directly relevant improvements would be:",
    "images": [],
    "options": {
      "A": "Implementing timely patch management and enforcing least-privilege access for users",
      "B": "Increasing the frequency of full-disk forensic imaging on all endpoints",
      "C": "Expanding the incident response team's headcount without changing technical controls",
      "D": "Requiring every malware sample to undergo dynamic analysis before being deleted"
    },
    "answer": "A",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 500,
    "originalNum": 53,
    "chapter": "ECIH",
    "topic": "[ECIH-C03] Malware & Ransomware Incident Handling",
    "question": "XYZ Inc. was affected by a malware attack and James, being the incident handling and response (IH&R) team personnel handling the incident, found out that the root cause of the incident is a backdoor that has bypassed the security perimeter due to an existing vulnerability in the deployed firewall. James had contained the spread of the infection and removed the malware completely. Now the organization asked him to perform an incident impact assessment to identify the impact of the incident over the organization and he was also asked to prepare a detailed report of the incident. Which of the following stages in IH&R process is James working on?",
    "images": [],
    "options": {
      "A": "Notification",
      "B": "Post-incident activities",
      "C": "Eradication",
      "D": "Evidence gathering and forensics analysis"
    },
    "answer": "B",
    "difficulty": "Khó",
    "explanation": ""
  },
  {
    "id": 501,
    "originalNum": 54,
    "chapter": "ECIH",
    "topic": "[ECIH-C03] Malware & Ransomware Incident Handling",
    "question": "Terry is managing a web server that runs a PHP-based web service. An incident was reported to Terry, where users were not able to access the service. During the investigation, he discovered that the webserver was live and there were no alerts from the anti-malware system. However, in the Task Manager, he discovered a large number of php-cgi processes that were consuming up to ninety-nine percent of the CPU. What can Terry infer from the above observation?",
    "images": [],
    "options": {
      "A": "It indicates a DoS attack",
      "B": "It indicates an unauthorized access attack",
      "C": "It indicates a Trojan attack",
      "D": "It indicates a php-cgi injection attack"
    },
    "answer": "A",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 502,
    "originalNum": 55,
    "chapter": "ECIH",
    "topic": "[ECIH-C03] Malware & Ransomware Incident Handling",
    "question": "(LO#02 – Preparation Steps for Handling Insider Threats) Following an incident in which a departing employee retained access to internal systems for three weeks after their official termination date and used that access to download proprietary files, the organization discovers it has no documented offboarding checklist specifying who is responsible for disabling accounts, no automated process linking HR termination records to IT account deactivation, and no routine review of access logs for recently departed employees. This gap most directly reflects a failure in:",
    "images": [],
    "options": {
      "A": "Detection, since the downloaded files should have triggered an automated data-loss-prevention alert",
      "B": "Containment, since the employee's access should have been revoked the moment the download began",
      "C": "Eradication, since any malware associated with the download has not yet been removed",
      "D": "Preparation, since offboarding procedures and automated account deactivation should have been established in advance"
    },
    "answer": "D",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 503,
    "originalNum": 56,
    "chapter": "ECIH",
    "topic": "[ECIH-C03] Malware & Ransomware Incident Handling",
    "question": "LO#05 – Eradication of Email Security Incidents) Investigation confirms that an employee's email credentials were successfully harvested through a phishing page and used to access the mailbox. The malicious forwarding rule and any malicious emails are removed, but the employee continues using the same password afterward, since \"the malicious rule has already been deleted.\" This decision overlooks the fact that eradication in a credential-theft scenario also requires:",
    "images": [],
    "options": {
      "A": "Notifying regulators immediately, regardless of whether personal data was exposed",
      "B": "Performing dynamic analysis on the phishing page's underlying source code",
      "C": "Disabling the employee's mailbox permanently rather than restoring access",
      "D": "Resetting the compromised credentials and revoking any active sessions established by the attacker"
    },
    "answer": "D",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 504,
    "originalNum": 57,
    "chapter": "ECIH",
    "topic": "[ECIH-C03] Malware & Ransomware Incident Handling",
    "question": "(LO#06 – Handling of Denial-of-Service Incidents) A web application becomes unreachable after receiving a massive volume of requests from thousands of distinct source IPs simultaneously, overwhelming available server resources. Removing malware or patching application vulnerabilities would have limited effect here, since the underlying issue is primarily one of overwhelming resource consumption. The most directly relevant mitigation approach for this type of incident is:",
    "images": [],
    "options": {
      "A": "Performing static analysis on the web application's source code for hidden malware",
      "B": "Resetting user credentials for every account registered on the application",
      "C": "Engaging upstream traffic filtering/scrubbing and rate-limiting to absorb or block excess requests",
      "D": "Restoring the web application from a backup taken before the traffic spike began"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 505,
    "originalNum": 58,
    "chapter": "ECIH",
    "topic": "[ECIH-C03] Malware & Ransomware Incident Handling",
    "question": "Alexa downloaded a movie file. However, upon execution, it unleashed a dangerous program that sent Alexa's credit-card information to an attacker. What is this malicious program masked as a movie file?",
    "images": [],
    "options": {
      "A": "Backdoor",
      "B": "Trojan horse",
      "C": "Ransom ware",
      "D": "Rootkit"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 506,
    "originalNum": 59,
    "chapter": "ECIH",
    "topic": "[ECIH-C03] Malware & Ransomware Incident Handling",
    "question": "To determine the exact impact of a new malware strain, a researcher executes the file within a sandbox. The researcher carefully observes real-time changes to the file system, registry entries, and network calls made by the program. Which technique is the researcher employing?",
    "images": [],
    "options": {
      "A": "Static Analysis",
      "B": "Dynamic Analysis",
      "C": "Code Disassembling",
      "D": "File Fingerprinting"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 507,
    "originalNum": 60,
    "chapter": "ECIH",
    "topic": "[ECIH-C03] Malware & Ransomware Incident Handling",
    "question": "What is the name of the type of malicious software or malware designed to deny access to a computer system or data until money is paid?",
    "images": [],
    "options": {
      "A": "Adware",
      "B": "Spyware",
      "C": "Virus",
      "D": "Ransomware"
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 508,
    "originalNum": 61,
    "chapter": "ECIH",
    "topic": "[ECIH-C03] Malware & Ransomware Incident Handling",
    "question": "Attackers or insiders create a backdoor into a trusted network by installing an unsecured access point inside a firewall. They then use any software or hardware access point to perform an attack. Which of the following is this type of attack?",
    "images": [],
    "options": {
      "A": "Email infection",
      "B": "Malware attack",
      "C": "Rogue access point attack",
      "D": "Password-based attack"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 509,
    "originalNum": 62,
    "chapter": "ECIH",
    "topic": "[ECIH-C03] Malware & Ransomware Incident Handling",
    "question": "An incident responder is analyzing a piece of malware that uses advanced techniques to conceal its malicious code and intended purpose. The goal of the malware author was to make the code unreadable to security mechanisms and human analysts. What is the name of this specific malware component?",
    "images": [],
    "options": {
      "A": "Packer",
      "B": "Injector",
      "C": "Exploit",
      "D": "Obfuscator"
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 510,
    "originalNum": 63,
    "chapter": "ECIH",
    "topic": "[ECIH-C03] Malware & Ransomware Incident Handling",
    "question": "(LO#01 – Understand the Handling of Cloud Security Incidents) An attacker obtains a long-lived access key belonging to a developer's cloud account, apparently through a leaked configuration file mistakenly committed to a public code repository. Using this key from an entirely different geographic region than the developer normally operates from, the attacker enumerates and accesses multiple cloud resources, including databases and object storage, across several projects the developer's account has permissions to. No traditional network-based exploit, malware installation, or password-guessing attack against any login portal is involved at any point. This incident is most accurately understood as a(n):",
    "images": [],
    "options": {
      "A": "Identity and access management (IAM) compromise, where a leaked credential granted broad unauthorized cloud access",
      "B": "Distributed denial-of-service incident, since multiple cloud resources were accessed in a short period",
      "C": "Malware-based incident, since the attacker's activity spanned multiple projects and services",
      "D": "Physical security incident, since the attacker operated from a different geographic region"
    },
    "answer": "A",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 511,
    "originalNum": 64,
    "chapter": "ECIH",
    "topic": "[ECIH-C03] Malware & Ransomware Incident Handling",
    "question": "(LO#04 – Containment of Malware Incidents) To contain a fast-spreading worm, the team disables the entire corporate network, including systems in departments with no indication of infection, rather than isolating only the affected segment. While this stops the spread, it also halts all business operations organization-wide. This approach illustrates the importance of:",
    "images": [],
    "options": {
      "A": "Always prioritizing complete network shutdown over more targeted responses",
      "B": "Avoiding containment actions entirely until the malware family is identified",
      "C": "Performing eradication before any containment action is taken",
      "D": "Balancing containment effectiveness against unnecessary business impact through targeted scope"
    },
    "answer": "D",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 512,
    "originalNum": 65,
    "chapter": "ECIH",
    "topic": "[ECIH-C04] Network & DDoS Security Incidents",
    "question": "Bran is an incident handler who is assessing the network of the organization. He wants to detect ping sweep attempts on the network using Wire shark. Which of the following W re shark filters would Bran use to accomplish this task?",
    "images": [],
    "options": {
      "A": "icmp.type== 8",
      "B": "icmp.redir_gw",
      "C": "icmp.ident",
      "D": "icmp.seq"
    },
    "answer": "A",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 513,
    "originalNum": 66,
    "chapter": "ECIH",
    "topic": "[ECIH-C04] Network & DDoS Security Incidents",
    "question": "Sam, an employee from a multinational company, send se-mails to third-party organizations with a spoofed email address of his organization. How can you categorize this type of incident?",
    "images": [],
    "options": {
      "A": "Inappropriate usage incident",
      "B": "Network intrusion incident",
      "C": "Unauthorized access incident",
      "D": "Denial-of-service incident"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 514,
    "originalNum": 67,
    "chapter": "ECIH",
    "topic": "[ECIH-C04] Network & DDoS Security Incidents",
    "question": "ZYX company experienced a DoS/DDoS attack on their network. Upon investigating the incident, they concluded that the attack is an application-layer attack. Which of the following attacks did the attacker use?",
    "images": [],
    "options": {
      "A": "Slowloris attack",
      "B": "SYN flood attack",
      "C": "UDP flood attack",
      "D": "Ping of death"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 515,
    "originalNum": 68,
    "chapter": "ECIH",
    "topic": "[ECIH-C04] Network & DDoS Security Incidents",
    "question": "(LO#04 – Handling of Unauthorized Access Incidents) Investigation confirms that a former employee's account, which should have been disabled upon departure, was used to access internal systems for several weeks after their last day. Beyond disabling the account immediately, an essential next step specific to handling this unauthorized access incident is to:",
    "images": [],
    "options": {
      "A": "Reformat every workstation in the organization regardless of whether it was accessed",
      "B": "Notify all customers immediately, even before the scope of access is determined",
      "C": "Disable the organization's entire directory service until the review is complete",
      "D": "Review logs to determine the full scope of what the account accessed during that period"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 516,
    "originalNum": 69,
    "chapter": "ECIH",
    "topic": "[ECIH-C04] Network & DDoS Security Incidents",
    "question": "High resource utilization happens when attackers perform malicious attempts like DoS and DDoS attacks on the networks in order to overwhelm the network resources. Which indication may include the following sign?",
    "images": [],
    "options": {
      "A": "database logs showing attempts to access sensitive data",
      "B": "unauthorized access attempts to the important files",
      "C": "creation of new files or directories with unusual names",
      "D": "sudden increase in log messages of the operating system and application"
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 517,
    "originalNum": 70,
    "chapter": "ECIH",
    "topic": "[ECIH-C04] Network & DDoS Security Incidents",
    "question": "Eric works as an incident handler at Erinol software systems. He was assigned a task to protect the organization from any kind of DOS/DDoS attacks. Which of the following tools can be used by Eric to achieve his objective?",
    "images": [],
    "options": {
      "A": "Incapsula",
      "B": "Hydra",
      "C": "Wire shark",
      "D": "IDA"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 518,
    "originalNum": 71,
    "chapter": "ECIH",
    "topic": "[ECIH-C04] Network & DDoS Security Incidents",
    "question": "Otis is an incident handler working in the Delmont organization. Recently, the organization is facing several setbacks in the business and thereby its revenues are going down. Otis was asked to take charge and look into the matter. While auditing the enterprise security, he found the traces of an attack where proprietary information was stolen from the enterprise network and was passed on to their competitors. Which of the following information security incidents did the Delmont organization face?",
    "images": [],
    "options": {
      "A": "Unauthorized access",
      "B": "Network and resource abuses",
      "C": "Email-based abuse",
      "D": "Espionage"
    },
    "answer": "D",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 519,
    "originalNum": 72,
    "chapter": "ECIH",
    "topic": "[ECIH-C04] Network & DDoS Security Incidents",
    "question": "Riane's company recently had an incident that compromised critical files and sensitive information. As part of the IH&R team, what are the next steps Riane should do?",
    "images": [],
    "options": {
      "A": "shut down the system",
      "B": "disconnect the network",
      "C": "continue the operations to contain the attack",
      "D": "disconnect the network and shut down the system"
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 520,
    "originalNum": 73,
    "chapter": "ECIH",
    "topic": "[ECIH-C05] Web Application & Email Security Incidents",
    "question": "(LO#03 – Containment of Web Application Security Incidents) While a SQL injection attack against a specific search endpoint is actively in progress, taking the entire e-commerce web application offline would stop the attack immediately but would also halt all legitimate customer transactions during a major promotional sales event expected to generate significant revenue over the following 48 hours. Instead, the team deploys a targeted web application firewall rule that specifically blocks the malicious query patterns observed at that one endpoint, while leaving the rest of the application, including checkout and account functions, fully operational. This decision reflects the containment principle of:",
    "images": [],
    "options": {
      "A": "Achieving effective containment of the specific attack vector while minimizing unnecessary disruption to unaffected business functions",
      "B": "Prioritizing complete eradication of the vulnerability over any containment action",
      "C": "Avoiding all containment actions until a full forensic analysis of the database has been completed",
      "D": "Ensuring that containment always requires taking the entire application offline regardless of business impact"
    },
    "answer": "A",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 521,
    "originalNum": 74,
    "chapter": "ECIH",
    "topic": "[ECIH-C05] Web Application & Email Security Incidents",
    "question": "(LO#05 – Eradication of Web Application Security Incidents) After locating and deleting the malicious PHP web shell file from the uploads directory, the team considers the incident fully eradicated and restores the application to normal operation. Two days later, a new web shell with a different filename appears in the same directory, and investigation reveals that the underlying file-upload validation flaw that allowed any file type to be uploaded in the first place was never actually corrected. This recurrence most directly illustrates that effective eradication of a web application incident requires:",
    "images": [],
    "options": {
      "A": "Fixing the underlying vulnerability that allowed the malicious file to be uploaded, not merely removing the artifact",
      "B": "Restoring the application from a backup taken immediately before the second web shell was discovered",
      "C": "Notifying customers of the second incident before any technical investigation has been performed",
      "D": "Disabling the file-upload feature permanently as the only acceptable long-term solution"
    },
    "answer": "A",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 522,
    "originalNum": 75,
    "chapter": "ECIH",
    "topic": "[ECIH-C05] Web Application & Email Security Incidents",
    "question": "An attacker uncovered websites a target individual was frequently Suring. The attacker then tested those particular websites to identify possible vulnerabilities. After detecting vulnerabilities within a website, the attacker started injecting malicious script/code into the web application that would redirect the webpage and download the malware on to the victim's machine. After infecting the vulnerable web application, the attacker waited for the victim to access the infected web application. Identify the type of attack performed by the attacker.",
    "images": [],
    "options": {
      "A": "Watering hole",
      "B": "Cookie/Session poisoning",
      "C": "Obfuscation application",
      "D": "Directory traversal"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 523,
    "originalNum": 76,
    "chapter": "ECIH",
    "topic": "[ECIH-C05] Web Application & Email Security Incidents",
    "question": "(LO#01 – Understand the Handling of Web Application Incidents) A retail company's web server operating system is fully patched, its firewall rules are properly configured, and no network-layer anomalies are detected by the intrusion detection system. However, investigators discover that a customer was able to modify the price of an item in a shopping cart from $500 to $5 by directly manipulating a hidden form field before submission, and the checkout process accepted this modified value without any server-side revalidation of the actual price. Despite the underlying infrastructure being secure, this incident falls squarely within the scope of web application incident handling because the vulnerability exists specifically in:",
    "images": [],
    "options": {
      "A": "The operating system's patch level, which remains the primary determinant of web application risk",
      "B": "The network firewall's rule set, which failed to inspect the outbound checkout traffic",
      "C": "The application's business logic, which failed to independently validate critical data on the server side",
      "D": "The intrusion detection system's signature database, which should have flagged the price change"
    },
    "answer": "C",
    "difficulty": "Khó",
    "explanation": ""
  },
  {
    "id": 524,
    "originalNum": 77,
    "chapter": "ECIH",
    "topic": "[ECIH-C05] Web Application & Email Security Incidents",
    "question": "Clark, a professional hacker, successfully exploited the web application of a target organization by tampering the form and parameter values. In result, Clark gained access to the information assets of the organization. Identify the vulnerability in the web application exploited by the attacker.",
    "images": [],
    "options": {
      "A": "Security misconfiguration",
      "B": "Sensitive data exposure",
      "C": "SQL injection",
      "D": "Broken access control"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 525,
    "originalNum": 78,
    "chapter": "ECIH",
    "topic": "[ECIH-C05] Web Application & Email Security Incidents",
    "question": "(LO#03 – Detection of Web Application Security Incidents) While reviewing several weeks of web server access logs following a customer complaint about \"strange behavior\" on the login page, an analyst notices a recurring pattern in the query string of many requests: values such as admin'--, ' OR '1'='1, and UNION SELECT username, password FROM users-- appear repeatedly across hundreds of requests originating from a small number of source IP addresses, interspersed with occasional HTTP 500 error responses from the server. No other unusual activity, such as abnormal file uploads or unexpected outbound connections, is present",
    "images": [],
    "options": {
      "A": "A cross-site request forgery campaign attempting to perform unauthorized actions on behalf of logged-in users",
      "B": "A SQL injection campaign attempting to manipulate or extract data from the backend database through the login form",
      "C": "A denial-of-service campaign attempting to exhaust server resources through repeated login attempts",
      "D": "A misconfigured monitoring tool generating false alerts that mimic malicious query patterns"
    },
    "answer": "B",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 526,
    "originalNum": 79,
    "chapter": "ECIH",
    "topic": "[ECIH-C05] Web Application & Email Security Incidents",
    "question": "(LO#04 – Analysis of Web Application Security Incidents) Analysis of a specific request reveals that a logged-in user with account ID 1042 successfully retrieved another customer's private order history simply by changing the numeric order_id parameter in the URL from a value associated with their own account to a sequential value belonging to a different customer, without the application performing any check to confirm that the requested order actually belonged to the requesting user. No injection payloads, script tags, or malformed input were involved in the request at all. This technique is most accurately identified through analysis as:",
    "images": [],
    "options": {
      "A": "A SQL injection attack exploiting unsanitized input in the order_id parameter",
      "B": "A cross-site scripting attack exploiting the order history display page",
      "C": "A denial-of-service attack exploiting repeated requests to the order_id endpoint",
      "D": "An insecure direct object reference (IDOR) exploiting missing authorization checks on the parameter"
    },
    "answer": "D",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 527,
    "originalNum": 80,
    "chapter": "ECIH",
    "topic": "[ECIH-C05] Web Application & Email Security Incidents",
    "question": "(LO#03 – Detection of Web Application Security Incidents) An automated vulnerability scanning tool operated by the organization's own security team runs weekly against the production web application, generating log entries that closely resemble injection attempts, including payloads containing script tags and SQL syntax, from a known internal IP address during a documented maintenance window. A junior analyst initially escalates this activity as a critical incident based solely on the presence of these payload patterns in the logs. Upon further review, correlating the source IP, timing, and known scanning schedule reveals the activity to be entirely expected. This scenario primarily illustrates the importance of:",
    "images": [],
    "options": {
      "A": "Immediately eradicating the scanning tool from the network regardless of its origin",
      "B": "Treating every payload pattern containing script or SQL syntax as a confirmed incident without exception",
      "C": "Skipping detection entirely for any traffic originating from an internal IP address",
      "D": "Distinguishing genuine malicious activity from authorized or benign traffic before escalating an alert as a confirmed incident"
    },
    "answer": "D",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 528,
    "originalNum": 81,
    "chapter": "ECIH",
    "topic": "[ECIH-C05] Web Application & Email Security Incidents",
    "question": "Megan is a disgruntled employee who wants to take her companies secrets and send the data to competitors by using a steganography. Which type of attack would she be committing?",
    "images": [],
    "options": {
      "A": "SQL injection",
      "B": "DoS Attack",
      "C": "Insider Attack",
      "D": "Employee Attack"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 529,
    "originalNum": 82,
    "chapter": "ECIH",
    "topic": "[ECIH-C05] Web Application & Email Security Incidents",
    "question": "Heidi is a hacker who is trying to avoid detection by using Unicode, UTF-8, Base64, & URL encoding. What type of web application threat is she using?",
    "images": [],
    "options": {
      "A": "cookie snooping",
      "B": "directory traversal",
      "C": "DMZ protocol attacks",
      "D": "obfuscation application"
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 530,
    "originalNum": 83,
    "chapter": "ECIH",
    "topic": "[ECIH-C05] Web Application & Email Security Incidents",
    "question": "(LO#05 – Eradication of Web Application Security Incidents) Investigation determines that a server-side request forgery (SSRF) vulnerability in an image-processing feature was exploited to make the web application server query its cloud hosting provider's internal metadata service, successfully retrieving temporary cloud access credentials associated with the server's role. The development team patches the SSRF vulnerability by restricting which URLs the image-processing feature is permitted to request. Without any further action, the incident cannot be considered fully eradicated because:",
    "images": [],
    "options": {
      "A": "SSRF vulnerabilities can never be fully remediated through URL restriction alone under any circumstances",
      "B": "The image-processing feature must be permanently removed from the application regardless of the fix applied",
      "C": "Cloud metadata services are inherently insecure and cannot be protected through any technical control",
      "D": "The potentially exposed cloud credentials remain valid and usable until they are explicitly rotated or revoked"
    },
    "answer": "D",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 531,
    "originalNum": 84,
    "chapter": "ECIH",
    "topic": "[ECIH-C05] Web Application & Email Security Incidents",
    "question": "(LO#01 – Understand Email Security Incidents) An employee receives an email that appears to come from a known vendor, containing a link that, when clicked, redirects to a page nearly identical to the vendor's real login portal and requests the employee's credentials. No malicious file is attached, and no malware is installed on the device. This is most accurately categorized as a(n):",
    "images": [],
    "options": {
      "A": "Malware-based email incident, since the redirect triggers malicious code execution",
      "B": "Spam incident, since the email was unsolicited and sent in bulk",
      "C": "Phishing/credential-harvesting incident, since the goal is to trick the user into revealing credentials",
      "D": "Denial-of-service incident, since the fraudulent page consumes network bandwidth"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 532,
    "originalNum": 85,
    "chapter": "ECIH",
    "topic": "[ECIH-C05] Web Application & Email Security Incidents",
    "question": "(LO#05 – Eradication of Email Security Incidents) After removing the original phishing email from all affected mailboxes, the team considers the incident eradicated. Days later, sensitive messages continue to leak externally, and investigation reveals that the attacker had created a hidden auto-forwarding rule inside a compromised mailbox during the initial compromise. This oversight illustrates that eradication for email incidents must also include:",
    "images": [],
    "options": {
      "A": "Reinstalling the email server's operating system regardless of whether it was directly compromised",
      "B": "Notifying every customer in the organization's contact list about the incident",
      "C": "Reviewing and removing any malicious mailbox rules or persistence mechanisms the attacker created",
      "D": "Disabling the spam filter to allow easier detection of future phishing attempts"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 533,
    "originalNum": 86,
    "chapter": "ECIH",
    "topic": "[ECIH-C05] Web Application & Email Security Incidents",
    "question": "(LO#07 – Handling of Email Security Incidents: Case Study) In a documented case, a phishing email compromised a finance employee's mailbox; the team detected unusual login activity, immediately reset the employee's password, and closed the incident the same day without checking for forwarding rules, checking whether the compromised credentials were reused elsewhere, or reviewing what data may have been accessed during the compromise window. Reviewing this case, the most significant gap was:",
    "images": [],
    "options": {
      "A": "Detecting the unusual login activity in the first place, which should not have occurred",
      "B": "Resetting the employee's password, which was an unnecessary precaution",
      "C": "Failing to fully investigate the scope of access and persistence before closing the incident",
      "D": "Waiting too long before resetting the compromised employee's password"
    },
    "answer": "C",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 534,
    "originalNum": 87,
    "chapter": "ECIH",
    "topic": "[ECIH-C05] Web Application & Email Security Incidents",
    "question": "While analyzing a compromised web form, an investigator finds that the input fields are being used to send malicious commands directly to the backend database. The commands are designed to delete tables and modify user permissions. What is this specific attack called?",
    "images": [],
    "options": {
      "A": "XSS",
      "B": "SQL Injection",
      "C": "CSRF",
      "D": "Cookie Poisoning"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 535,
    "originalNum": 88,
    "chapter": "ECIH",
    "topic": "[ECIH-C05] Web Application & Email Security Incidents",
    "question": "(LO#07 – Handling of Web Application Security Incidents: Case Study) In another documented case, a company's incident response team discovered defaced content on their public-facing marketing website, immediately restored the site from a backup to remove the defacement and restore the company's public image within minutes, and considered the incident resolved once the original content reappeared. No analysis was performed to determine how the attacker gained the access needed to modify website content, no credentials or access keys used in the compromise were rotated, and no review was conducted of what other systems shared the same hosting environment or credentials. The defacement reappeared twice more over the following month using the same access. Reviewing this case, the most significant procedural failure was:",
    "images": [],
    "options": {
      "A": "Restoring the website from backup, which should never be performed during an active defacement incident",
      "B": "Restoring service without first determining and closing the access path the attacker used to modify the content",
      "C": "Prioritizing the company's public image over any other consideration during the incident",
      "D": "Failing to detect the defacement before it became publicly visible to website visitors"
    },
    "answer": "B",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 536,
    "originalNum": 89,
    "chapter": "ECIH",
    "topic": "[ECIH-C05] Web Application & Email Security Incidents",
    "question": "One of your coworkers just sent you an email. She wonders if it is real, a part of your phishing campaign, a real phishing attack, or a mistake. One of the things you want to know is where the email originated from. Where would you check in the email message to find that information?",
    "images": [],
    "options": {
      "A": "Email's received report",
      "B": "Inbox digest",
      "C": "The user's received report",
      "D": "Email headers"
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 537,
    "originalNum": 90,
    "chapter": "ECIH",
    "topic": "[ECIH-C05] Web Application & Email Security Incidents",
    "question": "(LO#04 – Analysis of Insider Threats) To determine the full extent of what a suspected malicious insider accessed and exfiltrated over a three-month period, an analyst cross-references the employee's file server access logs, data-loss-prevention alerts, USB device connection history, and outbound email attachment logs, correlating timestamps across all four sources to build a complete and defensible picture of exactly which files were accessed, copied, and transmitted outside the organization, and when each action occurred. This activity is best described as:",
    "images": [],
    "options": {
      "A": "Containment, since the employee's ability to access further files is being actively restricted during this review",
      "B": "Preparation, since data-loss-prevention tooling is being configured for future insider threat cases",
      "C": "Eradication, since the employee's access credentials are being permanently revoked during this review",
      "D": "Incident analysis, correlating evidence from multiple sources to establish the full scope of insider activity"
    },
    "answer": "D",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 538,
    "originalNum": 91,
    "chapter": "ECIH",
    "topic": "[ECIH-C05] Web Application & Email Security Incidents",
    "question": "An organization implemented an encoding technique to eradicate SQL injection attacks. In this technique, if a user submits a request using single-quote and some values, the encoding technique will convert it into numeric digits and letters ranging from \"a\" to \"f\". This prevents the user request from performing a SQL injection attempt on the web application. Identify the encoding technique used by the organization.",
    "images": [],
    "options": {
      "A": "Hex encoding",
      "B": "Base 64 encoding",
      "C": "URL encoding",
      "D": "Unicode encoding"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 539,
    "originalNum": 92,
    "chapter": "ECIH",
    "topic": "[ECIH-C05] Web Application & Email Security Incidents",
    "question": "Investigators determine that an attacker exploited a flaw in how a web application's search feature processed user input, allowing arbitrary commands to be executed on the underlying server, without exploiting any network protocol weakness or operating system vulnerability. This incident is most accurately categorized as a(n):",
    "images": [],
    "options": {
      "A": "Network-level security incident",
      "B": "Host-level security incident",
      "C": "Application-level security incident",
      "D": "Physical security incident"
    },
    "answer": "C",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 540,
    "originalNum": 93,
    "chapter": "ECIH",
    "topic": "[ECIH-C05] Web Application & Email Security Incidents",
    "question": "(LO#06 – Recovery after Web Application Security Incidents) To recover the affected e-commerce database following a confirmed SQL injection compromise, the team selects the most recent available database backup without first confirming exactly when the injection attacks began, and restores it directly into the production environment. Only after restoration does the team discover, through further log analysis, that the selected backup was created after the attacker had already modified several records, meaning the restored database still contains the attacker's changes. This outcome most directly illustrates the importance, during recovery, of:",
    "images": [],
    "options": {
      "A": "Restoring from the most recent backup available under all circumstances, regardless of timing",
      "B": "Skipping backup verification entirely, since restoration speed is always the primary recovery priority",
      "C": "Confirming that a backup predates the confirmed start of compromise before restoring it into production",
      "D": "Notifying customers of the incident before any backup restoration is attempted"
    },
    "answer": "C",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 541,
    "originalNum": 94,
    "chapter": "ECIH",
    "topic": "[ECIH-C06] Cloud, Endpoint & Insider Threat Incidents",
    "question": "(LO#01 – Understand the Handling of Insider Threats) A long-tenured employee, under significant financial pressure and recently passed over for a promotion, begins systematically downloading large volumes of proprietary customer data to a personal cloud storage account over several weeks, carefully timing the downloads to avoid triggering existing data-loss-prevention thresholds, and later attempts to sell portions of this data to a competitor. Based on the intent and behavior described, this is most accurately classified as a(n):",
    "images": [],
    "options": {
      "A": "Compromised insider threat, since the employee's credentials were stolen and used by an external attacker",
      "B": "Negligent insider threat, since the employee accidentally exposed data without malicious intent",
      "C": "Malicious insider threat, since the employee deliberately and knowingly exfiltrated data for personal gain",
      "D": "Third-party/vendor insider threat, since the activity originated from outside the organization's own workforce"
    },
    "answer": "C",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 542,
    "originalNum": 95,
    "chapter": "ECIH",
    "topic": "[ECIH-C06] Cloud, Endpoint & Insider Threat Incidents",
    "question": "(LO#02 – Steps Involved in Handling Cloud Security Incidents) After confirming that a compromised IAM credential is currently being used by an attacker to access cloud resources, the incident response team's most urgent next action, before performing any deeper investigation into what data may have been accessed, is to:",
    "images": [],
    "options": {
      "A": "Immediately delete all cloud resources associated with the affected account to prevent further access",
      "B": "Wait until a full forensic timeline has been reconstructed before taking any containment action",
      "C": "Notify all customers of a potential data breach before the scope of access has been determined",
      "D": "Revoke or disable the compromised credential and any active sessions to immediately cut off the attacker's access"
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 543,
    "originalNum": 96,
    "chapter": "ECIH",
    "topic": "[ECIH-C06] Cloud, Endpoint & Insider Threat Incidents",
    "question": "A global technology firm operates in twenty different countries and decides to implement a security model where each regional office has its own dedicated incident response team. This allows for faster response times and better alignment with local laws and languages. Which team model does this represent?",
    "images": [],
    "options": {
      "A": "Centralized Incident Response Team",
      "B": "Distributed Incident Response Team",
      "C": "Outsourced Incident Response Team",
      "D": "Virtual Incident Response Team"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 544,
    "originalNum": 97,
    "chapter": "ECIH",
    "topic": "[ECIH-C06] Cloud, Endpoint & Insider Threat Incidents",
    "question": "(LO#05 – Eradication of Insider Threats) After confirming and disabling the malicious insider's primary user account, the team considers the incident eradicated. Weeks later, investigators discover that the same individual had, prior to being discovered, created a secondary service account with broad permissions and shared their primary account's password with a personal external email address stored in a password manager, either of which could still provide continued access to organizational systems. This oversight illustrates that eradication of an insider threat incident must also include:",
    "images": [],
    "options": {
      "A": "Restoring all affected systems from backup regardless of whether they were actually accessed",
      "B": "Notifying all customers of the incident before any technical investigation has been completed",
      "C": "Identifying and removing all secondary accounts, shared credentials, or other persistence mechanisms the insider created",
      "D": "Permanently disabling the department's shared file server rather than any specific account"
    },
    "answer": "C",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 545,
    "originalNum": 98,
    "chapter": "ECIH",
    "topic": "[ECIH-C06] Cloud, Endpoint & Insider Threat Incidents",
    "question": "(LO#07 – Handling of Insider Threats: Case Study) In a documented case, a company's DLP system flagged an employee for unusually large data transfers to a personal cloud storage account over several days. The security team confirmed the transfers were occurring, immediately disabled the employee's account without any coordination with HR or legal counsel, and publicly announced within the department that the employee had been \"caught stealing data,\" before a formal investigation had determined whether the transfers involved a legitimate business justification the employee had simply failed to document properly. The employee later demonstrated, through documentation, that the transfers were authorized under an approved remote-work data backup arrangement, resulting in a wrongful-termination dispute for the organization. Reviewing this case, the most significant procedural failure was:",
    "images": [],
    "options": {
      "A": "Using a DLP system to detect unusually large data transfers in the first place",
      "B": "Confirming that the flagged transfers were actually occurring before taking any further action",
      "C": "Disabling the employee's account, which technically limited any further potential data loss",
      "D": "Taking public, punitive action and disabling access before HR/legal coordination and a full investigation confirmed malicious intent"
    },
    "answer": "D",
    "difficulty": "Khó",
    "explanation": ""
  },
  {
    "id": 546,
    "originalNum": 99,
    "chapter": "ECIH",
    "topic": "[ECIH-C06] Cloud, Endpoint & Insider Threat Incidents",
    "question": "(LO#01 – Understand the Handling of Cloud Security Incidents) A company hosts its e-commerce application on Infrastructure-as-a-Service (IaaS) virtual machines in a public cloud. An incident occurs when developers leave a storage bucket containing customer order data configured for public read access, and an unauthenticated external party downloads the exposed data over several days before anyone notices. When determining responsibility for this incident under the shared responsibility model applicable to IaaS, the misconfiguration of the storage bucket's access permissions falls primarily under the responsibility of:",
    "images": [],
    "options": {
      "A": "The cloud provider, since it hosts the physical infrastructure on which the bucket resides",
      "B": "The cloud provider, since it operates the underlying storage service software",
      "C": "The customer organization, since configuring access permissions on their own resources is a customer responsibility in IaaS",
      "D": "Neither party, since public cloud storage buckets are inherently public by design and cannot be restricted"
    },
    "answer": "C",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 547,
    "originalNum": 100,
    "chapter": "ECIH",
    "topic": "[ECIH-C06] Cloud, Endpoint & Insider Threat Incidents",
    "question": "(LO#03 – Containment of Insider Threats) While investigating a strong indication that a current employee is actively exfiltrating proprietary data, the security team resists the urge to immediately disable the employee's account or confront them directly, and instead works discreetly with HR and legal counsel to covertly monitor and preserve evidence of the ongoing activity while a formal investigation and any necessary legal process are prepared. This cautious, coordinated approach to containment in an active insider threat case is primarily necessary because:",
    "images": [],
    "options": {
      "A": "Prematurely tipping off the suspected insider could cause them to destroy evidence, accelerate exfiltration, or take retaliatory action",
      "B": "Employees are legally entitled to unrestricted access to company systems regardless of any suspected wrongdoing",
      "C": "Technical containment measures such as disabling an account are never permitted under any circumstances",
      "D": "HR and legal involvement is only required after an insider threat incident has been fully eradicated"
    },
    "answer": "A",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 548,
    "originalNum": 101,
    "chapter": "ECIH",
    "topic": "[ECIH-C06] Cloud, Endpoint & Insider Threat Incidents",
    "question": "(LO#07 – Best Practices against Cloud Security Incidents) A post-incident review across several cloud security incidents at the same organization reveals a consistent pattern: administrative-level cloud accounts do not require multi-factor authentication, IAM permissions are frequently granted at a broad, account-wide level rather than scoped to specific resources, and long-lived access keys are used extensively instead of temporary, short-lived credentials. Based on recognized best practices for securing cloud environments, the most directly relevant improvements would be:",
    "images": [],
    "options": {
      "A": "Increasing the frequency of full-disk forensic imaging performed on cloud-hosted virtual machines",
      "B": "Enforcing multi-factor authentication, least-privilege IAM scoping, and short-lived credentials over long-lived access keys",
      "C": "Migrating all cloud workloads to a single provider to simplify the shared responsibility model",
      "D": "Disabling all cloud-native logging to reduce the volume of data reviewed during investigations"
    },
    "answer": "B",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 549,
    "originalNum": 102,
    "chapter": "ECIH",
    "topic": "[ECIH-C06] Cloud, Endpoint & Insider Threat Incidents",
    "question": "(LO#02 – Prepare to Handle Network Security Incidents) During a suspected network intrusion, the response team realizes there is no documented baseline of normal network traffic patterns, making it extremely difficult to determine whether the observed activity is actually anomalous. This gap most directly reflects a failure in:",
    "images": [],
    "options": {
      "A": "Containment, since the affected segment was not isolated in time",
      "B": "Preparation, since establishing a traffic baseline should have been done in advance",
      "C": "Eradication, since the root cause has not yet been removed",
      "D": "Recovery, since the network has not yet been restored to normal operation"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 550,
    "originalNum": 103,
    "chapter": "ECIH",
    "topic": "[ECIH-C06] Cloud, Endpoint & Insider Threat Incidents",
    "question": "An incident handler working in XYZ organization was assigned a task of detecting insider threats using behavioral analysis. Which of the following steps should be preformed first in the behavioral analysis?",
    "images": [],
    "options": {
      "A": "discover outliers in each group",
      "B": "build profiles of each group",
      "C": "compare behaviors across multiple users",
      "D": "extract behavioral patterns"
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 551,
    "originalNum": 104,
    "chapter": "ECIH",
    "topic": "[ECIH-C06] Cloud, Endpoint & Insider Threat Incidents",
    "question": "(LO#02 – Handling of Mobile-based Security Incidents: Recovery) After removing a malicious sideloaded application and performing a selective wipe of the compromised work profile on a BYOD mobile device, the team restores the employee's access to corporate resources without re-enrolling the device under updated MDM policies that would block future sideloading of applications from outside the official app store, and without confirming that the device's operating system itself has not been tampered with at a deeper level. This approach reflects an incomplete execution of:",
    "images": [],
    "options": {
      "A": "Detection, since the original malicious application was never actually identified by any control",
      "B": "Containment, since the work profile was never actually isolated during the incident",
      "C": "Analysis, since the malicious application's permissions were never reviewed at all",
      "D": "Recovery, since validating the device's underlying integrity and hardening future controls are part of this stage"
    },
    "answer": "D",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 552,
    "originalNum": 105,
    "chapter": "ECIH",
    "topic": "[ECIH-C06] Cloud, Endpoint & Insider Threat Incidents",
    "question": "(LO#03 – Validation of Network Security Incidents) After an alert flags unusual traffic from a server, an analyst confirms the traffic matches the expected behavior of a newly deployed, properly authorized backup application, rather than assuming it is malicious based on the alert alone. This step of confirming whether a flagged event genuinely represents a security incident is best described as:",
    "images": [],
    "options": {
      "A": "Containment, since the traffic in question has now been fully blocked",
      "B": "Eradication, since the root cause of the alert was identified and removed",
      "C": "Validation, confirming whether an alert genuinely represents a security incident",
      "D": "Recovery, since normal operations were never actually interrupted"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 553,
    "originalNum": 106,
    "chapter": "ECIH",
    "topic": "[ECIH-C06] Cloud, Endpoint & Insider Threat Incidents",
    "question": "In this structure, a single team handles all the incident response functions of a small organization. It is most effective for quickly responding to incidents. This structure is best suited for organizations operating from a single location.",
    "images": [],
    "options": {
      "A": "distributed incident response team",
      "B": "operational teams",
      "C": "centralized incident response team",
      "D": "coordination teams"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 554,
    "originalNum": 107,
    "chapter": "ECIH",
    "topic": "[ECIH-C06] Cloud, Endpoint & Insider Threat Incidents",
    "question": "Two weeks after a server was fully restored and had operated without issue, the incident response team schedules a meeting to review the incident timeline, identify which detection gap allowed the attacker to remain undetected for several days, and propose specific changes to monitoring rules. This meeting represents which stage of the process?",
    "images": [],
    "options": {
      "A": "Recovery, since it is still part of returning the environment to normal operations",
      "B": "Post-incident activities, focused specifically on lessons learned and long-term process improvement",
      "C": "Incident triage, since the severity of the original incident is being reassessed",
      "D": "Containment, since new monitoring rules will limit the impact of future incidents"
    },
    "answer": "B",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 555,
    "originalNum": 108,
    "chapter": "ECIH",
    "topic": "[ECIH-C06] Cloud, Endpoint & Insider Threat Incidents",
    "question": "(LO#06 – Handling of Cloud Security Incidents: Case Study) In a documented case, a company discovered that an over-permissioned IAM role attached to a public-facing application had been exploited to access and exfiltrate data from an unrelated internal database. The team immediately revoked the compromised role's permissions and considered the incident closed, without reviewing whether any other IAM roles or resources shared similarly excessive permissions, without rotating any other credentials that the compromised role could have accessed, and without implementing any monitoring for similar future misuse of over-permissioned roles elsewhere in the environment. Within two months, a different over-permissioned role in another part of the same environment was exploited in a nearly identical manner. Reviewing this case, the most significant procedural failure was:",
    "images": [],
    "options": {
      "A": "Revoking the compromised IAM role's permissions, which was an unnecessary precaution given the circumstances",
      "B": "Detecting the initial exploitation of the over-permissioned role, which should not have occurred at all",
      "C": "Investigating the database that was exfiltrated from, since it fell outside the scope of the cloud incident",
      "D": "Failing to review and remediate similar over-permissioned roles and risk patterns elsewhere in the environment"
    },
    "answer": "D",
    "difficulty": "Khó",
    "explanation": ""
  },
  {
    "id": 556,
    "originalNum": 1,
    "chapter": "GCFE",
    "topic": "[GCFE-C01] Windows File System, NTFS, $MFT & USN Journal",
    "question": "You must determine whether a .docx file's $FILE_NAME Creation timestamp or $STANDARD_INFORMATION Creation timestamp should be used when building a MACB-based super-timeline entry intended to reflect \"when this file first appeared at its current path on this volume\" — recognizing that a file copy operation (not a rename/move) is what produced the file at its current location. Which statement correctly reflects how MACB timeline tools typically source the \"C\" (Created) value, and why $FILE_NAME still retains independent value?",
    "images": [],
    "options": {
      "A": "Timeline tools always source \"C\" from $FILE_NAME exclusively, since $STANDARD_INFORMATION has no Created field at all in NTFS and only tracks Modified, Accessed, and Entry-Modified (the \"MACB\" acronym's \"C\" is understood to stand for \"$FILE_NAME Creation\" specifically, not \"$STANDARD_INFORMATION Creation\").",
      "B": "Most MACB super-timeline tools (e.g., log2timeline/Plaso) primarily source the \"C\"(reated) value from $STANDARD_INFORMATION (the attribute most readily user/API-editable and thus what timestomping tools typically target), while $FILE_NAME timestamps are commonly parsed and presented as a separate, comparison-worthy set of values precisely because they are harder to alter through common APIs, making $FILE_NAME useful as a cross-check against $STANDARD_INFORMATION for detecting inconsistencies like timestomping, rather than being the tool's default \"C\" source.",
      "C": "$FILE_NAME and $STANDARD_INFORMATION are always perfectly synchronized by NTFS at the driver level for copy operations, so it is immaterial which one a tool sources \"C\" from, since both will show identical values for any file that has not been explicitly renamed.",
      "D": "Because the operation described is a copy (not a rename/move), NTFS does not populate a $FILE_NAME attribute at all for copied files, only for renamed ones, meaning $STANDARD_INFORMATION is the only available Created value in this specific scenario."
    },
    "answer": "A",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 557,
    "originalNum": 2,
    "chapter": "GCFE",
    "topic": "[GCFE-C01] Windows File System, NTFS, $MFT & USN Journal",
    "question": "An analyst examining $Recycle.Bin finds an $I metadata file ($IZ4K8P2.docx) referencing an original path C:\\Users\\jsmith\\Documents\\evidence_summary.docx, a deletion timestamp of 2024-10-02 09:15:44, and an original file size of 48,200 bytes, but the corresponding $R file (the actual deleted content, $RZ4K8P2.docx) is missing from the Recycle Bin folder. What is the most likely explanation, and what does the surviving $I file alone still allow the examiner to establish?",
    "images": [],
    "options": {
      "A": "Without the $R file, absolutely nothing can be determined and the $I file should be disregarded entirely",
      "B": "The $I file must have been forged, since $I and $R files are always deleted or preserved together as a single atomic unit",
      "C": "The Recycle Bin was emptied (permanently deleting the $R content) or the $R file was separately removed/overwritten after deletion, but the surviving $I metadata file still independently establishes that a file with that original path, size, and deletion timestamp was placed in the Recycle Bin by that user, even though its content is no longer recoverable from this location",
      "D": "$I files are only created when a $R file is corrupted at the moment of deletion, so this pairing indicates a failed deletion attempt rather than a completed one"
    },
    "answer": "C",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 558,
    "originalNum": 3,
    "chapter": "GCFE",
    "topic": "[GCFE-C01] Windows File System, NTFS, $MFT & USN Journal",
    "question": "An analyst observes that a file's $STANDARD_INFORMATION shows a \"modified\" (M) timestamp that is earlier than its \"created\" (B, born) timestamp. What is the most likely explanation for this anomaly?",
    "images": [],
    "options": {
      "A": "This is a normal and expected pattern for any file copied within the same NTFS volume, and requires no further investigation.",
      "B": "NTFS timestamps are stored in UTC while MFT entries display local time, and this discrepancy is simply a time zone rendering error with no forensic significance.",
      "C": "This pattern only occurs when System Restore points are created, and is unrelated to any file-level manipulation.",
      "D": "The file was likely copied from another location (which resets the \"created\" timestamp to the copy time while preserving the original \"modified\" timestamp), or its timestamps were deliberately manipulated, both of which warrant further correlation with LogFile/LogFile/ LogFile/UsnJrnl."
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 559,
    "originalNum": 4,
    "chapter": "GCFE",
    "topic": "[GCFE-C01] Windows File System, NTFS, $MFT & USN Journal",
    "question": "Reviewing Volume Shadow Copies (VSCs) on a Windows 10 system to recover a prior version of a since-modified spreadsheet, you mount HarddiskVolumeShadowCopy14 (created 2026-03-01) and HarddiskVolumeShadowCopy19 (created 2026-03-20), alongside the live C: volume. The spreadsheet sales_model.xlsx exists in all three with differing $MFT Modified timestamps: live volume 2026-04-10, Shadow Copy 19: 2026-03-19, Shadow Copy 14: 2026-02-25. Counsel asks whether the version in Shadow Copy 14 can be treated as reliably representing the file's exact state on 2026-02-25. What is the correct caveat to raise?",
    "images": [],
    "options": {
      "A": "A VSC represents the volume's state at the point the snapshot was created, and files unchanged since that snapshot reflect the file as it existed at that moment; however, the Modified timestamp shown (2026-02-25) reflects when that version of the file was last modified prior to or at snapshot creation, not necessarily the exact snapshot creation date itself, so the analyst should independently confirm the VSC's own creation timestamp against the file's timestamp to properly scope the claim.",
      "B": "VSCs only capture registry hives, not user files, so sales_model.xlsx could not actually exist within a Shadow Copy and the observed file must have been manually placed there by prior forensic tooling.",
      "C": "Every file within a Shadow Copy is automatically re-timestamped to match the exact VSC creation time regardless of when it was last modified, so the 2026-02-25 date is definitively the snapshot creation date rather than the file's true last-modified date.",
      "D": "Shadow Copies are deleted and fully regenerated from scratch (not incrementally) every time a new one is created, so Shadow Copy 14's contents were already invalidated the moment Shadow Copy 19 was created and cannot be relied upon at all."
    },
    "answer": "A",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 560,
    "originalNum": 5,
    "chapter": "GCFE",
    "topic": "[GCFE-C01] Windows File System, NTFS, $MFT & USN Journal",
    "question": "An investigator finds a sensitive document within a suspect's local OneDrive-synced folder with an NTFS $STANDARD_INFORMATION \"created\" timestamp of 2026-06-10 08:03:12 (the date the workstation was first set up and OneDrive completed its initial sync) and concludes the document was \"created\" by the suspect on that date, without checking the cloud service's own reported metadata (e.g., via the OneDrive API or the file's properties in the OneDrive web interface) for the file's true original creation date. What is the fundamental flaw in this conclusion?",
    "images": [],
    "options": {
      "A": "A) NTFS timestamps on synced cloud files are generally identical to the file's true cloud-reported creation and modification metadata, so little further verification is needed.",
      "B": "B) Cloud-synced files do not retain local NTFS timestamp data at all, so the finding described in the scenario could not actually have occurred.",
      "C": "C) Local NTFS timestamps on a synced file often reflect when the sync client wrote it locally, not the file's true origin elsewhere; the cloud service's own metadata should be checked first.",
      "D": "D) The 08:03:12 timestamp specifically marks the exact moment the suspect authored the document, since OneDrive embeds precise authorship time directly into NTFS metadata."
    },
    "answer": "C",
    "difficulty": "Khó",
    "explanation": ""
  },
  {
    "id": 561,
    "originalNum": 6,
    "chapter": "GCFE",
    "topic": "[GCFE-C01] Windows File System, NTFS, $MFT & USN Journal",
    "question": "A junior analyst claims that because a file no longer appears in Windows Explorer and its MFT entry has been marked as free, \"there is no remaining record that the file ever existed on the system.\" Why is this claim likely incorrect in a typical NTFS forensic examination?",
    "images": [],
    "options": {
      "A": "It is correct; once an MFT entry is marked free, NTFS immediately and irreversibly purges all related metadata from every system component.",
      "B": "It is likely incorrect, since artifacts such as $LogFile transaction records, $UsnJrnl change entries, Volume Shadow Copies, and even residual data in the freed MFT entry itself (before reuse/overwrite) may still reference or contain evidence of the file's prior existence.",
      "C": "It is correct only for files smaller than 1KB stored resident within the MFT entry, but incorrect for all larger, non-resident files.",
      "D": "It is correct because $LogFile and $UsnJrnl are cleared automatically the instant any MFT entry is deallocated."
    },
    "answer": "B",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 562,
    "originalNum": 7,
    "chapter": "GCFE",
    "topic": "[GCFE-C01] Windows File System, NTFS, $MFT & USN Journal",
    "question": "A suspect claims a critical file was \"permanently deleted and unrecoverable\" using a standard Shift+Delete in Windows Explorer, three days before the investigation began, and the volume in question has had moderate ongoing disk activity since. What is the most accurate assessment of recovery prospects?",
    "images": [],
    "options": {
      "A": "The file is guaranteed to be fully recoverable, since Shift+Delete only marks the MFT entry as free but never actually removes any file content or metadata from disk.",
      "B": "Recovery is possible but not guaranteed; the outcome depends on whether the file's data clusters and MFT entry have since been overwritten by subsequent disk activity, making prompt carving of unallocated space and examination of LogFile/LogFile/ LogFile/UsnJrnl remnants worthwhile.",
      "C": "The file is guaranteed to be unrecoverable, since Shift+Delete triggers an immediate secure-wipe of the underlying data clusters on all modern NTFS volumes.",
      "D": "Recoverability depends solely on whether the Recycle Bin was emptied, and is unaffected by any disk activity occurring after the deletion."
    },
    "answer": "B",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 563,
    "originalNum": 8,
    "chapter": "GCFE",
    "topic": "[GCFE-C01] Windows File System, NTFS, $MFT & USN Journal",
    "question": "While hunting for evidence of file deletion on a compromised Windows 10 endpoint, you parse $UsnJrnl:$J on the E:\\ volume and locate the following sequence of records for file reference number 0x50000000A3B2, filename confidential_report.docx: 2026-04-18 13:02:11 Reason: FILE_CREATE 2026-04-18 13:02:11 Reason: DATA_EXTEND | CLOSE 2026-04-18 13:15:47 Reason: DATA_OVERWRITE | CLOSE 2026-04-19 09:30:02 Reason: RENAME_OLD_NAME 2026-04-19 09:30:02 Reason: RENAME_NEW_NAME | CLOSE 2026-04-19 09:31:55 Reason: FILE_DELETE | CLOSE The corresponding $MFT entry for reference 0x50000000A3B2 is no longer present (the entry has been reallocated to an unrelated file). Which statement about reconstructing this sequence is correct?",
    "images": [],
    "options": {
      "A": "Because the $MFT entry was reallocated, the USN Journal records are automatically purged for that file reference at the same time, so this six-record sequence must actually belong to a different file that reused the same reference number coincidentally.",
      "B": "The RENAME_OLD_NAME and RENAME_NEW_NAME reason codes always appear together in a single USN record, so seeing them as two separate entries indicates journal corruption and the rename event should be disregarded during timeline reconstruction.",
      "C": "The USN Journal preserves this activity independently of the live $MFT entry because $UsnJrnl:$J is a separate sparse alternate data stream that logs changes at the time they occur; even after the MFT slot is reused, the historical journal records remain (until journal rollover) and show the file was created, written to, renamed, and then deleted, providing file activity evidence the current $MFT alone cannot.",
      "D": "Since DATA_OVERWRITE appears before the rename, this proves the file was opened in a text editor that performs in-place saves, which rules out Microsoft Word (which always uses DATA_TRUNCATION followed by DATA_EXTEND rather than DATA_OVERWRITE) as the application responsible for the 13:15:47 modification."
    },
    "answer": "C",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 564,
    "originalNum": 9,
    "chapter": "GCFE",
    "topic": "[GCFE-C01] Windows File System, NTFS, $MFT & USN Journal",
    "question": "What is the purpose of the MFT Zone on an NTFS volume?",
    "images": [],
    "options": {
      "A": "Track unallocated clusters that contain file fragments",
      "B": "Capture the FILE attributes and file contents in the same 1024 byte record",
      "C": "Create additional data pointers within the same NTFS file",
      "D": "Prevent performance degradation caused by disk fragmentation"
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 565,
    "originalNum": 10,
    "chapter": "GCFE",
    "topic": "[GCFE-C01] Windows File System, NTFS, $MFT & USN Journal",
    "question": "While carving unallocated space, an analyst recovers a file that signature-matches as a valid ZIP archive, but attempts to extract its contents fail with a CRC error, and the recovered file's size is noticeably smaller than what the ZIP's internal central directory record indicates it should be. What does this most likely suggest about the carved file?",
    "images": [],
    "options": {
      "A": "The carved data is likely incomplete or partially overwritten in unallocated space, so only part of the original file's clusters were recovered, resulting in a truncated archive that fails CRC validation despite matching the expected header signature.",
      "B": "The CRC error definitively proves the file was never a real ZIP archive and the header match was a false positive requiring no further analysis.",
      "C": "ZIP files cannot be reliably carved from unallocated space under any circumstances, so this result is expected and uninformative.",
      "D": "The size discrepancy indicates the file was password-protected, which always produces CRC errors during any extraction attempt regardless of completeness."
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 566,
    "originalNum": 11,
    "chapter": "GCFE",
    "topic": "[GCFE-C01] Windows File System, NTFS, $MFT & USN Journal",
    "question": "Where should an examiner look to recover folders and files that may have been deleted and overwritten on a Windows 7+ system?",
    "images": [],
    "options": {
      "A": "Unallocated space",
      "B": "Registry",
      "C": "Volume Shadow Copies",
      "D": "USN Journal"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 567,
    "originalNum": 12,
    "chapter": "GCFE",
    "topic": "[GCFE-C01] Windows File System, NTFS, $MFT & USN Journal",
    "question": "Which of the following statements is supported by the image below?",
    "images": [
      "/images/image55.png"
    ],
    "options": {
      "A": "The file was last opened at 8:04:38 PM on 10/21/2013",
      "B": "The file is located on a FAT volume",
      "C": "The size of the target file indicates packing",
      "D": "The file's contents are stored in the $MFT"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 568,
    "originalNum": 13,
    "chapter": "GCFE",
    "topic": "[GCFE-C01] Windows File System, NTFS, $MFT & USN Journal",
    "question": "An analyst is recovering deleted Office documents from unallocated space on a heavily fragmented volume, where simple header/footer carving repeatedly produces corrupted, unusable files for anything larger than a few clusters. Which technique would most likely improve recovery results in this scenario?",
    "images": [],
    "options": {
      "A": "Switching to a slack-space-only search, since fragmented files are never recoverable from unallocated space under any circumstances.",
      "B": "Disabling file signature verification entirely, since verification is what causes fragmented files to appear corrupted.",
      "C": "Restoring the original NTFS volume from a backup, since carving techniques are fundamentally incompatible with fragmented file systems.",
      "D": "Using more advanced carving methods that account for fragmentation—such as leveraging file system structure remnants (e.g., partially overwritten $MFT records) or content-aware/smart carving that can identify and reassemble non-contiguous fragments—rather than relying solely on simple header/footer carving."
    },
    "answer": "D",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 569,
    "originalNum": 14,
    "chapter": "GCFE",
    "topic": "[GCFE-C02] Registry Hives, USB & Device Profiling (Nhóm 1: key)",
    "question": "An investigator suspects a user deleted several keys under HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\RunMRU shortly before the device was seized, in an apparent attempt to hide evidence of specific commands executed via the Run dialog. A straightforward parse of the current, non-dirty hive shows the RunMRU key present but with only two low-numbered entries. Beyond directly parsing the live key structure, what forensic technique offers the best chance of recovering additional, previously deleted RunMRU entries?",
    "images": [],
    "options": {
      "A": "A) Registry-aware carving of unallocated cells (freed hbin allocation units) within the hive file itself, since deleted key/value cells are not necessarily zeroed out immediately and may persist as recoverable, orphaned structures within slack space of the hive.",
      "B": "B) Requesting a fresh acquisition of the same live system, since deleted registry entries always reappear on a second live acquisition attempt.",
      "C": "C) Concluding that recovery is categorically impossible, since RunMRU entries are cryptographically erased upon deletion unlike other registry values.",
      "D": "D) Searching only the Windows Event Log Security channel, since registry key deletions are always fully logged there with the complete deleted value content by default auditing settings."
    },
    "answer": "A",
    "difficulty": "Khó",
    "explanation": ""
  },
  {
    "id": 570,
    "originalNum": 15,
    "chapter": "GCFE",
    "topic": "[GCFE-C02] Registry Hives, USB & Device Profiling (Nhóm 1: key)",
    "question": "An investigator auditing installed applications via the SOFTWARE hive's Uninstall key identifies a commercial VPN client installed two days before a suspected data exfiltration event. Cross-referencing the SOFTWARE hive's NetworkList\\Profiles and wireless network history (e.g., stored SSID profiles and connection timestamps) shows the workstation connected to an unfamiliar public Wi-Fi network profile for the first time on the same day the VPN client was installed, followed by a connection to the corporate VPN roughly 15 minutes later. What is the most defensible conclusion the investigator can draw from correlating these two registry-derived data sources?",
    "images": [],
    "options": {
      "A": "A) No meaningful correlation exists, since installed-application evidence and network profile evidence are stored in entirely unrelated registry hives that cannot be forensically correlated under any methodology.",
      "B": "B) The correlation definitively proves the user intentionally exfiltrated data via the VPN, without any need for additional corroborating evidence such as file transfer or DLP logs.",
      "C": "C) The timing correlation between the new VPN client installation, the first connection to an unfamiliar public Wi-Fi network, and the subsequent corporate VPN connection is suggestive and worth further investigation, but should be corroborated with additional evidence (e.g., DLP/network transfer logs, browser history, or file access artifacts) before concluding intentional data exfiltration occurred.",
      "D": "D) Wireless network profile timestamps in the registry are never reliable and should be excluded entirely from any forensic timeline regardless of corroborating evidence."
    },
    "answer": "C",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 571,
    "originalNum": 16,
    "chapter": "GCFE",
    "topic": "[GCFE-C02] Registry Hives, USB & Device Profiling (Nhóm 1: key)",
    "question": "While correlating USB artifacts, an analyst finds the following three timestamp sources for a single USB thumb drive with Volume Serial Number 4A2F-9C1D: (1) SYSTEM\\CurrentControlSet\\Enum\\USBSTOR\\...\\Properties\\{83da6326-97a6-4088-9453-a1923f573b29}\\0064 (First Install), (2) the same GUID subkey 0066 (Last Connected), and (3) the corresponding entry in SOFTWARE\\Microsoft\\Windows Portable Devices\\Devices. The First Install timestamp reads 2023-11-02, the Last Connected timestamp reads 2024-01-19, and Windows Portable Devices only shows a single date of 2023-11-02 with no separate last-connected field. What is the correct interpretation of why Windows Portable Devices shows only one date while the USBSTOR properties show two?",
    "images": [],
    "options": {
      "A": "Windows Portable Devices only records the last removal time, so the two artifacts are actually contradictory and one must be forged",
      "B": "The Windows Portable Devices key records only the timestamp of the first time the device was assigned a friendly name/drive association and is not updated on subsequent reconnections, unlike the USBSTOR device property GUIDs which track both first install and last connection",
      "C": "Windows Portable Devices key values are only populated when the device is connected via a docking station, explaining the discrepancy",
      "D": "The Last Connected value under USBSTOR is unreliable and should be disregarded in favor of Windows Portable Devices exclusively"
    },
    "answer": "B",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 572,
    "originalNum": 17,
    "chapter": "GCFE",
    "topic": "[GCFE-C02] Registry Hives, USB & Device Profiling (Nhóm 1: key)",
    "question": "An examiner is reviewing setupapi.dev.log and finds an entry timestamped 2024-02-08 14:03:11 for a USB mass storage device installation, but the corresponding SYSTEM\\CurrentControlSet\\Enum\\USBSTOR \"First Install\" registry timestamp for the same device instance reads 2024-02-08 14:03:09 — two seconds earlier. Which explanation best accounts for this near-identical but non-matching pair of timestamps?",
    "images": [],
    "options": {
      "A": "The setupapi.dev.log timestamp reflects local system time while the registry timestamp is stored in UTC, and the two-second gap is a timezone conversion artifact",
      "B": "This gap indicates the log file was tampered with to backdate the device connection",
      "C": "setupapi.dev.log records when the plug-and-play driver installation process logs its activity to the file, which occurs slightly after the kernel first detects the device and writes the enumeration key, so a small delay between the two artifacts is normal and expected",
      "D": "The registry timestamp is always written after setupapi.dev.log by design, so this order is reversed and therefore suspicious"
    },
    "answer": "C",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 573,
    "originalNum": 18,
    "chapter": "GCFE",
    "topic": "[GCFE-C02] Registry Hives, USB & Device Profiling (Nhóm 1: key)",
    "question": "An analyst finds a user profile folder for \"j.tran\" under C:\\Users\\ and a corresponding entry in the ProfileList registry key, but the associated SAM account's F-value data shows a login count of 0 and no last-login timestamp. What is the most appropriate interpretation of this combination of findings?",
    "images": [],
    "options": {
      "A": "The presence of a profile folder and ProfileList entry definitively proves at least one successful interactive logon occurred, regardless of the SAM F-value data.",
      "B": "A profile folder and ProfileList entry can be created without a successful interactive logon ever occurring (e.g., via profile pre-provisioning, certain service/task contexts, or a failed logon that still creates a partial profile), so this should be treated as inconclusive regarding actual interactive use until corroborated with Security Event Log logon events (e.g., Event ID 4624) or other usage artifacts.",
      "C": "A login count of 0 always indicates the SAM hive itself is corrupted and cannot be trusted for any part of the investigation.",
      "D": "ProfileList entries are only created after 30 successful logons, so this entry's mere existence already proves extensive historical use of the account."
    },
    "answer": "B",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 574,
    "originalNum": 19,
    "chapter": "GCFE",
    "topic": "[GCFE-C02] Registry Hives, USB & Device Profiling (Nhóm 1: key)",
    "question": "An investigator examining a RunMRU key finds numbered value entries (a, b, c...) but is confused about which entry represents the most recently typed command, since the entries are not stored in chronological order by their letter designation alone; a separate MRUListEx value contains a binary-encoded ordering sequence. What is the correct approach to determine the most recently used entry?",
    "images": [],
    "options": {
      "A": "A) The alphabetically last-lettered value (e.g., the highest letter present) always represents the most recent entry, regardless of any MRUListEx data.",
      "B": "B) The entry with the latest individual timestamp is used, since each MRU value entry is individually timestamped by the registry.",
      "C": "C) MRUListEx data is deprecated and should be ignored; only the key's own LastWrite time should be used to determine recency of any individual entry.",
      "D": "D) The investigator must parse the MRUListEx binary value, which encodes the actual usage order (most recent first) as a sequence of value-name indices, and cross-reference that order against the lettered subkeys/values to correctly identify which entry was most recently used—letter designation alone is not reliable."
    },
    "answer": "D",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 575,
    "originalNum": 20,
    "chapter": "GCFE",
    "topic": "[GCFE-C02] Registry Hives, USB & Device Profiling (Nhóm 1: key)",
    "question": "An analyst investigating a suspected data exfiltration case finds a ShellBag entry for a folder on a removable drive with volume serial number matching a USB device in USBSTOR, and separately finds LNK files on the desktop pointing to files within that same folder path, each LNK containing a Volume Serial Number in its LinkInfo structure that also matches the same USB device. The LNK files' target timestamps (embedded $STANDARD_INFORMATION-derived data within the LNK) show files \"last modified\" one day before the ShellBag's recorded folder-access timestamp. What is the most precise interpretation of this evidence chain?",
    "images": [],
    "options": {
      "A": "The LNK creation timestamps prove the files were copied to the USB device, since LNK files can only be created during a copy operation",
      "B": "This chain independently corroborates that the specific USB device (identified via matching Volume Serial Number across USBSTOR, ShellBags, and LNK LinkInfo) was connected and its files were accessed via shortcuts on this system, with the files' last-modified state predating the folder-browsing event captured in the ShellBag, though this does not by itself confirm which system last modified the files",
      "C": "The matching Volume Serial Numbers are coincidental since VSNs are not unique enough to correlate artifacts reliably",
      "D": "LNK files cannot store Volume Serial Numbers for removable media, so this correlation must involve a different, non-removable device"
    },
    "answer": "B",
    "difficulty": "Khó",
    "explanation": ""
  },
  {
    "id": 576,
    "originalNum": 21,
    "chapter": "GCFE",
    "topic": "[GCFE-C02] Registry Hives, USB & Device Profiling (Nhóm 1: key)",
    "question": "An investigator reviewing the SYSTEM hive's shutdown-related keys determines the system's last recorded clean shutdown timestamp, while separately identifying a suspicious new entry under HKLM\\Software\\Microsoft\\Windows\\CurrentVersion\\Run pointing to an unsigned executable in a temp directory, whose associated key LastWrite time is several hours AFTER the recorded last clean shutdown. What is the most likely explanation for this timing inconsistency, and its investigative significance?",
    "images": [],
    "options": {
      "A": "A) This is a normal and expected pattern; Run key persistence entries are always written before the system's most recent shutdown, so any apparent inconsistency must be a parsing error.",
      "B": "B) The persistence entry's LastWrite time occurring after the recorded last clean shutdown suggests the system was subsequently powered on again (a boot not reflected as the \"last clean shutdown\" the investigator initially identified, possibly an unclean shutdown, hibernation resume, or the \"last shutdown\" artifact itself being stale/misinterpreted), meaning the investigator should re-examine boot/shutdown event log records and additional artifacts (e.g., $UsnJrnl, Prefetch) to correctly sequence the persistence mechanism's installation relative to actual system uptime.",
      "C": "C) Malware can never modify the Run key after a system has been shut down, so this timing must indicate the persistence entry is legitimate.",
      "D": "D) The shutdown timestamp field in the SYSTEM hive is purely cosmetic and holds no forensic value in establishing a system uptime timeline."
    },
    "answer": "B",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 577,
    "originalNum": 22,
    "chapter": "GCFE",
    "topic": "[GCFE-C02] Registry Hives, USB & Device Profiling (Nhóm 1: key)",
    "question": "A comprehensive case review requires the examiner to correlate the following: a ShellBag showing folder access to \\\\NAS01\\Backups\\ at 20:10, a USBSTOR \"Last Connected\" timestamp of 20:05 for an external drive, an Event ID 4624 Logon Type 3 (network) from an internal IP at 20:12 authenticating to this same workstation, and a Windows Search Database record indexing a file \"client_database_export.csv\" with a path referencing the same NAS share, all occurring within roughly a 15-minute window on the same evening. Which sequence of events is the most logically consistent single narrative supported by correlating all four artifacts together, without introducing unsupported assumptions?",
    "images": [],
    "options": {
      "A": "The four artifacts are unrelated coincidences that happened to fall within the same 15-minute window and cannot be meaningfully correlated",
      "B": "The 4624 Logon Type 3 event indicates the local user at the keyboard authenticated to their own machine, which is unrelated to any of the file or drive activity",
      "C": "The USB drive connection at 20:05 caused the workstation to automatically mount and browse the NAS share at 20:10, which is a default Windows behavior for all USB devices",
      "D": "A user (or process) connected an external USB drive at approximately 20:05, browsed to the NAS share at 20:10 (captured in the ShellBag), around which time the Windows Search Database indexed the CSV export file on that share, while a separate network (non-interactive) authentication to the workstation from another internal host was recorded at 20:12 — a timeline that is consistent with, though not conclusive proof of, data being staged from the NAS share toward the USB device around the time of a remote connection to the same machine, and would warrant further correlation (e.g., $MFT, LNK files, USB file system artifacts) to confirm actual file transfer"
    },
    "answer": "D",
    "difficulty": "Khó",
    "explanation": ""
  },
  {
    "id": 578,
    "originalNum": 23,
    "chapter": "GCFE",
    "topic": "[GCFE-C02] Registry Hives, USB & Device Profiling (Nhóm 1: key)",
    "question": "An investigator extracts an encrypted Dropbox local database file from a disk image but attempts to decrypt it using a generic, publicly documented decryption method without first extracting the corresponding DPAPI-protected key material tied to the specific Windows user account from the same system. What is the most likely outcome of this approach, and the correct remediation?",
    "images": [],
    "options": {
      "A": "A) Decryption will succeed regardless of key material, since Dropbox uses one universal key built into every copy of the Windows client software.",
      "B": "B) No decryption step is actually required, since the local Dropbox database has never been encrypted on any version of the Windows client.",
      "C": "C) The database should instead be decrypted by logging into the suspect's account through the Dropbox website with their password, since that is the intended method.",
      "D": "D) The attempt is likely to fail, since encryption has historically relied on DPAPI-protected key material tied to the specific Windows account; the correct key must first be extracted from that account."
    },
    "answer": "D",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 579,
    "originalNum": 24,
    "chapter": "GCFE",
    "topic": "[GCFE-C02] Registry Hives, USB & Device Profiling (Nhóm 1: key)",
    "question": "An investigator parsing NTUSER.DAT\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\ComDlg32\\OpenSavePidlMRU for a user finds an entry under the \".xlsx\" extension subkey referencing a file \"layoff_list_final_v3.xlsx\" located on a mapped network drive, with an associated MRUListEx value placing it as the second-most-recent entry, while the ShellBag for the same network path shows a folder access timestamp roughly three minutes earlier. What activity does this combination of artifacts most specifically indicate, as opposed to simply \"the user opened a file\"?",
    "images": [],
    "options": {
      "A": "The user browsed to the network folder in Explorer (reflected in the ShellBag) and shortly afterward used a common Open or Save As dialog within an application to interact with that specific .xlsx file (reflected in OpenSavePidlMRU), narrowing the activity to an application-level file open/save action rather than pure Explorer browsing",
      "B": "The user double-clicked the file directly from a JumpList, which is the only way OpenSavePidlMRU entries can be created",
      "C": "The ~3 minute gap proves the file was renamed between the ShellBag and OpenSavePidlMRU timestamps",
      "D": "OpenSavePidlMRU only records Save operations, so this conclusively proves the user saved (not opened) the file, modifying its content"
    },
    "answer": "A",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 580,
    "originalNum": 25,
    "chapter": "GCFE",
    "topic": "[GCFE-C02] Registry Hives, USB & Device Profiling (Nhóm 1: key)",
    "question": "While profiling users on a domain-joined workstation, an analyst notices a user profile folder whose associated SID begins with a domain-specific S-1-5-21-XXXXXXXXXX-YYYYYYYYYY-ZZZZZZZZZZ prefix that does NOT match the machine's own local SAM SID prefix, alongside registry and profile artifacts indicating the account was used interactively. What does this SID pattern most likely indicate?",
    "images": [],
    "options": {
      "A": "The account is a domain account (authenticated against Active Directory, not the local SAM database), since its SID prefix corresponds to the domain rather than the local machine—useful for distinguishing domain-authenticated activity from purely local account activity during user profiling.",
      "B": "The SID pattern indicates the profile was corrupted during a Windows update and should be excluded from the investigation entirely.",
      "C": "Any SID beginning with S-1-5-21 is always a built-in Windows account, regardless of which specific numeric prefix follows.",
      "D": "The mismatched SID prefix proves conclusively that the profile was created by malware impersonating a legitimate user account."
    },
    "answer": "A",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 581,
    "originalNum": 26,
    "chapter": "GCFE",
    "topic": "[GCFE-C02] Registry Hives, USB & Device Profiling (Nhóm 1: key)",
    "question": "A workstation was configured with a single shared local \"Admin\" account used by multiple support staff (no individual accounts), and investigators must determine which specific staff member performed a suspicious action attributed to that shared account at a specific time. Given the limitations of registry/SAM-based user profiling in this scenario, what is the most appropriate investigative approach?",
    "images": [],
    "options": {
      "A": "Conclude the action cannot be attributed to anyone and close the investigation, since SAM hive data can only ever identify Windows account names, never individuals.",
      "B": "Assume the most senior staff member is responsible by default, since seniority is the standard attribution method when accounts are shared.",
      "C": "Supplement registry/SAM-based artifacts (which can only identify the shared account, not the individual) with external corroborating evidence—such as physical access logs, VPN/remote-access session records tied to individual credentials, shift schedules, or endpoint session/interactive logon correlation from other systems—to narrow attribution to a specific individual.",
      "D": "Rely solely on the Windows Event Log's user-friendly display name field, since it always resolves shared account activity to the specific individual who was typing at the time."
    },
    "answer": "C",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 582,
    "originalNum": 27,
    "chapter": "GCFE",
    "topic": "[GCFE-C02] Registry Hives, USB & Device Profiling (Nhóm 1: key)",
    "question": "Which timestamp is stored in every registry key?",
    "images": [],
    "options": {
      "A": "Last Write Time",
      "B": "Creation Time",
      "C": "Key Expiration Time",
      "D": "Last Read Time"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 583,
    "originalNum": 28,
    "chapter": "GCFE",
    "topic": "[GCFE-C02] Registry Hives, USB & Device Profiling (Nhóm 1: key)",
    "question": "An analyst is reviewing the sub-keys under the registry key SYSTEM\\CurrentControlSet\\Enum\\USBSTOR\\Disk&Ven_EPSON&Prod_Stylus_Storage&Rev_1.00 and discovers the following serial number: 7&17fcf92a&0&L32P10608261433290&0. What can be concluded about this device?",
    "images": [],
    "options": {
      "A": "The device conforms to Microsoft standards",
      "B": "The device was last mapped to drive f:",
      "C": "The device is currently plugged into the system",
      "D": "The device does not have a unique serial number"
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 584,
    "originalNum": 29,
    "chapter": "GCFE",
    "topic": "[GCFE-C02] Registry Hives, USB & Device Profiling (Nhóm 1: key)",
    "question": "An investigator documents the system time zone from the SYSTEM hive's TimeZoneInformation key as \"SE Asia Standard Time\" with a Bias of -420 minutes (UTC+7), and proceeds to directly compare NTUSER.DAT-derived local timestamps of user activity against a third-party firewall log that records all events strictly in UTC, without applying any offset conversion. What is the most significant risk in this comparison?",
    "images": [],
    "options": {
      "A": "A) Without converting the local system timestamps (UTC+7) to UTC (or vice versa) before comparison, the investigator risks misaligning user activity with firewall events by up to 7 hours, potentially leading to incorrect conclusions about whether a specific user action coincided with, preceded, or followed a specific network event.",
      "B": "B) There is no risk, since Windows registry timestamps and third-party UTC log timestamps are always automatically synchronized regardless of configured time zone.",
      "C": "C) The Bias value only affects file system timestamps, never registry-derived activity timestamps, so no conversion is necessary in this specific comparison.",
      "D": "D) Time zone bias values only matter for systems located outside North America, so this specific comparison requires no adjustment given the stated time zone."
    },
    "answer": "A",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 585,
    "originalNum": 30,
    "chapter": "GCFE",
    "topic": "[GCFE-C02] Registry Hives, USB & Device Profiling (Nhóm 1: key)",
    "question": "Investigating fast-forensics triage output on a live-response image, you find SYSTEM\\CurrentControlSet\\Services\\bam\\State\\UserSettings\\{S-1-5-21-...-1001}\\ containing a value \\Device\\HarddiskVolume3\\Users\\m.diaz\\Downloads\\exfil_tool.exe with data type REG_BINARY, where the first 8 bytes decode as a FILETIME of 2026-06-30 19:02:44, and trailing bytes include a sequence historically associated with a \"duration/version\" field in newer BAM implementations. A second value under the same key, \\Device\\HarddiskVolume3\\Windows\\System32\\rundll32.exe, shows FILETIME 2026-06-30 19:02:41. Given that BAM (Background Activity Moderator) tracks per-user application activity primarily to support Windows' power/throttling decisions, what is the most accurate statement about using BAM for a \"last execution time\" conclusion here?",
    "images": [],
    "options": {
      "A": "BAM/DAM FILETIME values reliably approximate the last time the associated executable was run under that user context (foreground or background), making the ~3-second gap here plausibly consistent with rundll32.exe having launched exfil_tool.exe (or a related sequence of activity), though as with any single artifact, corroboration (Prefetch, Amcache, Security/Sysmon process-creation events) strengthens the conclusion rather than relying on BAM alone.",
      "B": "BAM values are recalculated fully at every system shutdown by scanning the file system, so the FILETIME shown reflects the shutdown time, not any execution-related event, meaning both timestamps in this example are coincidentally identical to the shutdown time and unrelated to actual process activity.",
      "C": "Because BAM's purpose is exclusively power/throttling management, its FILETIME values are randomized placeholders with no relationship to real timestamps, and only DAM (Desktop Activity Moderator), a separate and unrelated artifact, records meaningful execution times.",
      "D": "BAM entries are keyed by process ID rather than SID, so the {S-1-5-21-...-1001} portion of the registry path is a coincidental GUID unrelated to any specific user account, making user attribution from this key structurally impossible."
    },
    "answer": "B",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 586,
    "originalNum": 31,
    "chapter": "GCFE",
    "topic": "[GCFE-C02] Registry Hives, USB & Device Profiling (Nhóm 1: key)",
    "question": "An investigator correlates two registry-derived artifacts for a single suspicious .xlsm file: (1) a download-history registry entry (Zone.Identifier / browser download-tracking value) showing the file was downloaded from an external URL at 09:14, and (2) an Excel \"TrustRecords\" entry (from Office's registry-based trust settings, indicating the user clicked \"Enable Content\" to bypass Protected View/macro warnings) for the same filename with a corresponding timestamp of 09:17. What is the strongest conclusion supported by correlating these two specific registry artifacts?",
    "images": [],
    "options": {
      "A": "A) The correlation is meaningless, since download history and Office TrustRecords are stored in physically separate hive files and can never be forensically correlated with each other.",
      "B": "B) The TrustRecords entry alone proves the file's macros executed malicious code successfully, independent of any other evidence.",
      "C": "C) The close timing between the recorded download (09:14) and the TrustRecords entry indicating the user actively enabled content/macros (09:17) for the same file supports a narrative that the user downloaded the file and shortly afterward manually bypassed Office's default protections, which is significant for establishing user intent/awareness—though this should still be corroborated with additional artifacts (e.g., Prefetch execution evidence, endpoint detection logs) to determine what the macro actually did upon execution.",
      "D": "D) TrustRecords entries are created automatically by Windows Defender scanning, not by direct user action, so this correlation cannot speak to user intent at all."
    },
    "answer": "C",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 587,
    "originalNum": 32,
    "chapter": "GCFE",
    "topic": "[GCFE-C02] Registry Hives, USB & Device Profiling (Nhóm 1: key)",
    "question": "While investigating system geolocation, an examiner parses SOFTWARE\\Microsoft\\WlanSvc\\Interfaces\\{GUID}\\Profiles and finds a wireless profile named \"CoffeeShop_Guest\" with a DateCreated value of 2024-06-10 14:22:01 and a DateLastConnected value of 2024-06-10 14:22:01 (identical). Separately, SOFTWARE\\Microsoft\\WlanSvc\\Interfaces\\{GUID}\\Profiles\\...\\MetaData under a different profile \"HomeNetwork_5G\" shows DateCreated of 2023-01-15 but DateLastConnected of 2024-06-11 07:30:44. What is the most defensible conclusion from comparing these two profiles?",
    "images": [],
    "options": {
      "A": "Both networks were connected to on 2024-06-10, since DateCreated always reflects the connection date regardless of profile history",
      "B": "The \"CoffeeShop_Guest\" profile was connected to only once, at profile creation, with no evidence of any subsequent connection, while \"HomeNetwork_5G\" was originally set up much earlier and was most recently connected to on 2024-06-11, suggesting the device returned to that network after the coffee shop visit",
      "C": "The identical timestamps on \"CoffeeShop_Guest\" indicate the profile was manually imported via a configuration file rather than connected to organically",
      "D": "\"HomeNetwork_5G\" must be a corporate VPN profile because its DateCreated significantly predates its DateLastConnected"
    },
    "answer": "B",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 588,
    "originalNum": 33,
    "chapter": "GCFE",
    "topic": "[GCFE-C02] Registry Hives, USB & Device Profiling (Nhóm 1: key)",
    "question": "An investigator examining the CapabilityAccessManager\\ConsentStore\\webcam and \\microphone registry keys in a user's NTUSER.DAT hive finds an entry for a specific third-party application showing \"LastUsedTimeStart\" and \"LastUsedTimeStop\" values consistent with an 8-minute session on the date of a reported harassment incident. A defense argument claims the application may have simply \"requested\" permission without actually activating the camera. How should the investigator most appropriately respond to this argument?",
    "images": [],
    "options": {
      "A": "A) The LastUsedTimeStart/LastUsedTimeStop values in the ConsentStore specifically record actual usage sessions (not merely permission grants), so an 8-minute recorded session is meaningful evidence of active use during that window; however, the investigator should still corroborate this with other artifacts (e.g., application logs, created media files, network activity) to strengthen the finding, since registry evidence alone establishes device access but not necessarily what was captured or transmitted.",
      "B": "B) The defense argument is correct and dispositive; ConsentStore entries only ever reflect permission requests and can never indicate actual usage under any circumstances.",
      "C": "C) ConsentStore keys are exclusively used by Microsoft Store (UWP) applications and therefore cannot apply to any third-party application regardless of its installation method.",
      "D": "D) The 8-minute duration is a fixed default value Windows always assigns regardless of actual session length, making the specific timestamps forensically meaningless."
    },
    "answer": "A",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 589,
    "originalNum": 34,
    "chapter": "GCFE",
    "topic": "[GCFE-C02] Registry Hives, USB & Device Profiling (Nhóm 1: key)",
    "question": "An investigator uses an automated tool to rapidly search and timeline registry hives collected from 60 employee workstations during an internal investigation, sorting all results purely by each key's LastWrite timestamp to build a single combined \"who changed what, when\" timeline across all custodians, without accounting for time zone normalization of each source system. What is the most significant methodological flaw in this approach?",
    "images": [],
    "options": {
      "A": "A) Registry LastWrite timestamps cannot be compared across different hives under any circumstances, making any combined timeline technically impossible to construct.",
      "B": "B) Automated multi-hive search tools are inherently unreliable and should never be used in place of fully manual key-by-key review, regardless of scale.",
      "C": "C) The timeline is invalid because LastWrite times only exist for HKEY_CURRENT_USER hives, not for SYSTEM- or SOFTWARE-derived hives collected from multiple custodians.",
      "D": "D) Registry timestamps are typically stored in UTC/FILETIME format internally, but if the 60 source systems had differing time zone or clock configurations at collection time (or the tool displays times without normalizing to a common reference), the combined cross-custodian timeline could misrepresent the true chronological order of events across systems—this must be explicitly validated and normalized before drawing sequencing conclusions."
    },
    "answer": "D",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 590,
    "originalNum": 35,
    "chapter": "GCFE",
    "topic": "[GCFE-C02] Registry Hives, USB & Device Profiling (Nhóm 1: key)",
    "question": "An analyst is profiling a user on a system, and is trying to determine how many times certain .EXEs were executed. The analyst is fairly certain that the correct registry key is shown in the image below. Why are the filenames not listed?",
    "images": [
      "/images/image56.jpg"
    ],
    "options": {
      "A": "This is the wrong registry key. The count exists, but the SID must be matched to the executable filename elsewhere in the registry",
      "B": "This is the correct registry key, but the filenames have been encrypted by a strong encryption algorithm",
      "C": "This is the wrong registry key. The count exists, but the GUID must be matched to the executable filename elsewhere in the registry",
      "D": "This is the correct registry key, but the filenames have been obfuscated by a substitution cipher"
    },
    "answer": "D",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 591,
    "originalNum": 36,
    "chapter": "GCFE",
    "topic": "[GCFE-C02] Registry Hives, USB & Device Profiling (Nhóm 1: key)",
    "question": "An investigator profiling users on a compromised server notices a local account named \"svc_backup\" whose RID, when parsed directly from the SAM hive's account structure, is 500 (rather than a typical auto-incremented RID such as 1001+), and this account is also a member of the Administrators group (RID 544). What does the RID value of 500 most reliably indicate about this account, regardless of its display name?",
    "images": [],
    "options": {
      "A": "A) RID 500 has no special significance and is assigned essentially at random to any newly created local account.",
      "B": "B) The account name \"svc_backup\" itself, not the RID, is the authoritative indicator of whether this is the built-in Administrator account; RID values can be freely reassigned by any user with local admin rights.",
      "C": "C) A RID of 500 indicates this account was created via Group Policy and will always be automatically disabled after 90 days of inactivity.",
      "D": "D) RID 500 is reserved by Windows for the built-in local Administrator account, and this reservation persists even if the account has been renamed (a common attacker or IT technique to obscure the built-in admin account); the investigator should treat this account as the built-in Administrator for the purposes of privilege and risk assessment, regardless of its cosmetic display name."
    },
    "answer": "D",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 592,
    "originalNum": 37,
    "chapter": "GCFE",
    "topic": "[GCFE-C02] Registry Hives, USB & Device Profiling (Nhóm 1: key)",
    "question": "During an incident investigation, an analyst compares the local Administrators group (RID 544) membership in a current SAM hive against a SAM hive backup from two weeks prior (recovered from a Volume Shadow Copy) and finds one additional user SID present in the current group membership that was absent in the earlier backup, with no corresponding change-management ticket on file. What is the most appropriate next investigative step based on this finding?",
    "images": [],
    "options": {
      "A": "Conclude immediately that this constitutes definitive proof of privilege escalation by an attacker, with no further corroboration needed.",
      "B": "Disregard the finding, since SAM group membership changes are logged nowhere else and cannot be further verified.",
      "C": "Assume the finding is a parsing error, since group membership in the SAM hive cannot legitimately change between two points in time on the same system.",
      "D": "Correlate the newly added SID with relevant Windows Security Event Log entries (e.g., Event ID 4732 for group membership changes), user profile creation artifacts, and authentication logs to establish who performed the addition and when, before drawing a conclusion about whether it represents legitimate administrative action or unauthorized privilege escalation."
    },
    "answer": "D",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 593,
    "originalNum": 38,
    "chapter": "GCFE",
    "topic": "[GCFE-C02] Registry Hives, USB & Device Profiling (Nhóm 1: key)",
    "question": "A live, unlocked Windows 11 workstation shows active signs of data exfiltration (network monitor reports a large outbound transfer to an unfamiliar host). The IT admin insists on unplugging the machine immediately to \"stop the bleeding,\" while the on-call SOC analyst wants to image the disk first following standard chain-of-custody. Local policy requires preserving volatile evidence when active compromise is suspected, but only one qualified triage collector is on-site, and the RAM capture tool has not been pre-staged on removable media. What is the MOST appropriate immediate investigative decision, aligned with proper live-forensics mindset?",
    "images": [],
    "options": {
      "A": "Immediately unplug the workstation to halt the exfiltration, then proceed with dead-box imaging at the lab, since data at rest is easier to defend in court than volatile evidence.",
      "B": "Prioritize capturing volatile data (RAM, network connections, running processes) using a trusted collection tool before powering down, since this evidence will be lost if the system is shut off and dead acquisition cannot recover it.",
      "C": "Wait for the collector's supervisor to authorize any action, since without written authorization no evidence collected will be admissible regardless of forensic soundness.",
      "D": "Disconnect the network cable only, leave the system running untouched for 24 hours to observe attacker behavior, then image the disk once the incident is fully understood."
    },
    "answer": "B",
    "difficulty": "Khó",
    "explanation": ""
  },
  {
    "id": 594,
    "originalNum": 39,
    "chapter": "GCFE",
    "topic": "[GCFE-C02] Registry Hives, USB & Device Profiling (Nhóm 1: key)",
    "question": "Which registry hive contains the date and time a USB key was first connected to a computer?",
    "images": [],
    "options": {
      "A": "NTUser",
      "B": "Software",
      "C": "System",
      "D": "UsrClass"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 595,
    "originalNum": 40,
    "chapter": "GCFE",
    "topic": "[GCFE-C02] Registry Hives, USB & Device Profiling (Nhóm 1: key)",
    "question": "An analyst reviewing failed logons finds five consecutive Event ID 4625 entries within one second of each other, all targeting different usernames (admin, administrator, backup, sqlservice, testuser) from the same Source Network Address, followed by a single Event ID 4624 with Logon Type 3 for the account \"sqlservice\" one minute later. The Workstation Name field on the successful logon is blank, and the Authentication Package Name is NTLM. What activity does this pattern most strongly suggest?",
    "images": [],
    "options": {
      "A": "A legitimate administrator mistyped their password several times before successfully authenticating with their correct account",
      "B": "A password spraying/brute-force attack against multiple accounts over the network, followed by a successful network logon (not interactive) to the \"sqlservice\" account, consistent with credential compromise via SMB or similar service",
      "C": "A Kerberos ticket-granting-ticket renewal failure that self-corrected automatically",
      "D": "A Group Policy update pushing new credentials to multiple service accounts simultaneously"
    },
    "answer": "B",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 596,
    "originalNum": 41,
    "chapter": "GCFE",
    "topic": "[GCFE-C02] Registry Hives, USB & Device Profiling (Nhóm 1: key)",
    "question": "During a ransomware response, two examiners debate acquisition order. Examiner A argues encrypted endpoints should be triaged for volatile artifacts (e.g., encryption process memory, network connections) before power-off, since decryption keys may reside only in RAM. Examiner B argues all systems should be powered off immediately to prevent further encryption spread, then imaged normally, since RAM analysis is \"optional.\" Which statement best reflects the correct modern forensic mindset for this scenario?",
    "images": [],
    "options": {
      "A": "Examiner A's approach is preferable when active encryption is ongoing, because volatile memory may contain the only recoverable key material, and this evidence is irretrievably lost upon power-off, even though disk imaging remains essential afterward.",
      "B": "Examiner B's approach is preferable, because powering off immediately guarantees forensic soundness and volatile data is rarely useful in ransomware investigations.",
      "C": "Both approaches are invalid; the only correct action is to isolate the network segment and take no further action until legal counsel approves any acquisition.",
      "D": "Neither RAM nor disk imaging matters in ransomware cases, since recovery should rely solely on backups rather than forensic analysis."
    },
    "answer": "A",
    "difficulty": "Khó",
    "explanation": ""
  },
  {
    "id": 597,
    "originalNum": 42,
    "chapter": "GCFE",
    "topic": "[GCFE-C02] Registry Hives, USB & Device Profiling (Nhóm 1: key)",
    "question": "An investigator examining ShellBags data notices that a specific numbered \"bag\" slot (e.g., Bag 14) currently corresponds to a folder path used by the suspect two days before the incident, and initially assumes any historical or cached data associated with \"Bag 14\" always reflects access to that same folder throughout its entire history within the hive. The investigator has not verified whether that specific bag slot number was previously assigned to a completely different folder path at an earlier point in time, before being reused (reassigned) by the shell for the current folder due to the finite number of available bag slots and the shell's slot-reuse behavior. What is the correct methodological safeguard the investigator should apply before drawing conclusions about the full historical access pattern associated with a specific bag slot number?",
    "images": [],
    "options": {
      "A": "A) A numbered bag slot is generally permanent and exclusively tied to one folder path for the life of the hive, so reuse would not really be expected.",
      "B": "B) Bag slot numbers are typically assigned once at system installation and reflect a fixed mapping that needs little further verification over time.",
      "C": "C) Because slots are a reusable resource, cross-check the slot's folder association against BagMRU structure and LastWrite times to confirm the history truly belongs to the current folder, not an earlier reused mapping.",
      "D": "D) Slot reuse is a largely theoretical concern rarely documented in real ShellBags analysis, so this kind of verification step is usually unnecessary."
    },
    "answer": "C",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 598,
    "originalNum": 43,
    "chapter": "GCFE",
    "topic": "[GCFE-C02] Registry Hives, USB & Device Profiling (Nhóm 1: key)",
    "question": "An analyst locates SSID/BSSID geolocation data cached in SOFTWARE\\Microsoft\\WlanSvc\\Interfaces\\{GUID}\\... alongside timestamped scan results referencing MAC addresses of nearby access points not necessarily connected to. When submitted to a WiFi geolocation lookup service, these BSSIDs return coordinates consistent with a specific city block. What is the most important limitation the examiner must account for before asserting the system was physically located there at the timestamp shown?",
    "images": [],
    "options": {
      "A": "WLAN scan artifacts only record access points the system successfully authenticated to, so any result returned by the lookup is inherently reliable without caveat",
      "B": "Access point MAC addresses can be spoofed by the access point owner, and WiFi geolocation databases are crowd-sourced and can contain stale or incorrect coordinates if an access point was relocated or decommissioned since last surveyed, so the result should be treated as corroborating evidence rather than definitive proof",
      "C": "WLAN scan results are never timestamped, so no temporal correlation can be made regardless of the lookup result",
      "D": "Windows only records scan results for access points broadcasting on 5GHz, making 2.4GHz-only networks like the one found here impossible to have been scanned"
    },
    "answer": "B",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 599,
    "originalNum": 44,
    "chapter": "GCFE",
    "topic": "[GCFE-C02] Registry Hives, USB & Device Profiling (Nhóm 1: key)",
    "question": "When performing triage incident response for a live Windows system, which of the following steps should be taken first?",
    "images": [],
    "options": {
      "A": "Collection of registry and user data files",
      "B": "Memory acquisition",
      "C": "Check for encryption",
      "D": "Full disk imaging"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 600,
    "originalNum": 45,
    "chapter": "GCFE",
    "topic": "[GCFE-C03] Registry Hives, USB & Device Profiling (Nhóm 2: control)",
    "question": "An analyst parsing a SYSTEM hive assumes CurrentControlSet always maps to ControlSet001, and bases conclusions about a device driver's configuration entirely on ControlSet001, without checking the Select key (Select\\Current) that actually determines which control set was active at last boot. What risk does this assumption introduce?",
    "images": [],
    "options": {
      "A": "If the Select\\Current value points to a different control set (e.g., ControlSet002) than assumed, the analyst may be analyzing configuration data from a control set that was not actually active at the time of interest, leading to incorrect conclusions about the system's actual runtime configuration.",
      "B": "There is no risk; CurrentControlSet always maps to ControlSet001 on every Windows system without exception.",
      "C": "The risk only applies to systems running Windows Server editions, not workstation editions, since only servers maintain multiple control sets.",
      "D": "ControlSet002 is always a corrupted backup and should never be analyzed under any circumstances, so the assumption is actually the correct approach"
    },
    "answer": "A",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 601,
    "originalNum": 46,
    "chapter": "GCFE",
    "topic": "[GCFE-C03] Registry Hives, USB & Device Profiling (Nhóm 2: control)",
    "question": "The SYSTEM\\Select registry key contains 0x03 (hex) in the value named Current. What does this indicate?",
    "images": [],
    "options": {
      "A": "SYSTEM\\ControlSet003 is the last known good control set registry path",
      "B": "SYSTEM\\ControlSet003 is the current control set registry path",
      "C": "SYSTEM\\ControlSet001 is an invalid registry path",
      "D": "SYSTEM\\ControlSet001 is a volatile registry path"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 602,
    "originalNum": 47,
    "chapter": "GCFE",
    "topic": "[GCFE-C03] Registry Hives, USB & Device Profiling (Nhóm 2: control)",
    "question": "During a live acquisition, an investigator captures the NTUSER.DAT hive for a suspect user account along with its companion NTUSER.DAT.LOG1 and NTUSER.DAT.LOG2 transaction log files. When later parsing the hive offline, a colleague's registry viewer reports the hive as \"dirty,\" and several MRU (Most Recently Used) list entries the investigator expected to see—based on a live view taken moments before shutdown—are missing from the offline parse. What is the most technically sound explanation and corrective action for this discrepancy?",
    "images": [],
    "options": {
      "A": "A) The MRU entries are permanently lost because MRU lists cannot be reconstructed once a hive is marked dirty; the investigator should note the limitation and proceed without them.",
      "B": "B) The hive was marked \"dirty\" because some transactions had been written to the .LOG1/.LOG2 files but not yet flushed to the primary hive file at the moment of acquisition; the investigator should replay the transaction logs against the hive using a hive-repair-capable tool before parsing, which should recover the missing MRU entries.",
      "C": "C) \"Dirty\" hive status only affects SYSTEM and SOFTWARE hives, never NTUSER.DAT, so the missing entries must be explained by a separate, unrelated cause.",
      "D": "D) The colleague's tool is malfunctioning, since a hive can never be marked dirty unless it has been intentionally corrupted by anti-forensic tooling."
    },
    "answer": "B",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 603,
    "originalNum": 48,
    "chapter": "GCFE",
    "topic": "[GCFE-C03] Registry Hives, USB & Device Profiling (Nhóm 2: control)",
    "question": "Which registry hive contains the information below?",
    "images": [
      "/images/image57.png"
    ],
    "options": {
      "A": "AMCACHE.HVE",
      "B": "NTUSER.DAT",
      "C": "SYSTEM",
      "D": "USRCLASS.DAT"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 604,
    "originalNum": 49,
    "chapter": "GCFE",
    "topic": "[GCFE-C03] Registry Hives, USB & Device Profiling (Nhóm 2: control)",
    "question": "A first responder collects a memory image, then network connection state, then the disk image, then registry hives, in that exact order, during a live-response engagement on a single workstation. Does this collection order align with sound order-of-volatility principles?",
    "images": [],
    "options": {
      "A": "No, disk images must always be captured first regardless of volatility, since they represent the most legally defensible evidence.",
      "B": "No, registry hives are more volatile than RAM and should have been collected before the memory image.",
      "C": "Yes, this order is broadly consistent with order of volatility—capturing the most volatile data (RAM, then live network state) before less volatile data (disk image, then registry hives, which also persist on disk)—though registry hives could reasonably be captured alongside or before the full disk image depending on tooling.",
      "D": "No, network connection state should always be captured last, since it changes so rapidly that early capture provides no evidentiary value."
    },
    "answer": "C",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 605,
    "originalNum": 50,
    "chapter": "GCFE",
    "topic": "[GCFE-C03] Registry Hives, USB & Device Profiling (Nhóm 2: control)",
    "question": "During live triage, an analyst's collection script fails to copy the live SYSTEM and SAM registry hives because they are locked by the OS while in use, causing the script to skip them entirely and log a generic \"access denied\" error with no further action. What does this scenario best illustrate about designing robust live-response tooling?",
    "images": [],
    "options": {
      "A": "Registry hives cannot be collected during live response under any circumstances, so skipping them was the only viable option.",
      "B": "The \"access denied\" error indicates the hives were tampered with by an attacker and should be treated as a definitive IOC without further verification.",
      "C": "Live triage tools should never attempt to collect registry hives, since only offline/dead-box acquisition can retrieve this artifact.",
      "D": "Robust live-response tooling should account for locked system files by using appropriate techniques (e.g., Volume Shadow Copy access, raw disk reads, or API-based hive extraction) rather than failing silently, since locked hives are a well-known and routinely encountered condition during live acquisition of a running Windows system."
    },
    "answer": "D",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 606,
    "originalNum": 51,
    "chapter": "GCFE",
    "topic": "[GCFE-C03] Registry Hives, USB & Device Profiling (Nhóm 2: control)",
    "question": "Which registry hive can be analyzed to map an RID (Relative Identifier) to a specific domain user on a multi-user system?",
    "images": [],
    "options": {
      "A": "USERS",
      "B": "SAM",
      "C": "CURRENT_USER",
      "D": "SYSTEM"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 607,
    "originalNum": 52,
    "chapter": "GCFE",
    "topic": "[GCFE-C03] Registry Hives, USB & Device Profiling (Nhóm 2: control)",
    "question": "What artifact on a Windows 10 host can indicate that a specific user closed a specific folder?",
    "images": [],
    "options": {
      "A": "User Account Control (UAC)",
      "B": "HKEY_LOCAL_MACHINE\\SAM",
      "C": "USRCLASS.DAT",
      "D": "NTFS metadata layer"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 608,
    "originalNum": 53,
    "chapter": "GCFE",
    "topic": "[GCFE-C04] Application Execution, Prefetch, SRUM & BAM",
    "question": "What does the unique GUID assigned to each sub-key of the UserAssist registry entry represent?",
    "images": [],
    "options": {
      "A": "File path an application was executed from",
      "B": "User that performed the execution",
      "C": "Method used to execute an application",
      "D": "Unique name of an executed application"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 609,
    "originalNum": 54,
    "chapter": "GCFE",
    "topic": "[GCFE-C04] Application Execution, Prefetch, SRUM & BAM",
    "question": "While reviewing SRUM (System Resource Usage Monitor) data at C:\\Windows\\System32\\sru\\SRUDB.dat on a Windows 10 machine, you find the {DA73FB89-3844-4B9E-9985-F4B0C8FA2999} (Network Data Usage) table showing cloudsync_agent.exe transmitted 2.3 GB and received 41 MB over a 20-minute interval bucketed at 2026-05-05 23:00:00. The {7ACBBAA3-D029-4CF6-9C29-3BB4A9DA6D2E} (Application Resource Usage) table also lists this process with matching interval timestamps. No corresponding entry exists in the browser history or standard cloud-provider sync logs for this binary/interval. Given SRUM's known behavior, which statement correctly frames the evidentiary use of this data?",
    "images": [],
    "options": {
      "A": "SRUM data is captured live and instantaneously the moment network activity occurs, so the exact timestamp of 23:00:00 can be treated as the precise second the 2.3 GB transfer began, down to sub-second accuracy.",
      "B": "SRUM aggregates resource usage into roughly hourly-rolled intervals via a background task (commonly running on a periodic timer, historically around every 60 minutes, with data also flushed at shutdown), so the 23:00:00 bucket represents accumulated usage across that interval rather than a precise start time; it is strong corroborating evidence of large outbound data transfer by this specific executable even without traditional cloud-sync logs, since SRUM tracks resource consumption independent of application-specific logging.",
      "C": "Because no browser history or standard cloud-provider logs corroborate this, the SRUM entry should be treated as unreliable, since SRUM by design only records data for processes that also appear in at least one other logging subsystem as a validation cross-check.",
      "D": "SRUM only tracks CPU and battery usage, not network data volume, so the 2.3 GB and 41 MB figures shown in this table must actually be memory page-file read/write statistics mislabeled by the parsing tool, not network transfer amounts."
    },
    "answer": "B",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 610,
    "originalNum": 55,
    "chapter": "GCFE",
    "topic": "[GCFE-C05] Shell Items, LNK Files, Jump Lists & ShellBags",
    "question": "You are validating jump list evidence on a Windows 10 system for a user accused of accessing a specific spreadsheet before its deletion. In %APPDATA%\\Microsoft\\Windows\\Recent\\AutomaticDestinations\\, you find f01b4d95cf55d32a.automaticDestinations-ms (AppID associated with Excel). Parsing it reveals a DestList stream with 12 entries, including one referencing budget_q1.xlsx with an embedded LastModified FILETIME and access counter of 3. You also examine %APPDATA%\\Microsoft\\Windows\\Recent\\CustomDestinations\\ and find a corresponding .customDestinations-ms file for the same AppID containing an embedded LNK structure that references the same file but was clearly pinned by the user (Pinned = true in a separate flag). Which statement correctly distinguishes the evidentiary value of these two jump list types?",
    "images": [],
    "options": {
      "A": "AutomaticDestinations entries are generated automatically by the OS whenever a file is opened through the associated application (reflecting genuine access history with an access counter and DestList ordering), while CustomDestinations entries reflect items the user explicitly pinned to the taskbar/Start jump list, which persist independent of actual recent access and can remain long after the access-history entry ages out.",
      "B": "CustomDestinations entries are automatically generated on every file open, while AutomaticDestinations entries only exist for items the user manually pins, meaning the access counter of 3 in this case actually reflects pin/unpin cycles rather than file opens.",
      "C": "Both jump list types are functionally identical in Windows 10 and were only split into two folders for backward compatibility with Windows 7; the presence of a file in either folder carries the same evidentiary weight regarding user-initiated access.",
      "D": "AutomaticDestinations entries only populate when a file is opened via a UNC network path, while CustomDestinations entries populate for local file access, so the presence of budget_q1.xlsx in AutomaticDestinations here indicates it was accessed exclusively from a network share, not the local disk."
    },
    "answer": "A",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 611,
    "originalNum": 56,
    "chapter": "GCFE",
    "topic": "[GCFE-C05] Shell Items, LNK Files, Jump Lists & ShellBags",
    "question": "An investigator finds an LNK (shortcut) file in a suspect's Recent folder pointing to a target file that resided on a USB removable drive with a specific volume serial number and drive label embedded within the LNK's data structure. The corresponding USB device is no longer available for examination, but the investigator wants to determine what can still be established from the LNK file alone. What can the investigator most reliably establish purely from this single LNK file's structure, without the physical device present?",
    "images": [],
    "options": {
      "A": "A) The LNK file proves specifically which individual was logged in and personally double-clicked the target file, ruling out any automated or background process.",
      "B": "B) LNK files never embed information about removable or external storage devices, so no device-specific data could exist in this particular file's structure.",
      "C": "C) The embedded volume serial number, label, and path support that a file with this name once existed on a specific removable device and was accessed from it near the LNK's own timestamps.",
      "D": "D) The LNK file's timestamps always reflect exactly when the target file was originally created, rather than when the shortcut or access itself occurred."
    },
    "answer": "C",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 612,
    "originalNum": 57,
    "chapter": "GCFE",
    "topic": "[GCFE-C05] Shell Items, LNK Files, Jump Lists & ShellBags",
    "question": "An investigator finds extensive ShellBags evidence (BagMRU/Bags structures in USRCLASS.DAT and NTUSER.DAT) showing that a suspect repeatedly browsed to a specific folder path on a now-disconnected external hard drive containing a large number of sensitive files, with the ShellBags entries showing multiple distinct LastWrite timestamps across several dates. The investigator's draft report states that this ShellBags evidence \"proves the suspect opened and read the specific sensitive files contained within that folder.\" What is the most significant overstatement in the draft report's conclusion, and how should it be corrected?",
    "images": [],
    "options": {
      "A": "A) ShellBags mainly record folder navigation and view settings, not that a specific file inside was opened; the report should describe folder browsing unless separate file-level artifacts support more.",
      "B": "B) The draft conclusion is essentially accurate as written, since ShellBags entries directly log each individual file a user selected and opened within a browsed folder.",
      "C": "C) ShellBags are generated only when individual files, rather than folders, are opened, so the report actually understates what the evidence shows.",
      "D": "D) ShellBags data generally cannot exist for folders on removable or disconnected drives, so this evidence likely originated from an unrelated internal source."
    },
    "answer": "A",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 613,
    "originalNum": 58,
    "chapter": "GCFE",
    "topic": "[GCFE-C06] Browser Forensics, Email, Search & Event Logs",
    "question": "An investigator examining a suspect's use of Chrome InPrivate/Incognito browsing recovers artifacts from the WebCacheV01.dat and process memory captured during a live response, including URL strings and page titles for a shopping website, even though no corresponding entries exist in the on-disk History SQLite database. What is the correct explanation for this discovery?",
    "images": [],
    "options": {
      "A": "Incognito mode writes browsing history to WebCacheV01.dat instead of the SQLite History database as an intentional design choice for Internet Explorer compatibility",
      "B": "Incognito/InPrivate browsing prevents Chrome from writing persistent History database entries to disk, but transient artifacts such as in-memory data structures, DNS cache, and certain cache/session-recovery structures may still be captured if memory is imaged during or shortly after the session, and WebCacheV01.dat in this case likely reflects a separate application (e.g., Edge legacy/IE) rather than Chrome incognito activity",
      "C": "This proves Chrome incognito mode has been fully defeated and no longer offers any privacy protection whatsoever",
      "D": "WebCacheV01.dat is Chrome's incognito-specific cache file and always logs incognito activity by default"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 614,
    "originalNum": 59,
    "chapter": "GCFE",
    "topic": "[GCFE-C06] Browser Forensics, Email, Search & Event Logs",
    "question": "An examiner reviewing Firefox's places.sqlite alongside cookies.sqlite finds that the moz_historyvisits table shows a visit_type of 7 (TRANSITION_DOWNLOAD) for a URL at 2024-03-19 16:45:02, and separately locates a matching entry in Firefox's downloads metadata (stored in places.sqlite under moz_annos/moz_places in modern versions) referencing a target file path in the Downloads folder. However, the file itself is absent from disk and does not appear in $Recycle.Bin or $UsnJrnl. What is the most defensible conclusion given all these facts together?",
    "images": [],
    "options": {
      "A": "Since $UsnJrnl shows no delete record, the download must still exist somewhere on a different volume not yet examined, and no further conclusion can be drawn",
      "B": "The visit_type value of 7 is invalid for downloads and indicates database corruption, invalidating the entire finding",
      "C": "The file was browser-downloaded to the recorded path around 16:45:02, but its absence from disk with no corroborating $UsnJrnl or $Recycle.Bin deletion record suggests the download may not have completed successfully, was redirected/cancelled, or the relevant journal/volume data has since rolled over or the file was removed via a mechanism not captured by the examined journal window, warranting further artifacts (e.g., $LogFile, browser download state field) before concluding deliberate deletion",
      "D": "Firefox never actually writes files to the Downloads folder immediately, explaining why no on-disk file exists at any point"
    },
    "answer": "C",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 615,
    "originalNum": 60,
    "chapter": "GCFE",
    "topic": "[GCFE-C06] Browser Forensics, Email, Search & Event Logs",
    "question": "An investigator examining a suspect's Dropbox local client database extracts a \"host_id\" (or equivalent per-installation authentication token/identifier) value from the local configuration database. The investigator wants to use this value to directly request account activity data from Dropbox via a legal process (e.g., subpoena or search warrant), believing the host_id functions similarly to a simple username. What is the most accurate understanding of the host_id's forensic significance and appropriate use?",
    "images": [],
    "options": {
      "A": "A) The host_id functions as a stored plaintext password, so it could be used to log directly into the account without pursuing any formal legal process.",
      "B": "B) This identifier has little forensic value and should be omitted from the report, since it cannot be reliably tied to any specific Dropbox account.",
      "C": "C) The host_id can corroborate that a specific installation was linked to a given account, but it is not a login credential; it should support, not replace, a proper legal request to Dropbox.",
      "D": "D) The host_id value changes at random with every sync cycle, making it of little use for correlating a specific installation to an account over time."
    },
    "answer": "C",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 616,
    "originalNum": 61,
    "chapter": "GCFE",
    "topic": "[GCFE-C06] Browser Forensics, Email, Search & Event Logs",
    "question": "An investigator examining a Windows workstation with the iCloud for Windows client installed finds an iCloud Drive folder containing files, alongside a locally cached Photos library. The investigator assumes this local Windows-based evidence provides a complete picture equivalent to what would be found by directly examining the suspect's associated iPhone or by obtaining data directly from Apple via legal process, and does not pursue any additional iCloud account-level or device-level requests. What is the most significant limitation of this assumption?",
    "images": [],
    "options": {
      "A": "A) The Windows client only reflects the features enabled and data cached on that installation, not necessarily the full account contents, so device examination or a request to Apple may still be warranted.",
      "B": "B) The Windows iCloud client always downloads and retains a full, unabridged copy of every category of data stored in the account, making further requests unnecessary.",
      "C": "C) iCloud for Windows cannot interact with Photos data under any circumstances, so any photos present in this scenario must come from an unrelated source.",
      "D": "D) iCloud account data can only be examined by physically seizing an Apple-manufactured device; a Windows-based client cannot hold relevant iCloud data."
    },
    "answer": "A",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 617,
    "originalNum": 62,
    "chapter": "GCFE",
    "topic": "[GCFE-C06] Browser Forensics, Email, Search & Event Logs",
    "question": "An investigator attempting a full forensic acquisition of a suspect's OneDrive account contents from a single seized workstation encounters two challenges: (1) numerous files exist only as cloud-only Files On Demand placeholders with no locally cached content recoverable from the disk image, and (2) direct API-based cloud acquisition using the suspect's saved credentials fails because the account is protected by multi-factor authentication (MFA), and the investigator does not possess the suspect's second-factor device or backup codes. Given these two challenges, what is the most appropriate combination of next steps?",
    "images": [],
    "options": {
      "A": "A) Acquisition of the cloud-only content is effectively closed off once local disk-based collection and credential-based API access have both failed, with no remaining avenue.",
      "B": "B) Automated password-guessing against the account is a reasonable way to work around the MFA barrier once other collection methods have been exhausted.",
      "C": "C) The cloud-only placeholder files fall outside the investigation's practical scope simply because their content is absent from the local disk image.",
      "D": "D) Pursue legal process directed at the provider, along with proper authorization to complete MFA-protected access, since local acquisition and saved credentials alone cannot retrieve cloud-resident-only content."
    },
    "answer": "D",
    "difficulty": "Khó",
    "explanation": ""
  },
  {
    "id": 618,
    "originalNum": 63,
    "chapter": "GCFE",
    "topic": "[GCFE-C06] Browser Forensics, Email, Search & Event Logs",
    "question": "A triage lead is designing a live-response collection profile to detect ransomware precursor activity (e.g., credential dumping, lateral movement staging) across hundreds of endpoints within a tight window. The profile currently only collects browser history and installed application lists. What is the most significant gap in this triage profile for the stated goal?",
    "images": [],
    "options": {
      "A": "The profile omits artifacts most relevant to precursor activity—such as Prefetch/Amcache (execution evidence), Windows Event Logs (authentication/PowerShell activity), and $UsnJrnl (recent file activity)—which are far more indicative of credential dumping or lateral movement than browser history or installed applications alone.",
      "B": "The profile is adequate as-is, since browser history reliably reveals ransomware precursor activity in the vast majority of cases.",
      "C": "The profile should be expanded only to include full disk images of all endpoints, since targeted artifact collection is never sufficient for ransomware investigations.",
      "D": "Installed application lists are irrelevant to any forensic investigation and should be removed rather than supplemented."
    },
    "answer": "A",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 619,
    "originalNum": 64,
    "chapter": "GCFE",
    "topic": "[GCFE-C06] Browser Forensics, Email, Search & Event Logs",
    "question": "An investigator building a single consolidated \"user cloud storage activity\" timeline for a suspect who used OneDrive, Dropbox, and Google Drive for Desktop simultaneously combines timestamp data extracted from all three services' local artifacts directly into one spreadsheet, without first confirming the native timestamp format/epoch used by each artifact source (e.g., Windows FILETIME for some registry/NTFS-derived data, Unix epoch seconds for some SQLite fields, and potentially different time zone handling across the three services' local databases). What is the most significant risk in this approach?",
    "images": [],
    "options": {
      "A": "A) All forensic artifacts across different cloud storage services use one identical timestamp format and time zone convention, so no conversion step would normally be required.",
      "B": "B) Different sources may use different native timestamp formats and time zone handling; combining them without normalizing to a common reference risks silently misordering events across services.",
      "C": "C) SQLite databases used by these clients are not capable of storing timestamp values at all, so this scenario could not really occur as described.",
      "D": "D) Correlating activity across multiple cloud services in a single timeline is not a valid forensic technique, regardless of how carefully timestamps are normalized."
    },
    "answer": "B",
    "difficulty": "Khó",
    "explanation": ""
  },
  {
    "id": 620,
    "originalNum": 65,
    "chapter": "GCFE",
    "topic": "[GCFE-C06] Browser Forensics, Email, Search & Event Logs",
    "question": "An analyst is examining LevelDB files under a Chrome profile's IndexedDB directory for a specific origin and finds .ldb and .log files containing key-value pairs with snappy-compressed values. One .log file (the active write-ahead log not yet compacted into an .ldb file) contains a record referencing a deleted chat message that no longer appears in the application's UI. Why might this deleted record still be recoverable from the .log file?",
    "images": [],
    "options": {
      "A": "LevelDB's log-structured storage means deletions are typically recorded as tombstone markers or the old key-value pair simply remains in the log/older SST files until compaction physically removes it, so deleted data can persist and be recoverable until a compaction cycle overwrites or purges it",
      "B": "Chrome deliberately retains one backup copy of every deleted IndexedDB record for exactly 30 days for recovery purposes",
      "C": "The .log file is immutable and cannot contain deleted records; this must be a record that was never actually deleted from the application",
      "D": "Snappy compression prevents true deletion, meaning no LevelDB record can ever be deleted once written"
    },
    "answer": "A",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 621,
    "originalNum": 66,
    "chapter": "GCFE",
    "topic": "[GCFE-C06] Browser Forensics, Email, Search & Event Logs",
    "question": "While reconstructing a session timeline, an investigator finds the following Event IDs from the Microsoft-Windows-TerminalServices-LocalSessionManager%4Operational log, all bearing Session ID 3: Event ID 21 (Session logon succeeded) at 10:05:01, Event ID 24 (Session has been disconnected) at 10:47:33, Event ID 25 (Session reconnection succeeded) at 11:15:09, and Event ID 23 (Session logoff succeeded) at 11:52:40. Based strictly on this sequence, which statement is accurate?",
    "images": [],
    "options": {
      "A": "The user logged on twice, once at 10:05:01 and again at 11:15:09, representing two entirely separate authentication events with separate Logon IDs",
      "B": "The RDP session was disconnected without logging off at 10:47:33 (e.g., closing the RDP client) and then reconnected to the same still-active session at 11:15:09, with final logoff at 11:52:40",
      "C": "Event ID 24 indicates the account was locked out due to failed password attempts",
      "D": "The presence of Event ID 25 without a preceding Event ID 4625 proves the reconnection used cached credentials obtained through pass-the-hash"
    },
    "answer": "B",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 622,
    "originalNum": 67,
    "chapter": "GCFE",
    "topic": "[GCFE-C06] Browser Forensics, Email, Search & Event Logs",
    "question": "An investigator parsing the SAM hive for a specific local user account finds: Login Count = 112, Last Login = 2026-05-14 09:12:07, Last Failed Login = 2026-05-19 23:47:51 (three failed attempts recorded immediately prior, per the F-value bad password count field), and the account is not currently locked out. The local password policy (from the SAM's account policy data) specifies a lockout threshold of 5 failed attempts. What is the most defensible interpretation of these combined findings?",
    "images": [],
    "options": {
      "A": "A) The account must have been compromised via a successful brute-force attack, since any failed login attempts recorded in the SAM automatically indicate a successful subsequent compromise.",
      "B": "B) The three recorded failed attempts fall short of the configured 5-attempt lockout threshold, so the account correctly remains unlocked; this is consistent with either a legitimate user mistyping a password or a limited unsuccessful attack attempt, and should be correlated with Security Event Log entries (e.g., Event ID 4625) around 2026-05-19 23:47 to determine the source and nature of the attempts before concluding further.",
      "C": "C) The Login Count field is unrelated to authentication activity and instead tracks the number of times the account's password was changed.",
      "D": "D) Because Last Login postdates Last Failed Login numerically in the hive's binary layout, the failed login data should be disregarded as stale and unreliable."
    },
    "answer": "B",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 623,
    "originalNum": 68,
    "chapter": "GCFE",
    "topic": "[GCFE-C06] Browser Forensics, Email, Search & Event Logs",
    "question": "A triage lead must decide which of three collection strategies to standardize across the SOC for endpoint scoping: (1) full disk image of every flagged host, (2) targeted artifact collection package scoped to common IOC categories, or (3) manual, ad hoc collection decided independently by each analyst per case. The SOC handles roughly 30 suspected-compromise cases per month across a distributed workforce. Which approach best balances thoroughness, speed, and consistency for this SOC's needs?",
    "images": [],
    "options": {
      "A": "Strategy 1, since full imaging is always superior and time/resource cost should never influence early-stage investigative decisions.",
      "B": "Strategy 3, since giving each analyst full discretion produces the most tailored and accurate results for every unique case.",
      "C": "None of the strategies are adequate; the SOC should outsource all triage to a third-party vendor regardless of cost.",
      "D": "Strategy 2, since a standardized targeted collection package scales across many concurrent cases, ensures consistency between analysts, and still supports rapid scoping decisions, with full imaging reserved for hosts confirmed to warrant deeper analysis."
    },
    "answer": "D",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 624,
    "originalNum": 69,
    "chapter": "GCFE",
    "topic": "[GCFE-C06] Browser Forensics, Email, Search & Event Logs",
    "question": "Examine the image of a Firefox Cache item below. What is being identified in the box?",
    "images": [
      "/images/image58.png"
    ],
    "options": {
      "A": "The HTTP response header associated with the cache file",
      "B": "The cookie values set by the server when transferring the file",
      "C": "The date the file was last modified on the local system",
      "D": "The metadata describing the location where the file is stored locally"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 625,
    "originalNum": 70,
    "chapter": "GCFE",
    "topic": "[GCFE-C06] Browser Forensics, Email, Search & Event Logs",
    "question": "An analyst has captured memory from a target host and uses EDD to determine that the drive is encrypted. Which option will acquire the disk in an unencrypted state?",
    "images": [],
    "options": {
      "A": "Image the physical drive",
      "B": "Capture %WINDIR%/*.dmp files",
      "C": "Capture the hibernation and page files",
      "D": "Image the logical drive"
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 626,
    "originalNum": 71,
    "chapter": "GCFE",
    "topic": "[GCFE-C06] Browser Forensics, Email, Search & Event Logs",
    "question": "An investigator extracts a binary blob from a Google Drive for Desktop local database field that appears to be encoded using Google's Protocol Buffers (Protobuf) format. Without access to the original .proto schema definition used by the application, the investigator attempts to manually interpret the raw bytes by guessing which byte sequences correspond to which fields, based on visual inspection alone. What is the most significant risk in this manual, schema-less interpretation approach?",
    "images": [],
    "options": {
      "A": "A) Without the original schema, field numbers and wire types in the raw bytes carry no embedded field names, so manual guessing risks misreading data; proper parsing needs a validated schema or careful reverse engineering.",
      "B": "B) Protobuf data is generally stored as uncompressed plain text, so visually inspecting the raw bytes is a broadly reliable way to parse it without needing a schema.",
      "C": "C) Data encoded in Protobuf format cannot be examined by forensic tooling at all, regardless of whether a matching schema is eventually obtained.",
      "D": "D) Every Protobuf implementation follows one universal, self-describing field layout, so a missing schema has little practical effect on parsing accuracy."
    },
    "answer": "A",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 627,
    "originalNum": 72,
    "chapter": "GCFE",
    "topic": "[GCFE-C06] Browser Forensics, Email, Search & Event Logs",
    "question": "A junior examiner building an analysis workstation mounts a suspect's E01 image directly as a writable volume so she can \"quickly browse files in Explorer\" before running her forensic toolkit, reasoning this is fine since she already verified the hash of the E01 file itself. What is the most significant flaw in this approach from a sound forensic-framework perspective?",
    "images": [],
    "options": {
      "A": "E01 files cannot be mounted on Windows 11 analysis workstations, so this workflow is technically infeasible.",
      "B": "Verifying the hash of the E01 container is unnecessary; only the hash of the extracted logical files matters for admissibility.",
      "C": "Mounting an image read-only is forbidden by forensic best practice; images must always be restored to physical media first.",
      "D": "Mounting the volume as writable and browsing it in Explorer can alter metadata such as last-access timestamps, undermining evidentiary integrity even though the original E01 hash remains unchanged."
    },
    "answer": "D",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 628,
    "originalNum": 73,
    "chapter": "GCFE",
    "topic": "[GCFE-C06] Browser Forensics, Email, Search & Event Logs",
    "question": "An analyst is responding to an incident. The suspect was using their Windows desktop computer with Firefox and \"Private Browsing\" enabled. The attack was interrupted when it was detected, and the browser windows are still open. What can be performed to capture the most in-depth data from the suspect's browser session?",
    "images": [],
    "options": {
      "A": "Collect the contents of the computer's RAM",
      "B": "Run netstat -n in a command prompt on the computer and copy the results",
      "C": "Take screen captures of each open browser window",
      "D": "Copy the contents of the computer's C:\\Users\\*\\AppData\\Mozilla\\Firefox folders"
    },
    "answer": "A",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 629,
    "originalNum": 1,
    "chapter": "GCIA",
    "topic": "[GCIA-C01] Network Architecture, TAP/SPAN & Traffic Monitoring",
    "question": "What is a key advantage of using a network TAP (Test Access Point) over a SPAN (Switched Port Analyzer) port for traffic collection?",
    "images": [],
    "options": {
      "A": "TAPs are built into all network switches by default.",
      "B": "TAPs are a passive, dedicated hardware device that reliably copies all traffic (including errors) without affecting the production link, whereas SPAN ports can drop packets under high load.",
      "C": "TAPs can actively block malicious traffic, while SPAN ports are read-only.",
      "D": "SPAN ports can only copy inbound traffic, while TAPs can copy both inbound and outbound."
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 630,
    "originalNum": 2,
    "chapter": "GCIA",
    "topic": "[GCIA-C01] Network Architecture, TAP/SPAN & Traffic Monitoring",
    "question": "What fundamental difference distinguishes Zeek from traditional signature-based IDS/IPS solutions like Snort?",
    "images": [],
    "options": {
      "A": "Zeek is closed-source and computationally expensive.",
      "B": "Zeek is an event-driven network traffic analysis framework that generates rich log files of network activity.",
      "C": "Zeek relies solely on BPF filters for all protocol analysis.",
      "D": "Zeek can only analyze UDP traffic."
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 631,
    "originalNum": 3,
    "chapter": "GCIA",
    "topic": "[GCIA-C01] Network Architecture, TAP/SPAN & Traffic Monitoring",
    "question": "An analyst suspects an internal host is communicating with a malicious command-and-control server using non-standard ports. Which analysis method is most effective for detecting this activity?",
    "images": [],
    "options": {
      "A": "Filtering only for destination port 80 and 443 traffic",
      "B": "Checking host system time settings",
      "C": "Disabling all network TAPs and inline sensors",
      "D": "Inspecting protocol headers to identify mismatches between application protocol structures and expected port assignments"
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 632,
    "originalNum": 4,
    "chapter": "GCIA",
    "topic": "[GCIA-C01] Network Architecture, TAP/SPAN & Traffic Monitoring",
    "question": "Which characteristic distinguishes network flow data (NetFlow/IPFIX) from full packet capture data?",
    "images": [],
    "options": {
      "A": "Flow data captures only IP Header and Transport Layer Header but does not capture payload.",
      "B": "Flow data records the entire payload content for every connection.",
      "C": "Flow data records metadata records describing connections (bytes, packets, ports) but records absolutely no packet content.",
      "D": "Packets are stored in binary format, but flow data is typically stored in a plain text format for easy searching and analysing."
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 633,
    "originalNum": 5,
    "chapter": "GCIA",
    "topic": "[GCIA-C01] Network Architecture, TAP/SPAN & Traffic Monitoring",
    "question": "To ensure that an IDS sensor is virtually impossible to attack, the interface used to monitor network traffic should have what specific configuration?",
    "images": [],
    "options": {
      "A": "It must be connected to an isolated network with a private IP address.",
      "B": "It should not be assigned an IP address.",
      "C": "It must be connected to a span port on a switch.",
      "D": "It should be configured to fail open if power is lost."
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 634,
    "originalNum": 6,
    "chapter": "GCIA",
    "topic": "[GCIA-C01] Network Architecture, TAP/SPAN & Traffic Monitoring",
    "question": "To monitor lateral movement and \"east-west\" traffic within an internal network segment, where should monitoring sensors primarily be placed?",
    "images": [],
    "options": {
      "A": "Outside the edge firewall facing the public Internet",
      "B": "On the authoritative external DNS server",
      "C": "Directly on the ISP edge router",
      "D": "On internal switch mirror/SPAN ports or TAPs connected to key internal subnets"
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 635,
    "originalNum": 7,
    "chapter": "GCIA",
    "topic": "[GCIA-C01] Network Architecture, TAP/SPAN & Traffic Monitoring",
    "question": "What is the primary function of the SiLK (System for Internet-Level Knowledge) tool suite?",
    "images": [],
    "options": {
      "A": "It is a full-packet capture and analysis tool similar to Wireshark.",
      "B": "It is a signature-based IDS similar to Snort.",
      "C": "It is a toolset specifically designed for the efficient collection, storage, and analysis of large volumes of NetFlow data.",
      "D": "It is an EDR (Endpoint Detection and Response) agent."
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 636,
    "originalNum": 8,
    "chapter": "GCIA",
    "topic": "[GCIA-C01] Network Architecture, TAP/SPAN & Traffic Monitoring",
    "question": "What distinguishing capability does an IDS Load Balancer (Packet Broker) offer that a simple aggregating tap generally does not?",
    "images": [],
    "options": {
      "A": "The ability to distribute the load across multiple sensors based on sessions/streams.",
      "B": "The guarantee that no packets will be dropped.",
      "C": "The ability to monitor traffic exceeding 100 Gbps.",
      "D": "The function of rewriting the destination MAC address for all frames."
    },
    "answer": "A",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 637,
    "originalNum": 9,
    "chapter": "GCIA",
    "topic": "[GCIA-C01] Network Architecture, TAP/SPAN & Traffic Monitoring",
    "question": "In the context of large-scale network analysis, what is the primary benefit of data visualization?",
    "images": [],
    "options": {
      "A": "It replaces the need for network monitoring tools like Zeek or Snort.",
      "B": "It can help analysts quickly identify patterns, trends, and outliers (anomalies) in massive datasets that would be impossible to spot in raw logs or tables.",
      "C": "It automatically blocks malicious IP addresses found in the data.",
      "D": "It creates a legally admissible report for network forensics."
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 638,
    "originalNum": 10,
    "chapter": "GCIA",
    "topic": "[GCIA-C02] TCP/IP Headers, IPv4/IPv6 & Layer 2/3 Analysis (Nhóm 1: arp)",
    "question": "During a Man-in-the-Middle (MiTM) attack, an analyst observes a flood of unsolicited ARP replies on the local network. These packets map the gateway's IP address to the attacker's MAC address. What is the specific name of this Layer 2 attack?",
    "images": [],
    "options": {
      "A": "MAC Flooding",
      "B": "IP Spoofing",
      "C": "ARP Cache Poisoning",
      "D": "ICMP Redirect"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 639,
    "originalNum": 11,
    "chapter": "GCIA",
    "topic": "[GCIA-C02] TCP/IP Headers, IPv4/IPv6 & Layer 2/3 Analysis (Nhóm 1: arp)",
    "question": "An attacker attempts to verify host availability using diagnostic network requests. Which ICMP Type and Code combination represents a standard Echo Request?",
    "images": [],
    "options": {
      "A": "Type 0, Code 0",
      "B": "Type 3, Code 3",
      "C": "Type 8, Code 0",
      "D": "Type 11, Code 0"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 640,
    "originalNum": 12,
    "chapter": "GCIA",
    "topic": "[GCIA-C02] TCP/IP Headers, IPv4/IPv6 & Layer 2/3 Analysis (Nhóm 1: arp)",
    "question": "Why is ARP susceptible to spoofing and cache poisoning attacks?",
    "images": [],
    "options": {
      "A": "It does not support encryption or digital signature.",
      "B": "It is stateless and does not validate the authenticity of the sender.",
      "C": "ARP requests are sent via multicast, making them easily intercepted.",
      "D": "It relies exclusively on the Ethernet Type field for identification."
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 641,
    "originalNum": 13,
    "chapter": "GCIA",
    "topic": "[GCIA-C02] TCP/IP Headers, IPv4/IPv6 & Layer 2/3 Analysis (Nhóm 1: arp)",
    "question": "Why does the Windows 'tracert' command rely on receiving an ICMP Time Exceeded (Type 11, Code 0) message from intermediate routers?",
    "images": [],
    "options": {
      "A": "To detect the presence of an IDS/IPS running inline.",
      "B": "To establish a two-way connection for a TCP session.",
      "C": "The error message reveals the IP address of the router that decremented the initial low IP Time to Live (TTL) to zero.",
      "D": "To determine the largest permissible UDP payload size (EDNS)."
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 642,
    "originalNum": 14,
    "chapter": "GCIA",
    "topic": "[GCIA-C02] TCP/IP Headers, IPv4/IPv6 & Layer 2/3 Analysis (Nhóm 1: arp)",
    "question": "The Server Message Block (SMB) protocol is a common target for which type of network attack?",
    "images": [],
    "options": {
      "A": "DNS Amplification",
      "B": "ICMP Tunneling",
      "C": "Lateral movement and remote code execution (e.g., WannaCry, NotPetya).",
      "D": "HTTP-based SQL Injection."
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 643,
    "originalNum": 15,
    "chapter": "GCIA",
    "topic": "[GCIA-C02] TCP/IP Headers, IPv4/IPv6 & Layer 2/3 Analysis (Nhóm 1: arp)",
    "question": "An analyst observes a high volume of DNS TXT record responses containing long Base64 encoded strings coming from an external server. What is the most likely risk?",
    "images": [],
    "options": {
      "A": "Unauthorized ARP table modification",
      "B": "ICMP echo flood attack",
      "C": "Covert data exfiltration or tunneling via DNS",
      "D": "Rogue DHCP server advertisement"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 644,
    "originalNum": 16,
    "chapter": "GCIA",
    "topic": "[GCIA-C02] TCP/IP Headers, IPv4/IPv6 & Layer 2/3 Analysis (Nhóm 1: arp)",
    "question": "Which mechanism in IPv6 replaces the IPv4 Address Resolution Protocol (ARP) for discovering link-layer addresses on a local subnet?",
    "images": [],
    "options": {
      "A": "Domain Name System (DNS)",
      "B": "Neighbor Discovery Protocol (NDP)",
      "C": "Dynamic Host Configuration Protocol (DHCPv6)",
      "D": "Internet Group Management Protocol (IGMP)"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 645,
    "originalNum": 17,
    "chapter": "GCIA",
    "topic": "[GCIA-C03] TCP/IP Headers, IPv4/IPv6 & Layer 2/3 Analysis (Nhóm 2: header)",
    "question": "When an IPv4 packet includes IP Options, what crucial difference is there compared to a standard 20-byte IPv4 header?",
    "images": [],
    "options": {
      "A": "The Type of Service (ToS) field is always zeroed out.",
      "B": "The Time to Live (TTL) field must be set to 64.",
      "C": "The header length field (IHL) will contain a value greater than 5, and the first option will start at the 20th byte offset.",
      "D": "Fragmentation is always enabled, requiring the DF flag to be cleared."
    },
    "answer": "C",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 646,
    "originalNum": 18,
    "chapter": "GCIA",
    "topic": "[GCIA-C03] TCP/IP Headers, IPv4/IPv6 & Layer 2/3 Analysis (Nhóm 2: header)",
    "question": "An analyst capturing packets with tcpdump wants to isolate all traffic related to an IP fragmentation attack. Which two fields in the IPv4 header are most crucial for reassembling and analyzing these fragments?",
    "images": [],
    "options": {
      "A": "Total Length and Protocol",
      "B": "Identification and Fragment Offset",
      "C": "Flags (DF, MF) and Time to Live (TTL)",
      "D": "Header Checksum and Source Address"
    },
    "answer": "B",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 647,
    "originalNum": 19,
    "chapter": "GCIA",
    "topic": "[GCIA-C03] TCP/IP Headers, IPv4/IPv6 & Layer 2/3 Analysis (Nhóm 2: header)",
    "question": "Which of the following fields must be recomputed by an intermediate router for every hop, requiring the router to validate the checksum and update it before forwarding the packet?",
    "images": [],
    "options": {
      "A": "IP Identification Number.",
      "B": "Fragment Offset Value.",
      "C": "Time to Live (TTL).",
      "D": "Total IP Packet Length."
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 648,
    "originalNum": 20,
    "chapter": "GCIA",
    "topic": "[GCIA-C03] TCP/IP Headers, IPv4/IPv6 & Layer 2/3 Analysis (Nhóm 2: header)",
    "question": "If a router determines that a packet must be fragmented but the Don't Fragment (DF) flag is set, it discards the packet. What function is the sending host typically attempting to perform by setting the DF flag in the first place?",
    "images": [],
    "options": {
      "A": "Forcing the router to use a smaller IP Identification Number.",
      "B": "Path MTU Discovery, to determine the smallest Maximum Transmission Unit (MTU) on the path to the destination.",
      "C": "Activating the IP Security Bit (Evil Bit).",
      "D": "Enabling TCP Segmentation Offload (TSO)."
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 649,
    "originalNum": 21,
    "chapter": "GCIA",
    "topic": "[GCIA-C03] TCP/IP Headers, IPv4/IPv6 & Layer 2/3 Analysis (Nhóm 2: header)",
    "question": "Why must the IPv4 header checksum be recalculated by each intermediate router as a packet traverses the network?",
    "images": [],
    "options": {
      "A": "The payload content changes at every hop.",
      "B": "The source IP address is updated by each router.",
      "C": "The Time to Live (TTL) field is decremented at each hop.",
      "D": "The destination MAC address remains constant throughout transit."
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 650,
    "originalNum": 22,
    "chapter": "GCIA",
    "topic": "[GCIA-C03] TCP/IP Headers, IPv4/IPv6 & Layer 2/3 Analysis (Nhóm 2: header)",
    "question": "If a packet is fragmented (normal, non-malicious fragmentation), where is the transport protocol header (e.g., TCP, UDP, or ICMP header) located within the fragment train?",
    "images": [],
    "options": {
      "A": "It is copied to all fragments.",
      "B": "It is contained only in the fragment with the highest Fragment Offset value.",
      "C": "It is contained exclusively in the first fragment (offset 0), which is why filtering on port numbers often reveals only the first fragment.",
      "D": "It is contained in all fragments except the first one."
    },
    "answer": "C",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 651,
    "originalNum": 23,
    "chapter": "GCIA",
    "topic": "[GCIA-C03] TCP/IP Headers, IPv4/IPv6 & Layer 2/3 Analysis (Nhóm 2: header)",
    "question": "In the context of de-encapsulation, which type of length determination is characteristic of the standard Ethernet II header, and why?",
    "images": [],
    "options": {
      "A": "Variable length, because it may include VLAN tags.",
      "B": "Derived length, calculated from the IP Total Length and the IP Header Length.",
      "C": "Implied length (fixed size), because its standard 14-byte size is inherent to the protocol and not explicitly stated in a field.",
      "D": "Explicit length, determined by the EtherType field."
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 652,
    "originalNum": 24,
    "chapter": "GCIA",
    "topic": "[GCIA-C03] TCP/IP Headers, IPv4/IPv6 & Layer 2/3 Analysis (Nhóm 2: header)",
    "question": "The IPv4 Header Length (IHL) is a 4-bit field. To write a BPF filter that specifically checks if the IHL value is greater than 5 (indicating IP Options), why is bit masking required?",
    "images": [],
    "options": {
      "A": "BPF requires single quotes for non-Windows systems, which complicates arithmetic.",
      "B": "The IHL shares a byte boundary (offset 0) with the 4-bit IP Version, and masking is needed to nullify the IP Version value.",
      "C": "The BPF offset notation defaults to 2 contiguous bytes, necessitating masking for single-byte fields.",
      "D": "Hexadecimal values (0x) are not natively supported by BPF without masking."
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 653,
    "originalNum": 25,
    "chapter": "GCIA",
    "topic": "[GCIA-C03] TCP/IP Headers, IPv4/IPv6 & Layer 2/3 Analysis (Nhóm 2: header)",
    "question": "An IPv4 packet arrives with an IP Version number (high-order nibble of the first byte) that is not 4 or 6. According to RFC 1122 guidance regarding the receiving host, what action is mandated?",
    "images": [],
    "options": {
      "A": "The host must send an ICMP Protocol Unreachable message back to the sender.",
      "B": "The host should attempt to negotiate a known version via an IP Option.",
      "C": "The packet must be passed up to the Transport Layer for further verification.",
      "D": "The packet must be silently discarded."
    },
    "answer": "D",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 654,
    "originalNum": 26,
    "chapter": "GCIA",
    "topic": "[GCIA-C03] TCP/IP Headers, IPv4/IPv6 & Layer 2/3 Analysis (Nhóm 2: header)",
    "question": "What is hex value of the protocol number found at the 9th byte offset of the IPv4 header that specifically indicates the encapsulated transport layer is UDP?",
    "images": [],
    "options": {
      "A": "0x01",
      "B": "0x06",
      "C": "0x11",
      "D": "0x32"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 655,
    "originalNum": 27,
    "chapter": "GCIA",
    "topic": "[GCIA-C03] TCP/IP Headers, IPv4/IPv6 & Layer 2/3 Analysis (Nhóm 2: header)",
    "question": "The IPv4 Header Length (IHL) field has a maximum possible hexadecimal value of 0xF (decimal 15). What is the maximum size of the IPv4 header, expressed in bytes?",
    "images": [],
    "options": {
      "A": "15 bytes",
      "B": "30 bytes",
      "C": "40 bytes",
      "D": "60 bytes"
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 656,
    "originalNum": 28,
    "chapter": "GCIA",
    "topic": "[GCIA-C03] TCP/IP Headers, IPv4/IPv6 & Layer 2/3 Analysis (Nhóm 2: header)",
    "question": "How does IP fragmentation evasion attempt to bypass signature-based network intrusion detection systems?",
    "images": [],
    "options": {
      "A": "By encrypting the transport layer TCP header flags",
      "B": "By modifying MAC address preambles on local switches",
      "C": "By setting the IP Time to Live (TTL) field to zero",
      "D": "By splitting payloads into overlapping fragments that reassemble differently on the security appliance versus the target host"
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 657,
    "originalNum": 29,
    "chapter": "GCIA",
    "topic": "[GCIA-C03] TCP/IP Headers, IPv4/IPv6 & Layer 2/3 Analysis (Nhóm 2: header)",
    "question": "Why must the TCP Sequence Number field (32-bit) track the offset from the Initial Sequence Number (ISN) based on bytes of data rather than simply the segment count?",
    "images": [],
    "options": {
      "A": "It allows the kernel to perform TCP Segmentation Offload (TSO).",
      "B": "It is required for the computation of the TCP checksum pseudo-header.",
      "C": "It provides a mechanism for the receiving host to reorder segments that arrived out of order and detect missing data.",
      "D": "It prevents the use of absolute sequence numbers by default."
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 658,
    "originalNum": 30,
    "chapter": "GCIA",
    "topic": "[GCIA-C04] TCP, UDP, DNS, HTTP & Application Protocols (Nhóm 1: dns)",
    "question": "An analyst identifies a compromised host that is exfiltrating data. The host is making thousands of DNS queries for long, unique, and encoded subdomains of a single domain (e.g., [data_chunk_1].attacker-c2.com, [data_chunk_2].attacker-c2.com). This technique is known as:",
    "images": [],
    "options": {
      "A": "DNS Cache Poisoning",
      "B": "DNS Amplification",
      "C": "DNS Tunneling",
      "D": "DNS Hijacking"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 659,
    "originalNum": 31,
    "chapter": "GCIA",
    "topic": "[GCIA-C04] TCP, UDP, DNS, HTTP & Application Protocols (Nhóm 1: dns)",
    "question": "This is the tcpdump output of a packet in hex format, what is the source IP address? 0x0000: 4500 0036 1453 0000 4011 ced1 c0a8 0b41 0x0010: c0a8 0b01 ce9e 0035 0022 c665 2a9c 0100 0x0020: 0001 0000 0000 0000 0467 6961 6303 6f72 0x0030: 6700 0001 0001",
    "images": [],
    "options": {
      "A": "66.35.45.203",
      "B": "192.168.11.1",
      "C": "192.168.11.65",
      "D": "192.168.11.13"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 660,
    "originalNum": 32,
    "chapter": "GCIA",
    "topic": "[GCIA-C04] TCP, UDP, DNS, HTTP & Application Protocols (Nhóm 1: dns)",
    "question": "What is the primary impact of encrypted DNS (like DNS-over-HTTPS or DoH) on passive network monitoring?",
    "images": [],
    "options": {
      "A": "It makes all web traffic (HTTP) invisible to the monitoring system.",
      "B": "It significantly increases the volume of network traffic, overwhelming sensors.",
      "C": "It prevents defenders from passively monitoring DNS queries, which is a critical source for detecting malware C2 communications, phishing, and policy violations.",
      "D": "It causes DNS servers to send larger, fragmented responses that can bypass IDS."
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 661,
    "originalNum": 33,
    "chapter": "GCIA",
    "topic": "[GCIA-C04] TCP, UDP, DNS, HTTP & Application Protocols (Nhóm 1: dns)",
    "question": "What is the defining mechanism of Fast-flux DNS that makes identification and blocking difficult for security analysts?",
    "images": [],
    "options": {
      "A": "Using DNSSEC to cryptographically sign rapidly changing hostnames.",
      "B": "Forcing all DNS resolution over TCP port 53 to prevent UDP spoofing.",
      "C": "Rapidly rotating multiple IP addresses (A records) associated with a single hostname, coupled with very low Time to Live (TTL) values.",
      "D": "Tunneling Command and Control (C2) traffic inside DNS query names."
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 662,
    "originalNum": 34,
    "chapter": "GCIA",
    "topic": "[GCIA-C04] TCP, UDP, DNS, HTTP & Application Protocols (Nhóm 1: dns)",
    "question": "An analyst is hunting for lateral movement. Which query using NetFlow data would be most effective for this?",
    "images": [],
    "options": {
      "A": "Searching for all flows to or from the public internet.",
      "B": "Searching for a single host (e.g., a workstation) communicating with many other internal hosts on a port like SMB (445) or RDP (3389).",
      "C": "Searching for all DNS (port 53) queries on the network.",
      "D": "Searching for the host that has transferred the most total data (top talker)."
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 663,
    "originalNum": 35,
    "chapter": "GCIA",
    "topic": "[GCIA-C04] TCP, UDP, DNS, HTTP & Application Protocols (Nhóm 1: dns)",
    "question": "When analyzing TCP traffic, an IDS/IPS needs foreknowledge of the target host's operating system regarding its TCP reassembly preference for overlapping segments. Why is this critical?",
    "images": [],
    "options": {
      "A": "To ensure the IDS/IPS processes the segments identically to the target host to prevent evasion, where the exploit is contained in the segment favored by the host but missed by the IDS/IPS.",
      "B": "To accurately calculate the Total IP Packet Length, which can vary based on OS implementation.",
      "C": "To prevent the generation of ICMP Time Exceeded messages.",
      "D": "To determine the correct IP Identification Number sequence."
    },
    "answer": "A",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 664,
    "originalNum": 36,
    "chapter": "GCIA",
    "topic": "[GCIA-C04] TCP, UDP, DNS, HTTP & Application Protocols (Nhóm 1: dns)",
    "question": "What primary challenge does the adoption of DNS over TLS (DoT) on port 853 and DNS over HTTPS (DoH) present to corporate enterprise monitoring and security products?",
    "images": [],
    "options": {
      "A": "It eliminates the need for ICMP error messages.",
      "B": "It encrypts DNS queries, thereby removing visibility into host lookups and network usage that security products rely on.",
      "C": "It requires the use of IPv6 addresses exclusively.",
      "D": "It mandates the use of zone transfers (AXFR) over TCP."
    },
    "answer": "B",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 665,
    "originalNum": 37,
    "chapter": "GCIA",
    "topic": "[GCIA-C04] TCP, UDP, DNS, HTTP & Application Protocols (Nhóm 1: dns)",
    "question": "What is the primary function of the Time to Live (TTL) field in the IPv4 header?",
    "images": [],
    "options": {
      "A": "To measure the round-trip time between the source and destination.",
      "B": "To ensure a packet does not loop indefinitely on the network by setting a hop limit.",
      "C": "To indicate the total length of the IP packet, including the header and payload.",
      "D": "To identify which transport layer protocol (TCP or UDP) is encapsulated in the payload."
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 666,
    "originalNum": 38,
    "chapter": "GCIA",
    "topic": "[GCIA-C04] TCP, UDP, DNS, HTTP & Application Protocols (Nhóm 1: dns)",
    "question": "During the TCP/IP data encapsulation process, what happens at the IP Layer (Layer 3)?",
    "images": [],
    "options": {
      "A": "The transport layer segment is encapsulated into a packet, and source/destination IP addresses are added.",
      "B": "The application data is encapsulated into a segment, and source/destination ports are added.",
      "C": "The network layer packet is encapsulated into a frame, and source/destination MAC addresses are added.",
      "D": "The data is converted into bits for transmission over the physical medium."
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 667,
    "originalNum": 39,
    "chapter": "GCIA",
    "topic": "[GCIA-C04] TCP, UDP, DNS, HTTP & Application Protocols (Nhóm 1: dns)",
    "question": "An analyst observes a high volume of ICMP Echo Reply packets from multiple hosts on the network, but no corresponding ICMP Echo Requests. What malicious activity could this indicate?",
    "images": [],
    "options": {
      "A": "A LAND attack",
      "B": "A Smurf attack",
      "C": "A Teardrop attack",
      "D": "A DNS amplification attack"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 668,
    "originalNum": 40,
    "chapter": "GCIA",
    "topic": "[GCIA-C04] TCP, UDP, DNS, HTTP & Application Protocols (Nhóm 1: dns)",
    "question": "What is the fundamental principle behind \"insertion\" or \"evasion\" attacks (like overlapping TCP segments or ambiguous IP fragments) when targeting a network monitoring system?",
    "images": [],
    "options": {
      "A": "The attacker attempts to send traffic faster than the monitoring system can process it.",
      "B": "The attacker's goal is to make the monitoring system's reassembled view of the data stream different from the end-host's reassembled view.",
      "C": "The attacker uses non-standard ports to bypass port-based detection rules.",
      "D": "The attacker spoofs the source IP address to make the traffic appear to come from a trusted host."
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 669,
    "originalNum": 41,
    "chapter": "GCIA",
    "topic": "[GCIA-C04] TCP, UDP, DNS, HTTP & Application Protocols (Nhóm 1: dns)",
    "question": "In the context of the phishing threat model, what action occurs out of the monitoring analyst's view, leading to the first observable external activity seen by the sensor?",
    "images": [],
    "options": {
      "A": "Sam clicks the link in the email.",
      "B": "Sam's internal DNS server (Dan) relays the DNS request to an external server (Doug).",
      "C": "The exfiltration of data begins.",
      "D": "Evil Eddy sends the phishing email to the mail server (Mary)."
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 670,
    "originalNum": 42,
    "chapter": "GCIA",
    "topic": "[GCIA-C04] TCP, UDP, DNS, HTTP & Application Protocols (Nhóm 1: dns)",
    "question": "Which term describes an attack where the IDS/IPS accepts a malicious packet but the destination host rejects it, leading the IDS/IPS to see a different, non-malicious stream of data than the host?",
    "images": [],
    "options": {
      "A": "Evasion",
      "B": "Insertion.",
      "C": "DoS",
      "D": "Downgrade Attack"
    },
    "answer": "B",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 671,
    "originalNum": 43,
    "chapter": "GCIA",
    "topic": "[GCIA-C04] TCP, UDP, DNS, HTTP & Application Protocols (Nhóm 1: dns)",
    "question": "What security condition is indicated when multiple distinct MAC addresses respond to ARP requests for the default gateway IP address within a short timeframe?",
    "images": [],
    "options": {
      "A": "ARP Spoofing or Poisoning",
      "B": "DNS Cache Poisoning",
      "C": "BGP Route Flapping",
      "D": "DHCP Scope Exhaustion"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 672,
    "originalNum": 44,
    "chapter": "GCIA",
    "topic": "[GCIA-C04] TCP, UDP, DNS, HTTP & Application Protocols (Nhóm 1: dns)",
    "question": "What is the core premise of \"Threat Hunting\" that distinguishes it from traditional, \"alert-driven\" security monitoring?",
    "images": [],
    "options": {
      "A": "Threat hunting is a fully automated process that relies exclusively on AI and machine learning.",
      "B": "Threat hunting is a reactive process that begins only after a high-priority alert is confirmed.",
      "C": "Threat hunting is a proactive, hypothesis-driven process that assumes existing defenses have failed and an adversary is already present.",
      "D": "Threat hunting focuses only on analyzing malware samples, not network traffic."
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 673,
    "originalNum": 45,
    "chapter": "GCIA",
    "topic": "[GCIA-C04] TCP, UDP, DNS, HTTP & Application Protocols (Nhóm 1: dns)",
    "question": "If a host receives a TCP segment with a sequence number greater than the one it expects, and Selective Acknowledgement (SACK) is enabled, what mandatory value is returned in the main ACK field of the response?",
    "images": [],
    "options": {
      "A": "An acknowledgement equal to the largest sequence number received.",
      "B": "An acknowledgement of 0, signaling a reset condition.",
      "C": "An acknowledgement of the next expected chronological sequence number.",
      "D": "The sequence number of the missing segment."
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 674,
    "originalNum": 46,
    "chapter": "GCIA",
    "topic": "[GCIA-C05] TCP, UDP, DNS, HTTP & Application Protocols (Nhóm 2: tcp)",
    "question": "Which TCP flag is sent by a client to initiate the establishing of a connection during a standard three-way handshake?",
    "images": [],
    "options": {
      "A": "SYN",
      "B": "ACK",
      "C": "FIN",
      "D": "RST"
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 675,
    "originalNum": 47,
    "chapter": "GCIA",
    "topic": "[GCIA-C05] TCP, UDP, DNS, HTTP & Application Protocols (Nhóm 2: tcp)",
    "question": "To create a Most Exclusive BPF filter that selects TCP segments where ONLY the SYN and FIN flags are set (0x03), what filter syntax is correctly used?",
    "images": [],
    "options": {
      "A": "'tcp & 0x03 = 0x03'",
      "B": "'tcp != 0x00'",
      "C": "'tcp = 0x03'",
      "D": "'tcp & 0x03 != 0'"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 676,
    "originalNum": 48,
    "chapter": "GCIA",
    "topic": "[GCIA-C05] TCP, UDP, DNS, HTTP & Application Protocols (Nhóm 2: tcp)",
    "question": "In Wireshark, what is the primary purpose of the \"Follow TCP Stream\" feature?",
    "images": [],
    "options": {
      "A": "To filter all packets that are not part of a TCP connection.",
      "B": "To reassemble the TCP segments from a specific session and display the application-layer data in order.",
      "C": "To display a statistical graph of TCP retransmissions and duplicate ACKs.",
      "D": "To automatically decrypt SSL/TLS traffic within the selected stream."
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 677,
    "originalNum": 49,
    "chapter": "GCIA",
    "topic": "[GCIA-C05] TCP, UDP, DNS, HTTP & Application Protocols (Nhóm 2: tcp)",
    "question": "What are the two specific TCP flags that consume a sequence number (incrementing the sequence number by 1) even if no actual application data payload is present in the segment?",
    "images": [],
    "options": {
      "A": "PSH and ACK.",
      "B": "SYN and FIN.",
      "C": "URG and CWR.",
      "D": "ECE and CWR."
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 678,
    "originalNum": 50,
    "chapter": "GCIA",
    "topic": "[GCIA-C05] TCP, UDP, DNS, HTTP & Application Protocols (Nhóm 2: tcp)",
    "question": "An attacker sends a TCP packet with a sequence number that is outside the valid receive window. The target host drops it, but the IDS/IPS, which has a less strict TCP implementation, accepts it and sees a malicious payload. This is an example of:",
    "images": [],
    "options": {
      "A": "A TCP Reassembly Evasion",
      "B": "A LAND Attack",
      "C": "A Protocol-level Evasion (TCP state mismatch)",
      "D": "An ICMP Tunneling Attack"
    },
    "answer": "C",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 679,
    "originalNum": 51,
    "chapter": "GCIA",
    "topic": "[GCIA-C05] TCP, UDP, DNS, HTTP & Application Protocols (Nhóm 2: tcp)",
    "question": "In network traffic analysis, what does a TCP Zero Window notification sent from a target server indicate?",
    "images": [],
    "options": {
      "A": "The server has terminated the TCP connection gracefully.",
      "B": "The server's receive buffer is full and it cannot accept further data temporarily.",
      "C": "The server rejected the client's authentication credentials.",
      "D": "The network router has dropped the packet due to congestion."
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 680,
    "originalNum": 52,
    "chapter": "GCIA",
    "topic": "[GCIA-C05] TCP, UDP, DNS, HTTP & Application Protocols (Nhóm 2: tcp)",
    "question": "While analyzing a packet capture in Wireshark, you observe a TCP packet with both the SYN and FIN flags set simultaneously. This is highly anomalous and is characteristic of which type of network scan?",
    "images": [],
    "options": {
      "A": "TCP Connect Scan",
      "B": "ACK Scan",
      "C": "Xmas Scan",
      "D": "FIN Scan"
    },
    "answer": "C",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 681,
    "originalNum": 53,
    "chapter": "GCIA",
    "topic": "[GCIA-C05] TCP, UDP, DNS, HTTP & Application Protocols (Nhóm 2: tcp)",
    "question": "If an analyst uses a BPF filter that finds a DNS UDP response with the Truncation Bit (TC) set in the DNS flags, what is the required protocol action expected from the client host?",
    "images": [],
    "options": {
      "A": "Silently discard the packet and attempt the query again using UDP.",
      "B": "Reissue the DNS query using the Transmission Control Protocol (TCP).",
      "C": "Issue an ICMP Port Unreachable message back to the DNS server.",
      "D": "Request a Selective Acknowledgement (SACK) option."
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 682,
    "originalNum": 54,
    "chapter": "GCIA",
    "topic": "[GCIA-C05] TCP, UDP, DNS, HTTP & Application Protocols (Nhóm 2: tcp)",
    "question": "Which of the following tasks cannot be performed using Scapy?",
    "images": [],
    "options": {
      "A": "Crafting a custom TCP packet with a specific flag combination (e.g., SYN+FIN).",
      "B": "Reading packets from a pcap file and modifying them.",
      "C": "Sending forged packets onto the network (requires appropriate privileges).",
      "D": "Providing real-time, multi-threaded IDS alerts for an entire enterprise network."
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 683,
    "originalNum": 55,
    "chapter": "GCIA",
    "topic": "[GCIA-C05] TCP, UDP, DNS, HTTP & Application Protocols (Nhóm 2: tcp)",
    "question": "What key information can be ascertained by using the initialflags field in a flow record, as opposed to the aggregate flags field?",
    "images": [],
    "options": {
      "A": "The total number of FIN packets sent.",
      "B": "The minimum segment size (MSS) negotiated.",
      "C": "Whether the flow started in this time period (e.g., by checking for SYN).",
      "D": "The identity of the collecting sensor."
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 684,
    "originalNum": 56,
    "chapter": "GCIA",
    "topic": "[GCIA-C05] TCP, UDP, DNS, HTTP & Application Protocols (Nhóm 2: tcp)",
    "question": "In a Snort rule, the flow option 'flow:established' is used primarily to achieve what?",
    "images": [],
    "options": {
      "A": "To enforce the use of the SYN/ACK flag combination.",
      "B": "To trigger alerts only when a four-way handshake (4whs) is detected.",
      "C": "To ensure that payload content is only inspected after a complete TCP session (three-way handshake) has been successfully established.",
      "D": "To direct traffic to the local 'HOME_NET'."
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 685,
    "originalNum": 57,
    "chapter": "GCIA",
    "topic": "[GCIA-C05] TCP, UDP, DNS, HTTP & Application Protocols (Nhóm 2: tcp)",
    "question": "HTTP/2 introduces \"streams\" and \"server push\" primarily to address which inefficiency inherent in older HTTP/1.x over TCP?",
    "images": [],
    "options": {
      "A": "Lack of header compression, leading to large packet sizes.",
      "B": "Inability to use TLS 1.3 encryption.",
      "C": "The requirement for multiple TCP sessions for concurrent resource requests.",
      "D": "The ambiguity of the URG flag for urgent data delivery."
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 686,
    "originalNum": 58,
    "chapter": "GCIA",
    "topic": "[GCIA-C05] TCP, UDP, DNS, HTTP & Application Protocols (Nhóm 2: tcp)",
    "question": "What feature of modern TLS (e.g., TLS 1.3) presents a significant challenge for passive network monitoring, even if the organization is not performing full decryption?",
    "images": [],
    "options": {
      "A": "It uses UDP instead of TCP, making reassembly difficult.",
      "B": "It encrypts the server's certificate, preventing passive identification of the service (SNI is still visible in plaintext in most cases, but the cert is not).",
      "C": "It requires all clients to use client-side certificates, which monitors cannot validate.",
      "D": "It uses a non-standard IP header format."
    },
    "answer": "B",
    "difficulty": "Trung bình",
    "explanation": ""
  },
  {
    "id": 687,
    "originalNum": 59,
    "chapter": "GCIA",
    "topic": "[GCIA-C06] Snort, Suricata Rules & IDS/IPS Evasion",
    "question": "Why must a regular expression (PCRE) keyword be coupled with a static 'content' keyword in a highly optimized Snort rule?",
    "images": [],
    "options": {
      "A": "PCRE requires the content anchor to define the total length of the payload.",
      "B": "The static content keyword serves as an anchor that is efficiently found by the pattern matcher, limiting the computationally expensive PCRE engine to analyzing a highly specific subset of packets.",
      "C": "PCRE cannot search for strings containing hexadecimal values (e.g., '|90 90|').",
      "D": "The flow option is incompatible with PCRE without a static content anchor."
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 688,
    "originalNum": 60,
    "chapter": "GCIA",
    "topic": "[GCIA-C06] Snort, Suricata Rules & IDS/IPS Evasion",
    "question": "A primary architectural difference between Snort (in its traditional mode) and Suricata is:",
    "images": [],
    "options": {
      "A": "Snort is open-source, while Suricata is a commercial-only product.",
      "B": "Snort can only perform signature-based detection, while Suricata can perform behavioral analysis.",
      "C": "Suricata was designed to be multi-threaded, allowing it to better utilize modern multi-core processors for high-speed traffic inspection.",
      "D": "Snort writes alerts in plain text, while Suricata writes alerts only in binary format."
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 689,
    "originalNum": 61,
    "chapter": "GCIA",
    "topic": "[GCIA-C06] Snort, Suricata Rules & IDS/IPS Evasion",
    "question": "To write an efficient Snort/Suricata rule that is not easily bypassed, which of the following is a best practice?",
    "images": [],
    "options": {
      "A": "Use as many content matches as possible, starting with the most unique string first.",
      "B": "Write rules that rely only on the source or destination IP address.",
      "C": "Place a complex regular expression (pcre) rule as the very first check in the rule.",
      "D": "Use content:\"|00 00 00 00|\"; to match null bytes, as this is always malicious."
    },
    "answer": "A",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 690,
    "originalNum": 62,
    "chapter": "GCIA",
    "topic": "[GCIA-C06] Snort, Suricata Rules & IDS/IPS Evasion",
    "question": "What are the two mandatory, non-metadata components required for every valid Snort rule?",
    "images": [],
    "options": {
      "A": "Action and Classification.",
      "B": "Rule Header and Rule Options (even if the options section is empty).",
      "C": "Protocol and Content.",
      "D": "SID and MSG."
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 691,
    "originalNum": 63,
    "chapter": "GCIA",
    "topic": "[GCIA-C06] Snort, Suricata Rules & IDS/IPS Evasion",
    "question": "Which open-source IDS/IPS solution is noted for utilizing multithreaded detection capabilities and protocol detection by standard recognition rather than strictly relying on port assignments?",
    "images": [],
    "options": {
      "A": "Snort 2",
      "B": "Suricata",
      "C": "FirePOWER",
      "D": "Zeek"
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 692,
    "originalNum": 64,
    "chapter": "GCIA",
    "topic": "[GCIA-C06] Snort, Suricata Rules & IDS/IPS Evasion",
    "question": "What is meant by \"target-based detection\" in the context of IDS/IPS evasion?",
    "images": [],
    "options": {
      "A": "An attack that targets the IDS/IPS device itself, rather than the end host.",
      "B": "A detection strategy that focuses on the victim's expected response to a packet, rather than just the attacker's inbound packet, to defeat evasions.",
      "C": "A rule that only triggers if the destination IP address is on a specific \"target list.\"",
      "D": "An attack that can only be detected by the target host's EDR, not by the network."
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 693,
    "originalNum": 65,
    "chapter": "GCIA",
    "topic": "[GCIA-C06] Snort, Suricata Rules & IDS/IPS Evasion",
    "question": "To prevent performance degradation when using the 'matches' operator for content filtering in Wireshark, what enterprise-level consideration must analysts keep in mind?",
    "images": [],
    "options": {
      "A": "Regular expressions should only be applied to TCP traffic, not UDP.",
      "B": "Regular expressions are computationally expensive and should be avoided in favor of static string matches when designing real-time detection signatures.",
      "C": "The carat (^) notation must be used to ensure the text is not found at the end of a line.",
      "D": "The filter history limit must be increased to ensure the filter is not lost."
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 694,
    "originalNum": 66,
    "chapter": "GCIA",
    "topic": "[GCIA-C06] Snort, Suricata Rules & IDS/IPS Evasion",
    "question": "Which security analysis approach focuses on examining the behavior (flow and timing of data) of encrypted connections to \"make a really good guess\" as to the activity inside, without reading the content?",
    "images": [],
    "options": {
      "A": "Signature-Based Threat Detection",
      "B": "Protocol Dissection",
      "C": "Traffic Profiling (e.g., Cisco Enterprise Traffic Analytics).",
      "D": "Targeted Reassembly Policy"
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 695,
    "originalNum": 67,
    "chapter": "GCIA",
    "topic": "[GCIA-C06] Snort, Suricata Rules & IDS/IPS Evasion",
    "question": "When defining content location in a Snort rule, what do the modifiers 'distance' and 'within' specify, respectively?",
    "images": [],
    "options": {
      "A": "'distance' specifies an absolute start from payload beginning; 'within' specifies an absolute end from payload beginning.",
      "B": "'distance' specifies an exact number of bytes; 'within' specifies a variable number of bytes.",
      "C": "'distance' specifies the starting position relative to the end of the previous content match (counting starts at 0); 'within' specifies the maximum byte span from the previous content match (counting starts at 1).",
      "D": "'distance' is relative to the current sequence number; 'within' is relative to the urgent pointer."
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 696,
    "originalNum": 68,
    "chapter": "GCIA",
    "topic": "[GCIA-C07] tcpdump, Wireshark & Packet/Traffic Investigation",
    "question": "If an analyst requires maximum efficiency when isolating packets related to an ongoing incident from a massive capture file for reporting, what specific combination of actions should be performed in Wireshark?",
    "images": [],
    "options": {
      "A": "Apply a complex display filter using the 'matches' operator, then save the output as text.",
      "B": "Progressively identify relevant packets using various filters, mark them (Edit -> Mark All Displayed), and then use File -> Export Specified Packets (Marked packets only).",
      "C": "Use the Find Packet feature repeatedly to view packets in context, then export the entire capture.",
      "D": "Configure a BPF capture filter using 'tcpdump' before opening the pcap file in Wireshark."
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 697,
    "originalNum": 69,
    "chapter": "GCIA",
    "topic": "[GCIA-C07] tcpdump, Wireshark & Packet/Traffic Investigation",
    "question": "What is the fundamental difference in the level of analysis between Wireshark Display Filters and Berkeley Packet Filters (BPFs)?",
    "images": [],
    "options": {
      "A": "Display filters use bit masking, whereas BPFs use macros.",
      "B": "Display filters perform high-level analysis closer to protocol abstraction, whereas BPFs perform low-level analysis closer to the actual bits and bytes.",
      "C": "Display filters are used only during live capture, and BPFs are used only on saved pcap files.",
      "D": "BPFs support regular expressions (pcre), while display filters do not."
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 698,
    "originalNum": 70,
    "chapter": "GCIA",
    "topic": "[GCIA-C07] tcpdump, Wireshark & Packet/Traffic Investigation",
    "question": "An analyst needs to find DNS queries for domains that are unusually long, a common tactic for DGA (Domain Generation Algorithms) malware. Which tool/feature would be least effective for this?",
    "images": [],
    "options": {
      "A": "Writing a Zeek script to log query_length from dns.log.",
      "B": "Using a Wireshark display filter like dns.qry.name.len > 50.",
      "C": "Using tcpdump with a simple BPF filter for port 53.",
      "D": "Writing a Suricata rule with a dns_query keyword and a dsize or pcre check."
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 699,
    "originalNum": 71,
    "chapter": "GCIA",
    "topic": "[GCIA-C07] tcpdump, Wireshark & Packet/Traffic Investigation",
    "question": "An analyst has a pcap file containing a C2 session. Which tool or feature is best suited for extracting a malware executable (a file) that was downloaded over HTTP within that pcap?",
    "images": [],
    "options": {
      "A": "Zeek's files.log (which logs file metadata and can be configured to extract)",
      "B": "Wireshark's \"Export Objects -> HTTP\" feature",
      "C": "Scapy (by writing a custom script to parse the TCP stream and write the payload to a file)",
      "D": "All of the above are valid methods."
    },
    "answer": "D",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 700,
    "originalNum": 72,
    "chapter": "GCIA",
    "topic": "[GCIA-C07] tcpdump, Wireshark & Packet/Traffic Investigation",
    "question": "What is a primary use case for Scapy from a defender's perspective?",
    "images": [],
    "options": {
      "A": "To launch denial-of-service attacks against malicious infrastructure.",
      "B": "To craft and send specific packets (e.g., packets that should trigger an IDS rule) to test and validate monitoring and firewall configurations.",
      "C": "To replace Wireshark as the primary tool for GUI-based packet analysis.",
      "D": "To automatically generate behavioral analysis scripts for Zeek."
    },
    "answer": "B",
    "difficulty": "Dễ",
    "explanation": ""
  },
  {
    "id": 701,
    "originalNum": 73,
    "chapter": "GCIA",
    "topic": "[GCIA-C07] tcpdump, Wireshark & Packet/Traffic Investigation",
    "question": "According to the \"UNIX Command Line Processing\" topic, what is the most efficient command-line pipe to find a specific case-insensitive string (e.g., \"admin\") within the ASCII payload of a live TCP capture on eth0?",
    "images": [],
    "options": {
      "A": "tcpdump -i eth0 -w capture.pcap && wireshark capture.pcap",
      "B": "tcpdump -i eth0 'tcp[20:4] == \"admin\"'",
      "C": "tcpdump -i eth0 -A -l tcp | grep -i 'admin'",
      "D": "tcpdump -i eth0 -X | findstr /i \"admin\""
    },
    "answer": "C",
    "difficulty": "Dễ",
    "explanation": ""
  }
];