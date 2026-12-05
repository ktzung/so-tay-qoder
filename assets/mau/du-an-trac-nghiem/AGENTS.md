# Quy ước cho agent làm việc trong thư mục này

## Phạm vi được sửa

- Được sửa: `cham_diem.py`, `README.md`, các tệp trong `data/`.
- Không tự ý tạo thư mục mới, không xoá tệp dữ liệu, không đổi tên cột CSV đang có.
- Mọi thay đổi logic chấm điểm phải kèm một lệnh chạy thử in được ra màn hình.

## Dữ liệu người học

- Chỉ dùng mã hoá `HS01`, `HS02`… trong mọi tệp, kể cả tên tệp và chú thích.
- Không thêm cột họ tên, ngày sinh, email, số điện thoại, mã số học sinh thật.
- Không in dữ liệu học sinh ra ngoài thư mục dự án.

## Style

- Python 3 chuẩn, thụt 4 khoảng trắng, tên hàm và biến viết không dấu, gạch dưới nối từ
  (`diem_cau`, `ket_qua`).
- Chuỗi hiển thị cho người dùng viết **tiếng Việt có dấu đầy đủ**; không lẫn ký tự CJK.
- Mỗi hàm ngắn gọn; dòng code dài tối đa 88 ký tự.
- Không thêm thư viện bên ngoài — dự án chỉ dùng thư viện chuẩn.

## Trước khi báo "xong"

1. Chạy `python3 cham_diem.py data/dap-an.csv data/kq-lop-8a.csv` và dán nguyên văn kết quả.
2. Chạy thêm một lần với dữ liệu hỏng (đổi tên một cột) để chứng minh mã thoát `2` vẫn đúng.
3. Nếu sửa `README.md`, đối chiếu câu lệnh ghi trong README với lệnh vừa chạy thật.
