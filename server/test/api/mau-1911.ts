// Hai lá số nam 1/1/1911 trên tuvi.vn, xem năm 2026, dùng để soi lại công thức an sao.
// Mỗi cung: tên cung, đại vận, tháng, ĐV., LN., Tràng Sinh, các sao (kèm chữ cái thế đứng nếu trang có ghi).
export type OMau = [ten: string, daiVan: number, thang: number, dv: string, ln: string, trangSinh: string, sao: string];
export const MAU_1911: { gio: number; o: Record<string, OMau> }[] = [
  {
    gio: 12, o: {
      Tỵ: ['Phu Thê', 103, 11, 'HUYNH', 'QUAN', 'Bệnh', 'Hồng Loan, Long Đức, L.Lộc Tồn, Đại Hao, Liêm Trinh H, Tham Lang H, Thiên Tài, Thiên Thọ, Địa Không Đ, Địa Kiếp, Đẩu Quân, L.Hóa Kỵ'],
      Ngọ: ['Huynh Đệ', 113, 12, 'MỆNH', 'NÔ', 'Tử', 'Địa Giải, Thiên Khôi, Thiên Phúc, L.Văn Khúc, Bạch Hổ, Phục Binh, L.Thái Tuế, L.Kình Dương, Cự Môn V'],
      Mùi: ['Mệnh', 3, 1, 'PHỤ', 'DI', 'Mộ', 'Thiên Giải, Thiên Đức, Phúc Đức, Đà La Đ, Quả Tú, Quan Phủ, Thiên Tướng Đ, Hỏa Tinh H'],
      Thân: ['Phụ Mẫu', 13, 2, 'PHÚC', 'TẬT', 'Tuyệt', 'Lộc Tồn B, Thiên Mã H, Bác Sĩ, L.Văn Xương, L.Thiên Mã, Thiên Hình Đ, Thiên Khốc H, Điếu Khách, L.Tang Môn, Thiên Lương V, Thiên Đồng M, Phong Cáo, L.Hóa Lộc, Hóa Kỵ'],
      Dậu: ['Phúc Đức', 23, 3, 'ĐIỀN', 'TÀI', 'Thai', 'Lực Sĩ, L.Hồng Loan, L.Thiên Việt, Kình Dương H, Trực Phù, Vũ Khúc Đ, Thất Sát H, Hóa Quyền, Linh Tinh H'],
      Tuất: ['Điền Trạch', 33, 4, 'QUAN', 'TỬ', 'Dưỡng', 'Hoa Cái, Thanh Long, Bát Tọa, Thái Tuế, Địa Võng, Thái Dương H, Văn Khúc Đ, Thiên Quý, Hóa Lộc'],
      Hợi: ['Quan Lộc', 43, 5, 'NÔ', 'PHỐI', 'Trường Sinh', 'Hữu Bật, Thiên Quan, Văn Tinh, Thiên Hỉ, Thiếu Dương, L.Thiên Khôi, Cô Thần, Thiên Không, Kiếp Sát, Tiểu Hao, L.Kiếp Sát'],
      Tý: ['Nô Bộc', 53, 6, 'DI', 'HUYNH', 'Mộc Dục', 'Thiên Y, Phượng Các, Giải Thần, Thiên Riêu H, Tang Môn, Tướng Quân, L.Thiên Khốc, L.Thiên Hư, Thiên Cơ Đ, Thai Phụ, L.Hóa Quyền, Thiên Thương'],
      Sửu: ['Thiên Di', 63, 7, 'TẬT', 'MỆNH', 'Quan Đới', 'Đường Phù, Thiếu Âm, Tấu Thư, Phá Toái, Phá Quân V, Tử Vi Đ'],
      Dần: ['Tật Ách', 73, 8, 'TÀI', 'PHỤ', 'Lâm Quan', 'Thiên Trù, Thiên Việt, Long Trì, Quan Phù, Phi Liêm, L.Bạch Hổ, Thiên Sứ'],
      Mão: ['Tài Bạch', 83, 9, 'TỬ', 'PHÚC', 'Đế Vượng', 'Tả Phù, Đào Hoa, Nguyệt Đức, Hỉ Thần, L.Đào Hoa, Tử Phù, Thiên Phủ B'],
      Thìn: ['Tử Tức', 93, 10, 'PHỐI', 'ĐIỀN', 'Suy', 'Quốc Ấn, Tam Thai, Lưu Hà, Thiên Hư H, Tuế Phá, Bệnh Phù, Thiên La, Thái Âm H, Văn Xương Đ, Ân Quang, L.Hóa Khoa, Hóa Khoa'],
    },
  },
  {
    gio: 4, o: {
      Tỵ: ['Thiên Di', 65, 3, 'TẬT', 'PHÚC', 'Tuyệt', 'Hồng Loan, Long Đức, L.Lộc Tồn, Đại Hao, Thiên Phủ Đ'],
      Ngọ: ['Tật Ách', 75, 4, 'TÀI', 'ĐIỀN', 'Thai', 'Địa Giải, Thiên Khôi, Thiên Phúc, L.Văn Khúc, Bạch Hổ, Phục Binh, L.Thái Tuế, L.Kình Dương, Thiên Đồng H, Thái Âm H, Văn Khúc H, Thiên Quý, L.Hóa Lộc, Hóa Khoa, Thiên Sứ, Hóa Kỵ'],
      Mùi: ['Tài Bạch', 85, 5, 'TỬ', 'QUAN', 'Dưỡng', 'Thiên Giải, Thiên Đức, Phúc Đức, Đà La Đ, Quả Tú, Quan Phủ, Vũ Khúc M, Tham Lang M, Hóa Quyền'],
      Thân: ['Tử Tức', 95, 6, 'PHỐI', 'NÔ', 'Trường Sinh', 'Lộc Tồn B, Thiên Mã H, Bác Sĩ, L.Văn Xương, L.Thiên Mã, Thiên Hình Đ, Thiên Khốc H, Điếu Khách, L.Tang Môn, Cự Môn Đ, Thái Dương H, Văn Xương H, Thai Phụ, Ân Quang, L.Hóa Khoa, Hóa Lộc'],
      Dậu: ['Phu Thê', 105, 7, 'HUYNH', 'DI', 'Mộc Dục', 'Lực Sĩ, L.Hồng Loan, L.Thiên Việt, Kình Dương H, Trực Phù, Thiên Tướng H, Thiên Tài, Địa Không H'],
      Tuất: ['Huynh Đệ', 115, 8, 'MỆNH', 'TẬT', 'Quan Đới', 'Hoa Cái, Thanh Long, Bát Tọa, Thái Tuế, Địa Võng, Thiên Cơ M, Thiên Lương M, L.Hóa Quyền'],
      Hợi: ['Mệnh', 5, 9, 'PHỤ', 'TÀI', 'Lâm Quan', 'Hữu Bật, Thiên Quan, Văn Tinh, Thiên Hỉ, Thiếu Dương, L.Thiên Khôi, Cô Thần, Thiên Không, Kiếp Sát, Tiểu Hao, L.Kiếp Sát, Tử Vi B, Thất Sát V'],
      Tý: ['Phụ Mẫu', 15, 10, 'PHÚC', 'TỬ', 'Đế Vượng', 'Thiên Y, Phượng Các, Giải Thần, Thiên Riêu H, Tang Môn, Tướng Quân, L.Thiên Khốc, L.Thiên Hư'],
      Sửu: ['Phúc Đức', 25, 11, 'ĐIỀN', 'PHỐI', 'Suy', 'Đường Phù, Thiếu Âm, Tấu Thư, Phá Toái, Thiên Thọ, Linh Tinh H, Địa Kiếp, Đẩu Quân'],
      Dần: ['Điền Trạch', 35, 12, 'QUAN', 'HUYNH', 'Bệnh', 'Thiên Trù, Thiên Việt, Long Trì, Quan Phù, Phi Liêm, L.Bạch Hổ'],
      Mão: ['Quan Lộc', 45, 1, 'NÔ', 'MỆNH', 'Tử', 'Tả Phù, Đào Hoa, Nguyệt Đức, Hỉ Thần, L.Đào Hoa, Tử Phù, Phá Quân H, Liêm Trinh H, Hỏa Tinh Đ, L.Hóa Kỵ'],
      Thìn: ['Nô Bộc', 55, 2, 'DI', 'PHỤ', 'Mộ', 'Quốc Ấn, Tam Thai, Lưu Hà, Thiên Hư H, Tuế Phá, Bệnh Phù, Thiên La, Phong Cáo, Thiên Thương'],
    },
  },
];
