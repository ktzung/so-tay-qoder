# Định dạng đầu ra mong muốn

## Tệp `de.md`

```markdown
# ĐỀ KIỂM TRA 15 PHÚT — TOÁN 8
## Chương: Lăng trụ đứng. Mã đề: 001

Học sinh: ....................................  Lớp: ........

**Câu 1 (1,50 điểm — Nhận biết).** Lăng trụ đứng tam giác có mấy mặt bên?
A. 1   B. 2   C. 3   D. 4

**Câu 2 (1,50 điểm — Thông hiểu).** Thể tích lăng trụ đứng có diện tích đáy
*S* = 12 cm² và chiều cao *h* = 5 cm là:
A. 17 cm³   B. 60 cm³   C. 24 cm³   D. 30 cm³
```

Quy tắc trình bày: mỗi câu một khối, câu xuống dòng không quá 90 ký tự để in A4 không bị cắt,
đơn vị viết tắt chuẩn quốc tế (cm, cm², cm³, phút), không dùng ảnh chụp bảng.

## Tệp `dap-an.md`

```markdown
| Câu | Đáp án | Điểm | Vì sao ba đáp án kia sai |
|---|---|---|---|
| 1 | C | 1,50 | A/B đếm thiếu mặt bên, D tính cả hai mặt đáy |
| 2 | B | 1,50 | A cộng thay vì nhân; C nhân sai nửa; D là S·h/2 |
```

Kèm một khối `**Lời giải chi tiết**` cho hai câu ở mức Vận dụng trở lên, mỗi lời giải không quá
6 dòng, ghi rõ công thức dùng.

## Tệp `ma-tran.csv`

Bốn dòng cho bốn mức độ, năm cột, dấu phẩy phân cách. Cột `muc_do` chấp nhận cả cách viết có dấu
và không dấu (`Nhận biết` hoặc `Nhan biet`):

```csv
muc_do,ten_bai,so_cau,diem_moi_cau,tong_diem
Nhan biet,Lang tru dung tam giac va tu giac,2,1.50,3.00
```

`so_cau × diem_moi_cau` phải khớp `tong_diem` trên **từng dòng**, và tổng `tong_diem` phải bằng
tổng điểm của đề. Lệnh `python3 scripts/kiem_tra.py ma-tran.csv` kiểm đúng hai điều đó, cộng thêm
tỉ lệ % **theo điểm** so với bộ mục tiêu 40/30/20/10 với dung sai ±10 điểm %.

## Ba mã đề từ một ma trận

Khi thầy cô cần 3 mã đề, giữ nguyên ma trận, đổi nội dung câu ở mức Nhận biết và Thông hiểu
(đổi số, đổi đơn vị, đổi hình), và đánh số câu khác nhau giữa các mã để chống nhìn bài. Ghi rõ ở
đầu mỗi mã đề: "Cùng ma trận, khác dữ kiện."

## Việc agent phải tự làm trước khi giao đề

1. Chạy lệnh kiểm tra ma trận, dán nguyên văn kết quả vào câu trả lời.
2. Tự giải lại toàn bộ đề với tư cách học sinh, báo những câu cần thầy cô xem kỹ.
3. Đếm số câu thực viết so với ma trận — lệch là phải sửa tệp, không giải thích bằng lời.
