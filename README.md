# Sài Gòn Vọng - Bảo tàng số Âm thanh và Ký ức đô thị TP. Hồ Chí Minh
 
## Mô tả
 
Website tĩnh gồm 5 trang, giới thiệu dự án **Sài Gòn Vọng**: kho lưu trữ âm thanh đời sống của Sài Gòn, kèm thông tin triển lãm offline tại Quận 1 và biểu mẫu đặt vé / gửi ký ức.
 
- Đơn vị chủ quản (giả định): Trung tâm Văn hóa và Lưu trữ Nghệ thuật đô thị Sài Gòn Vọng
- Đối tượng: Gen Z và Millennials yêu nghệ thuật, thích đi triển lãm cuối tuần
- Phong cách: Contemporary Heritage Editorial
 
## Công nghệ sử dụng
 
- HTML5
- CSS3 (Grid, Flexbox, biến CSS, responsive)
- JavaScript thuần (menu mobile, trình phát âm thanh, FAQ accordion, kiểm tra form)
- Google Fonts: Playfair Display, Be Vietnam Pro
- Google Maps (nhúng bằng iframe)
 
## Cấu trúc thư mục
 
```
03_SourceCode/
├── index.html          Trang chủ
├── pages/
│   ├── about.html      Giới thiệu
│   ├── detail.html     Khám phá (chi tiết một bản thu)
│   ├── events.html     Triển lãm và Vé
│   └── contact.html    Liên hệ, đặt vé và gửi ký ức
├── css/
│   └── style.css       Toàn bộ giao diện (dùng chung cho 5 trang)
├── js/
│   └── main.js         Toàn bộ xử lý tương tác
├── images/             Ảnh dùng trong website
├── audio/              Các bản thu âm thanh (.mp3)
├── video/              Video hậu trường (.mp4)
├── README.md
└── .gitignore
```
 
## Cách chạy
 
Không cần cài đặt gì thêm.
 
1. Tải hoặc clone repo về máy:
   ```bash
   git clone https://github.com/ll8888105-oss/Sai-Gon-Vong.git
   ```
2. Mở file `index.html` bằng trình duyệt (Chrome, Edge, Firefox).
 
Hoặc dùng extension **Live Server** trong VS Code: chuột phải vào `index.html` > Open with Live Server.
 
> Cần có kết nối mạng để hiển thị đúng font chữ và bản đồ Google Maps.
 
## Các chức năng chính
 
- Menu điều hướng, có nút hamburger trên điện thoại (dưới 768px)
- Trang chủ: nút play phát từng bản thu riêng, bấm lại để dừng
- Trang Khám phá: bộ phát âm thanh có thanh tiến độ, nút chuyển mốc thời gian
- Trang Triển lãm: bảng lịch, 3 gói vé, FAQ bấm để mở/đóng
- Trang Liên hệ: form kiểm tra dữ liệu bằng JavaScript, thông báo thành công không tải lại trang
 
> Lưu ý: form liên hệ chỉ **mô phỏng** việc gửi, dữ liệu không được lưu hay gửi đi đâu vì đây là phiên bản web tĩnh.
 
## Thành viên nhóm
 
| Thành viên | MSSV | Vai trò |
|---|---|---|
| Phạm Gia Hân | ........ | Điều phối dự án, Kiến trúc thông tin (PM, UX-IA) |
| Trần Thị Hoàng Oanh | ........ | Giám đốc Mỹ thuật, Tư liệu Media (UI/UX, Media) |
| Lương Ý Nhi | ........ | Giao diện Web, Kiểm thử (Front-end Lead) |
| Nguyễn Cát Tường Nghi | ........ | Biên tập Nội dung, Tương tác số (Content, JS) |
 
## Nguồn tài nguyên
 
- Ảnh: ........ (ghi nguồn hoặc "tự chụp")
- Âm thanh: ........ (ghi nguồn hoặc "tự thu")
- Video: ........
- Font chữ: Google Fonts (Playfair Display, Be Vietnam Pro)
 
## Ghi chú
 
Đây là sản phẩm của đồ án môn học, nội dung mang tính minh họa.
 