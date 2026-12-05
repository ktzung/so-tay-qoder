# Bản mẫu Automation: bảng tổng kết tuần của tổ bộ môn

Tệp này là **bản mẫu để dán**, không phải tệp Qoder tự đọc. Thầy cô mở **Automations** (từ Home),
chọn **New automation**, rồi điền từng ô theo bảng dưới. Tên ô viết đúng như giao diện tiếng Anh
trong tài liệu Qoder; nếu bản trên máy thầy cô hiển thị khác, hãy lấy **Automations → Templates**
làm mốc đối chiếu.

## Ô cần điền

| Ô trên form | Giá trị đề xuất |
|---|---|
| **Automation name** | `Tong hop tien do to` |
| Execution location | **Run locally** (cần đọc tệp trong thư mục của tổ) |
| **Schedule** | Thứ Sáu, 16:30, hằng tuần |
| **Time zone** | `(GMT+07:00) Bangkok, Hanoi, Jakarta` |
| **Set expiration date** | Bật, đặt hết ngày cuối học kỳ I |
| Work folder | Thư mục chứa các tệp `diem/*.csv` của tổ |
| **Task output** | **Independent task** — mỗi tuần một task riêng để đối chiếu |
| **Execution authorization** | Bật sau khi đã chạy thử thủ công ít nhất một lần |

Bật **Execution authorization** nghĩa là agent chạy mà không hỏi lại từng thao tác. Chỉ bật khi
thư mục làm việc **chứa bản sao**, không chứa tệp gốc, và prompt đã khoanh vùng được phép ghi.

## Agent prompt — dán nguyên văn

```text
Mỗi thứ Sáu, tạo báo cáo tiến độ tuần của tổ bộ môn.

ĐẦU VÀO
- Thư mục diem/ chứa các tệp CSV, mỗi tệp một lớp, cột: ma_hs, to, lan_1,
  lan_2, lan_3, lan_4, chuyen_can.
- Mã học sinh đã ẩn danh hóa dạng HS01, HS02. Không có họ tên thật.

VIỆC PHẢI LÀM
1. Đọc mọi tệp CSV trong diem/, bỏ qua tệp không đúng bảng cột trên và ghi rõ
   tên tệp đã bỏ qua.
2. Với mỗi lớp: tính trung bình cộng bốn lần kiểm tra, xếp ba mức (>=8 Khá
   tốt; >=6,5 Đạt; còn lại Cần hỗ trợ), đếm số học sinh Cần hỗ trợ.
3. So với báo cáo tuần trước trong baocao/ (nếu có) và nêu lớp nào tăng hoặc
   giảm quá 0,5 điểm trung bình.
4. Viết kết quả thành baocao/tuan-<YYYY-MM-DD>.md, gồm: bảng theo lớp, danh
   sách học sinh cần hỗ trợ theo mã, ba gợi ý điều chỉnh cho tuần sau.

NGUYÊN TẮC
- Chỉ được tạo tệp mới trong baocao/. Không sửa, không xóa tệp trong diem/.
- Không bịa số liệu. Lớp nào thiếu dữ liệu thì ghi "chưa có báo cáo".
- Không đưa tên thật, email, số điện thoại vào bất kỳ đầu ra nào.
- Kết thúc bằng mục "Kiểm chứng": liệt kê số tệp đã đọc, số tệp bỏ qua kèm lý
  do, và đường dẫn tệp đã tạo.

TIÊU CHÍ HOÀN THÀNH
Tệp baocao/tuan-<ngày>.md tồn tại, bảng có đúng số lớp bằng số CSV hợp lệ, và
mọi con số trong báo cáo truy ngược được về một dòng trong diem/.
```

## Kiểm tra sau lần chạy đầu

1. Mở **Run history**, vào xem run vừa xong có tạo được task hay không; đọc mục **Kiểm chứng** agent
   tự viết.
2. Mở tệp `baocao/tuan-*.md`, đối chiếu tay **một** lớp với CSV gốc — một dòng đủ để phát hiện agent
   đọc sai cột.
3. Nếu run thất bại: đọc lý do trong Run history, tắt **Execution authorization**, chạy lại thủ công
   bằng cùng prompt trong một task thường. Chỗ nào agent phải hỏi thêm là chỗ prompt thiếu.
4. Chỉ bật lại quyền tự chạy khi đã có ít nhất một run thủ công đạt.

## Những việc nhà giáo không nên đưa vào automation

| Việc | Vì sao không hợp |
|---|---|
| Chấm bài tự luận | Cần phán chuyên môn, mỗi lần chạy lại khác nhau |
| Quyết định cho học sinh ở lại/được kiểm tra lại | Hệ quả pháp lý với người học, người ký phải là người |
| Đọc tệp chứa căn cước, hồ sơ sức khỏe | Dữ liệu nhạy cảm không thuộc phạm vi ngữ cảnh agent |
| Việc cần thầy cô chọn đáp án giữa đường | Automation chạy không có người; prompt mơ hồ sẽ sinh báo cáo mơ hồ |

> Ghi chú: cloud execution nhận tối đa **20 tệp đính kèm, tổng 100 MiB** cho mỗi automation. Nếu cần
> nhiều hơn, chuyển sang **Run locally** và trỏ vào thư mục làm việc.
