# Khung ma trận đề kiểm tra

## Bảng mô tả mức độ cần đạt

| Mức độ | Học sinh làm được gì | Động từ thường dùng | Dạng câu phổ biến |
|---|---|---|---|
| Nhận biết | Nhớ được định nghĩa, công thức, tên gọi, điều kiện | "Chỉ ra", "Nêu", "Chọn công thức" | Trắc nghiệm 4 lựa chọn |
| Thông hiểu | Hiểu và áp dụng trực tiếp công thức một bước | "Tính", "Rút ra", "So sánh" | Trắc nghiệm, điền kết quả |
| Vận dụng | Phối hợp hai ba kiến thức, có đổi đơn vị hoặc ẩn phụ | "Tính được", "Chứng minh", "Giải bài toán" | Trắc nghiệm có lời giải, tự luận ngắn |
| Vận dụng cao | Bài toán có tình huống thực tế, nhiều trường số, hoặc phải biện luận | "Tìm giá trị lớn nhất", "Xác định để", "Tính thể tích phần cắt" | Tự luận ngắn, trắc nghiệm nhiều bước |

## Ma trận 4 × 2 cho đề 15 phút

Ví dụ đề 6 câu, 10 điểm, chương Lăng trụ đứng — Toán 8:

| Nội dung | Nhận biết | Thông hiểu | Vận dụng | Vận dụng cao | Tổng |
|---|---|---|---|---|---|
| Lăng trụ đứng tam giác, tứ giác | 1 | 1 | 1 | — | 3 |
| Hình chóp tam giác đều | 1 | 1 | — | 1 | 3 |
| **Tổng số câu** | **2** | **2** | **1** | **1** | **6** |
| **Tỉ lệ %** | **33** | **33** | **17** | **17** | **100** |

Tỉ lệ này lệch so với bộ 40/30/20/10 vì số câu chẵn nhỏ; đó là chuyện bình thường. Lệnh kiểm tra
chấp nhận sai số ±10 điểm phần trăm cho mỗi mức, vì vậy đừng cố nhồi số câu để đúng tỉ lệ tuyệt đối.

## Quy tắc chọn số câu

- Đề 15 phút: 4–8 câu, mỗi câu 0,25–1,00 điểm, tổng 10 điểm.
- Đề 45 phút: 8–14 câu, có thể thêm một câu tự luận 2 điểm.
- Số câu mỗi mức làm tròn để `số câu × điểm mỗi câu` khớp tổng điểm; nếu không chẵn thì giảm câu
  ở mức Nhận biết trước, vì mức đó dễ tách gộp nhất.

## Tệp `ma-tran.csv`

Định dạng máy đọc được, một dòng cho mỗi mức độ, dấu phẩy phân cách, không có dòng trống cuối:

```csv
muc_do,ten_bai,so_cau,diem_moi_cau,tong_diem
Nhan biet,Lang tru dung tam giac,2,1.00,2.00
```

Ba cột `so_cau`, `diem_moi_cau`, `tong_diem` phải thoả `tong_diem = so_cau × diem_moi_cau` ngay trên
từng dòng — người soạn hay nhầm ở chỗ cộng tổng cuối bảng mà quên sửa từng dòng.
