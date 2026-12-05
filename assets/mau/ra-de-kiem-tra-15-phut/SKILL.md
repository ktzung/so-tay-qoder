---
name: ra-de-kiem-tra-15-phut
description: Soạn đề kiểm tra 15 phút môn Toán trung học cơ sở theo ma trận bốn mức độ (Nhận biết, Thông hiểu, Vận dụng, Vận dụng cao), kèm đáp án và thang điểm. Dùng khi thầy cô yêu cầu "ra đề", "đề kiểm tra 15 phút", "đề một tiết", "ma trận đề", "bảng mô tả mức độ", hoặc cần bộ đề nhiều mã đề khác nhau cho cùng một bài kiểm tra.
---

# Ra đề kiểm tra theo ma trận bốn mức độ

## Khi nào kích hoạt

Áp dụng khi người dạy hỏi một trong các việc sau:

- Soạn đề kiểm tra 15 phút / đề một tiết / đề giữa kỳ cho một chương đã học.
- Lập ma trận đề và bảng mô tả yêu cầu cần đạt trước khi viết câu hỏi.
- Tạo nhiều mã đề từ cùng một ma trận nhưng không trùng câu.
- Soát lại một đề đã có: cân đối tỉ lệ mức độ, tổng điểm, đáp án đúng.

Không dùng skill này để ra đề thi tuyển sinh hay đề trắc nghiệm trên giấy khảo thí chuẩn hoá —
những việc đó cần quy trình riêng của hội đồng bộ môn.

## Bước 1 — Lấy bốn thông tin còn thiếu

Trước khi viết bất kỳ câu hỏi nào, phải xác định đủ: **lớp / chương hoặc bài**, **thời lượng**,
**tổng điểm**, **tỉ lệ % mỗi mức độ**. Nếu người dạy đã nói rõ trong hội thoại thì không hỏi lại.
Nếu thiếu, hỏi một lần cho đủ cả bốn, không hỏi rải rác từng câu.

Tỉ lệ mặc định đề xuất khi người dạy không nêu: Nhận biết 40%, Thông hiểu 30%, Vận dụng 20%,
Vận dụng cao 10%. Đây là tỉ lệ tham khảo để bắt đầu, không phải quy định của bất kỳ cấp quản lý nào;
người dạy có quyền đổi.

## Bước 2 — Lập ma trận trước, viết câu hỏi sau

Điền ma trận theo `MA_TRAN.md`. Với đề 15 phút, tổng 10 điểm, mỗi câu 0,25–1,00 điểm, số câu
thường nằm trong khoảng 5–8. Không viết câu hỏi khi chưa chốt số câu mỗi ô trong ma trận.

## Bước 3 — Viết câu hỏi

Mỗi câu phải có đủ: nội dung, bốn lựa chọn A–D, đúng **một** đáp án, đáp án, thang điểm, và
**giải thích vì sao ba đáp án còn lại sai**. Ba đáp án sai phải là sai lầm thật của học sinh
(nhầm công thức, quên đổi đơn vị, nhầm diện tích toàn phần với diện tích xung quanh), không phải
những phương án vô nghĩa ghép cho đủ.

Kiểm tra kỹ thuật bắt buộc với từng câu:

- Dữ kiện vừa đủ để giải, không thừa không thiếu.
- Đáp án là số nguyên hoặc hữu tỉ viết gọn; tránh căn thức phức tạp với đề 15 phút.
- Không hai câu nào kiểm tra cùng một kỹ năng ở cùng một mức độ.
- Ngôn ngữ không mơ hồ: tránh "gần đúng", "khoảng" nếu đáp án yêu cầu chính xác.

## Bước 4 — Xuất định dạng đầu ra

Theo `VD_DE.md`. Mặc định xuất ba tệp trong một thư mục `de-kiem-tra/<chuong>/`:

1. `de.md` — phần đề, không đáp án, in được.
2. `dap-an.md` — đáp án + giải thích + thang điểm từng câu.
3. `ma-tran.csv` — ma trận máy đọc được để kiểm tra bằng lệnh.

Nếu người dạy cần tệp Word hoặc PDF, dùng thêm kỹ năng Office của dự án để sinh `.docx` từ `de.md`,
giữ nguyên nội dung, không tự ý thêm bớt câu hỏi.

## Bước 5 — Tự kiểm chứng trước khi giao

Chạy lệnh kiểm tra ma trận và báo nguyên văn kết quả cho người dạy:

```bash
python3 scripts/kiem_tra.py ma-tran.csv
```

Lệnh trả về bảng thống kê và thoát mã khác 0 nếu có lỗi (tổng điểm lệch, tỉ lệ lệch, trùng đáp án).
Nếu có lỗi, sửa rồi chạy lại, không giao đề khi lệnh còn báo lỗi.

Sau đó đọc lại toàn bộ đề **với tư cách học sinh**: giải thầm từng câu trong 90 giây. Câu nào
không giải được trong thời gian đó hoặc cần dữ kiện chưa có trong đề thì viết lại.

## Ràng buộc

- Không đưa họ tên, mã số học sinh, email hay bất kỳ dữ liệu cá nhân nào của người học vào đề,
  vào ngữ cảnh, hay vào tên tệp. Nếu cần ví dụ về lớp, dùng mã hoá `HS01`, `HS02`.
- Không bịa số liệu "đề đã được tổ bộ môn duyệt" hay "tỉ lệ học sinh làm sai 62%" — nếu dẫn chứng
  thống kê thì phải nói rõ đó là số minh hoạ.
- Mỗi đề phải ghi dòng: "Đề minh hoạ — biên soạn bằng AI, giáo viên phải tự giải lại trước khi dùng."
- Không tự tăng số câu hay đổi tổng điểm so với ma trận đã được người dạy duyệt mà không báo lại.

## Ví dụ tương tác

Người dạy: *"Cho tôi đề 15 phút chương Lăng trụ đứng Toán 8, 6 câu."*
→ Hỏi lại tỉ lệ mức độ nếu chưa nêu → dựng ma trận 6 câu → viết 6 câu + đáp án → xuất ba tệp →
chạy `scripts/kiem_tra.py` → dán kết quả và tự giải lại từng câu, báo những câu cần thầy cô xem kỹ.
