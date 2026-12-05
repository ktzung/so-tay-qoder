# Chấm trắc nghiệm bằng lệnh

Dự án nhỏ để thầy cô thử **Repo Wiki**, **Knowledge Base** và **Memory**: một tệp Python, hai tệp
CSV, không thư viện ngoài, chạy được trên macOS — Windows — Linux có Python 3.

## Chạy thử

```bash
python3 cham_diem.py data/dap-an.csv data/kq-lop-8a.csv
```

Kết quả in ra màn hình gồm ba phần: điểm từng học sinh (sắp giảm dần), số điểm mỗi câu, và bảng
**phân tích độ khó** liệt kê năm câu bị sai nhiều nhất kèm mức độ. Muốn đổi thang điểm:

```bash
python3 cham_diem.py data/dap-an.csv data/kq-lop-8a.csv --diem=5
```

## Cấu trúc

| Tệp | Vai trò |
|---|---|
| `cham_diem.py` | Toàn bộ logic: đọc CSV, chấm, in báo cáo |
| `data/dap-an.csv` | Đáp án: cột `cau`, `dap_an`, `muc_do` |
| `data/kq-lop-8a.csv` | Kết quả: cột `ma_hs` + một cột `cau_<n>` cho mỗi câu |
| `AGENTS.md` | Quy ước bắt buộc agent phải theo khi sửa dự án này |

Mã thoát: `0` khi chấm xong, `2` khi đầu vào hỏng (thiếu cột, số cột câu khác số đáp án, tệp không
tồn tại). Không cần cài gì thêm.

## Dữ liệu

`HS01`–`HS15` là mã giả. Dự án **không** chứa tên thật, ngày sinh, email hay mã số học sinh thật.
Khi thầy cô thay bằng dữ liệu lớp mình, giữ nguyên quy tắc mã hoá: đổi tên thành `HS01`, `HS02`… rồi
mới đưa vào thư mục mà agent được phép đọc.

## Ba việc nên thử với Qoder trên dự án này

1. Mở thư mục như một workspace, yêu cầu **Repo Wiki** sinh tài liệu kiến trúc rồi đọc thử mục lục.
   Repo Wiki xuất ra tiếng Anh hoặc tiếng Trung giản thể — đó là giới hạn của tính năng.
2. Giao một việc nhỏ có kế hoạch: *"Thêm cột tỷ lệ % học sinh sai ở bảng phân tích độ khó, sửa tối
   đa hai tệp."* Duyệt kế hoạch, rồi duyệt diff.
3. Yêu cầu sửa hỏng một dòng rồi dùng đúng hai cách hoàn nguyên khác nhau để xem khác biệt.

## Giới hạn cần biết trước

- Chương trình chỉ chấm trắc nghiệm bốn đáp án A–D, chưa hỗ trợ câu trả lời bỏ trống được tính 0
  điểm hay câu nhiều đáp án đúng.
- Không kiểm tra đáp án trùng nhau giữa các câu, không phát hiện hai học sinh giống nhau từng câu.
- Chưa có test tự động; đây chính là chỗ để thầy cô giao agent viết test và so sánh hai lần chạy.
