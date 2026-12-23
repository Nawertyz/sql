# Sổ tay SQL Server

Ứng dụng tiếng Việt để luyện thi viết tay, chạy trong trình duyệt. Tải [public/index.html](public/index.html) rồi mở bằng trình duyệt có JavaScript và WebAssembly để học ngoại tuyến. Không cần cài máy chủ cơ sở dữ liệu.

- 15 bài, mỗi bài 6 câu tự làm. 84 bài SQL và 6 bài dựng sơ đồ từ khóa chính, khóa ngoại và quan hệ.
- 3 đề thi 45 phút. Ẩn ô nhập để làm trên giấy, nộp xong có đáp án và thang tự chấm.
- Kết quả truy vấn được đối chiếu trên hai bộ dữ liệu, xét số lần xuất hiện của từng dòng và chỉ xét thứ tự khi đề yêu cầu. Dữ liệu ẩn nằm trong mã nguồn, phù hợp tự học.
- Chấm bài tạo bảng theo cấu trúc. Nhập sơ đồ theo mẫu trong bài 5 để xem hình dựng lại.
- Tiến độ lưu riêng trong trình duyệt và theo địa chỉ trang.

## Phạm vi mô phỏng

sql.js 1.13.0 chạy SQLite ngay trên thiết bị. Bộ chuyển đổi hỗ trợ các mẫu TOP, ISNULL, LEN, GETDATE, YEAR, MONTH và chuỗi Unicode trong khóa học. Bài thủ tục và trigger mô phỏng phần thân theo mẫu khai báo, không thay thế SQL Server. Hãy kiểm tra lại kiểu dữ liệu, GROUP BY và cú pháp trên SQL Server khi dùng cho công việc.

## Render

Dùng Static Site, nhánh main, thư mục xuất bản public, lệnh kiểm tra `test -s public/index.html`. Toàn bộ ứng dụng và sql.js nằm trong một file.
