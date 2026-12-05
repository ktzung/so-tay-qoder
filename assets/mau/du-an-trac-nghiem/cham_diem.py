#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Chấm trắc nghiệm từ hai tệp CSV: đáp án đúng và kết quả học sinh.

Cách dùng:
    python3 cham_diem.py data/dap-an.csv data/kq-lop-8a.csv [--diem=10]

Cột bắt buộc của dap-an.csv: cau, dap_an, muc_do
Cột bắt buộc của kq-lop-8a.csv: ma_hs, va_lan_1, ...(một cột cho mỗi câu, tên
bắt đầu bằng "cau_")

Mã thoát: 0 thành công, 2 lỗi đầu vào (thiếu cột, câu không khớp đáp án).
"""
import csv
import sys


def doc_csv(path, can_thay):
    with open(path, newline="", encoding="utf-8-sig") as fh:
        rows = list(csv.DictReader(fh))
    if not rows:
        raise ValueError("%s: tệp trống" % path)
    thieu = can_thay - set(rows[0])
    if thieu:
        raise ValueError("%s: thiếu cột %s" % (path, ", ".join(sorted(thieu))))
    return rows


def cham(dap_an, ket_qua, tong_diem):
    cau = {r["cau"].strip(): r["dap_an"].strip().upper() for r in dap_an}
    muc = {r["cau"].strip(): r.get("muc_do", "").strip() for r in dap_an}
    diem_cau = tong_diem / len(cau) if cau else 0.0
    cot_cau = [c for c in ket_qua[0] if c and c.startswith("cau_")]
    if len(cot_cau) != len(cau):
        raise ValueError("số cột câu (%d) khác số câu trong đáp án (%d)"
                         % (len(cot_cau), len(cau)))
    bang = []
    for hs in ket_qua:
        dung, tron = 0, []
        for c in sorted(cau, key=lambda x: int(x) if x.isdigit() else 0):
            tra_loi = (hs.get("cau_" + c) or "").strip().upper()
            if tra_loi == cau[c]:
                dung += 1
            else:
                tron.append((c, tra_loi or "-", cau[c], muc.get(c, "")))
        bang.append((hs.get("ma_hs", "?"), dung, round(diem_cau * dung, 2), tron))
    return bang, diem_cau, len(cau)


def main(argv):
    tep = [a for a in argv if not a.startswith("--")]
    tuy_chon = dict(a[2:].split("=", 1) for a in argv if a.startswith("--") and "=" in a)
    if len(tep) < 2:
        print(__doc__)
        return 2
    tong = float(tuy_chon.get("diem", "10"))
    try:
        dap_an = doc_csv(tep[0], {"cau", "dap_an"})
        ket_qua = doc_csv(tep[1], {"ma_hs"})
        bang, diem_cau, n_cau = cham(dap_an, ket_qua, tong)
    except (OSError, ValueError, KeyError) as exc:
        print("LỖI ĐẦU VÀO: %s" % exc)
        return 2

    print("Đáp án %d câu, %.2f điểm/câu, %d bài." % (n_cau, diem_cau, len(bang)))
    cho_le = []
    for ma, dung, diem, tron in sorted(bang, key=lambda x: -x[2]):
        print("  %-6s %2d/%d câu  %5.2f điểm" % (ma, dung, n_cau, diem))
        for c, tl, dap, muc in tron:
            cho_le.append((c, tl, dap, muc, ma))
    if cho_le:
        dem = {}
        for c, tl, dap, muc, ma in cho_le:
            dem[(c, dap, muc)] = dem.get((c, dap, muc), 0) + 1
        print("PHÂN TÍCH ĐỘ KHÓ (câu sai nhiều nhất)")
        for (c, dap, muc), so in sorted(dem.items(), key=lambda x: -x[1])[:5]:
            print("  câu %s (đáp án %s, %s): %d/%d bài sai" % (c, dap, muc or "-", so, len(bang)))
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
