#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Kiểm tra tính tự nhất quán của một ma trận đề kiểm tra.

Cách dùng:
    python3 kiem_tra.py duong-dan/ma-tran.csv [--tong=10] [--ti-le=40,30,20,10]

Mã thoát: 0 = không lỗi, 1 = có lỗi số học, 2 = không đọc được tệp.
"""
import csv
import sys
import unicodedata

TEN_MUC = ["Nhận biết", "Thông hiểu", "Vận dụng", "Vận dụng cao"]
SAI_SO_TI_LE = 10.0      # điểm phần trăm so với tỉ lệ mong muốn
SAI_SO_TIEN = 1e-6


def kh_dau(s):
    s = s.replace("Đ", "D").replace("đ", "d")
    tach = unicodedata.normalize("NFD", s)
    return "".join(c for c in tach if unicodedata.category(c) != "Mn")


def giong(muc):
    """Trả về nhãn chuẩn cho một tên mức độ, có dấu hay không dấu đều nhận được."""
    key = kh_dau(muc).lower().replace(" ", "")
    for ten in TEN_MUC:
        if kh_dau(ten).lower().replace(" ", "") == key:
            return ten
    return None


def doc(path):
    with open(path, newline="", encoding="utf-8-sig") as fh:
        rows = [r for r in csv.DictReader(fh) if r.get("muc_do")]
    if not rows:
        raise ValueError("tệp trống hoặc thiếu dòng tiêu đề")
    thieu = {"muc_do", "ten_bai", "so_cau", "diem_moi_cau", "tong_diem"} - set(rows[0])
    if thieu:
        raise ValueError("thiếu cột: " + ", ".join(sorted(thieu)))
    return rows


def main(argv):
    tep = [a for a in argv if not a.startswith("--")]
    tuy_chon = dict(a[2:].split("=", 1) for a in argv if a.startswith("--") and "=" in a)
    if not tep:
        print(__doc__)
        return 2
    tong_mong = float(tuy_chon.get("tong", "10"))
    ti_le = [float(x) for x in tuy_chon.get("ti-le", "40,30,20,10").split(",")]

    try:
        rows = doc(tep[0])
    except (OSError, ValueError, csv.Error) as exc:
        print("LỖI ĐỌC TỆP: %s" % exc)
        return 2

    loi, canh_bao, diem = [], [], {}
    for r in rows:
        muc = giong(r["muc_do"])
        if muc is None:
            loi.append("mục độ không nhận diện được: %r" % r["muc_do"])
            continue
        try:
            n = int(float(r["so_cau"]))
            mot_cau = float(r["diem_moi_cau"])
            tong_dong = float(r["tong_diem"])
        except ValueError:
            loi.append("%s: có ô không phải số" % r["muc_do"])
            continue
        if n <= 0:
            loi.append("%s: số_câu = %d, phải lớn hơn 0" % (muc, n))
        if not 0.25 <= mot_cau <= 4.0:
            loi.append("%s: điểm_mỗi_câu = %.2f, ngoài dải [0,25; 4,00]" % (muc, mot_cau))
        if abs(n * mot_cau - tong_dong) > SAI_SO_TIEN:
            loi.append("%s: %d × %.2f = %.2f, không khớp tổng_diem = %.2f"
                       % (muc, n, mot_cau, n * mot_cau, tong_dong))
        diem[muc] = diem.get(muc, 0.0) + tong_dong

    tong = sum(diem.values())
    if abs(tong - tong_mong) > SAI_SO_TIEN:
        loi.append("tổng điểm = %.2f, khác mức mong đợi %.2f" % (tong, tong_mong))
    for muc, muc_tieu in zip(TEN_MUC, ti_le):
        thuc = diem.get(muc, 0.0) / tong * 100.0 if tong else 0.0
        if abs(thuc - muc_tieu) > SAI_SO_TI_LE:
            canh_bao.append("%s đang %.1f%% điểm, mục tiêu %.0f%% (lệch %+.1f điểm %%)"
                            % (muc, thuc, muc_tieu, thuc - muc_tieu))

    print("MA TRẬN: %d dòng, %d mức độ, tổng %.2f điểm" % (len(rows), len(diem), tong))
    for muc in TEN_MUC:
        if muc in diem and tong:
            print("  %-14s %5.2f điểm  %5.1f%%" % (muc, diem[muc], diem[muc] / tong * 100))
    for c in canh_bao:
        print("CẢNH BÁO  " + c)
    for l in loi:
        print("LỖI       " + l)
    if not loi and not canh_bao:
        print("ĐẠT: số học nhất quán, tỉ lệ nằm trong dung sai ±%.0f điểm %%." % SAI_SO_TI_LE)
    print("Kết luận: %d lỗi, %d cảnh báo." % (len(loi), len(canh_bao)))
    return 1 if loi else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
