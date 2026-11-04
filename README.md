# Hệ Thống Ôn Thi Lý Thuyết Phòng Thủ Mạng Chuyên Sâu Cấp 3

Ứng dụng web ôn tập, học thuộc và thi thử trắc nghiệm được trích xuất trực tiếp từ tài liệu: **"NGÂN HÀNG 700 CÂU HỎI ÔN TẬP - TRÌNH ĐỘ CHUYÊN SÂU CẤP 3 - CHUYÊN NGÀNH PHÒNG THỦ MẠNG"**.

---

## 🌟 Tính Năng Nổi Bật

1. **Đầy đủ 701 câu hỏi chuẩn hóa từ 9 chương kiến thức**:
   - **CCNA**: 84 câu
   - **CEH**: 84 câu
   - **Cloud+**: 25 câu
   - **CSA**: 108 câu
   - **CTIA**: 73 câu
   - **CHFI**: 73 câu
   - **ECIH**: 108 câu
   - **GCFE**: 73 câu
   - **GCIA**: 73 câu

2. **Hình ảnh sơ đồ mạng & Exhibit**:
   - Toàn bộ 58 sơ đồ mạng, bảng cấu hình, topology và exhibit đã được trích xuất và hiển thị chuẩn nét với tính năng **Click để phóng to (Lightbox Zoom)**.

3. **Chế độ Học theo chương (Chapter Study)**:
   - Học theo từng chương và từng chủ đề chi tiết (`Network Fundamentals`, `Snort`, `Wireshark`, `Incident Handling`, ...).
   - **Luyện tập tương tác**: Bấm chọn đáp án để nhận phản hồi đúng/sai ngay lập tức (xanh lá / đỏ), hiển thị đáp án và giải thích chi tiết.
   - **Flashcard (Thẻ ghi nhớ)**: Ẩn đáp án để tự suy nghĩ, bấm phím `Space` để lật thẻ xem đáp án và giải thích.
   - Hỗ trợ phím tắt: `1/2/3/4` hoặc `A/B/C/D` để chọn nhanh, `← / →` để chuyển câu.

4. **Trộn đề thi thử ngẫu nhiên 100 câu (Mock Exam)**:
   - **Trộn đề chuẩn**: Tự động phân bổ tỉ lệ câu hỏi cân đối giữa 9 chương (CCNA, CEH, Cloud+, CSA, CTIA, CHFI, ECIH, GCFE, GCIA).
   - **Trộn ngẫu nhiên hoàn toàn**: Bốc ngẫu nhiên 100 câu từ ngân hàng.
   - Đồng hồ bấm giờ đếm ngược (90 phút chuẩn, 60 phút hoặc tùy chỉnh).
   - Bảng 100 câu hỏi (Question Palette) theo dõi trực quan câu đã làm, chưa làm, đặt cờ xem lại.
   - Báo cáo kết quả chi tiết: Chấm điểm, đánh giá ĐẠT (≥70%) / CHƯA ĐẠT, xem lại danh sách câu sai và giải thích.

5. **Ngân hàng các câu hay sai (Wrong Questions Bank)**:
   - Tự động lưu lại mọi câu hỏi bạn làm sai trong lúc học hoặc thi thử.
   - Đếm số lần sai của từng câu (ví dụ: *Đã sai 3 lần*).
   - Chế độ **Luyện tập riêng các câu sai**: Làm lại cho tới khi nắm vững 100%.
   - Nút **"Đã thuộc"**: Loại bỏ câu hỏi ra khỏi danh sách sai khi bạn đã ghi nhớ.

6. **Đánh dấu (Bookmarks) & Tra cứu toàn diện**:
   - Lưu lại các câu hỏi khó để xem lại.
   - Tìm kiếm nhanh theo từ khóa trong toàn bộ 700 câu hỏi.

7. **Database Local & Hoạt động 100% Offline**:
   - Dữ liệu câu hỏi lưu tại `data/questions.json`.
   - Tiến độ học, câu sai, bài thi đã lưu tự động tại `data/user_data.json`.
   - Hiệu ứng âm thanh tổng hợp bằng Web Audio API không cần kết nối mạng.

---

## 🚀 Hướng Dẫn Khởi Chạy

### Cách 1: Click đúp vào file `start.bat` (Khuyên dùng)
- Click đúp vào file **`start.bat`** trong thư mục.
- Trình duyệt sẽ tự động mở trang web tại địa chỉ: `http://localhost:3000`.

### Cách 2: Sử dụng dòng lệnh Terminal
```bash
# Cài đặt thư viện (chỉ cần chạy lần đầu nếu chưa cài)
npm install

# Khởi chạy máy chủ
npm start
```
Truy cập trình duyệt: **[http://localhost:3000](http://localhost:3000)**

---

## ⌨️ Phím Tắt Tiện Lợi Khi Học
- `1` hoặc `A`: Chọn đáp án A
- `2` hoặc `B`: Chọn đáp án B
- `3` hoặc `C`: Chọn đáp án C
- `4` hoặc `D`: Chọn đáp án D
- `Space`: Lật thẻ hiển thị đáp án & giải thích (ở chế độ Flashcard)
- `←`: Về câu hỏi trước
- `→`: Sang câu hỏi tiếp theo

