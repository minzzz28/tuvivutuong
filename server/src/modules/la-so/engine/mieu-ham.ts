// Thế đứng của sao. Chuỗi 12 ký tự ứng với Tý..Hợi, dấu - là không có thế hoặc sao không tới cung đó.
export type The = 'Miếu' | 'Vượng' | 'Đắc' | 'Bình' | 'Hãm';
const TEN: Record<string, The> = { M: 'Miếu', V: 'Vượng', D: 'Đắc', B: 'Bình', H: 'Hãm' };

/** Bảng theo "Hi Di khảo luận", chương hai. */
export const BANG_HI_DI: Record<string, string> = {
  //             TSDMTTNMTDTH
  'Tử Vi':      'MDMBVBMDMBVB', // tr.122
  'Thiên Cơ':   'BBHMMDBBDMMH', // tr.129
  'Thái Dương': 'HDVVVMMDHHHH', // tr.135. Sách in vượng ở "Thân", trùng hàng hãm; sửa thành Thìn. Tý lấy theo đoạn cuối trang.
  'Vũ Khúc':    'VMVDMHVMVDMH', // tr.142
  'Thiên Đồng': 'VHMBHBHHMHHB', // tr.145-146
  'Liêm Trinh': 'VBVHMHVBVHMH', // tr.150
  'Thiên Phủ':  'MBMBVDMDMBVD', // tr.155
  'Thái Âm':    'VBHHHHHBVMMM', // tr.159
  'Tham Lang':  'HMVHMHHMVHMH', // tr.164
  'Cự Môn':     'VHVMHHVHDMHD', // tr.169
  'Thiên Tướng':'VDMHVDVDMHVD', // tr.174
  'Thiên Lương':'VBVVMHMBVHMH', // tr.178
  'Thất Sát':   'MBMHHVMBMHHV', // tr.182. Dần, Thân lấy theo tr.187 và tr.368.
  'Phá Quân':   'MVHHDHMVHHDH', // tr.187
  'Văn Xương':  'HDHHDDHDHHDD', // tr.201
  'Văn Khúc':   'HDHHDDHDHHDD',
  'Hỏa Tinh':   'HHDDDDDHHHHH', // tr.206, 209
  'Linh Tinh':  'HHDDDDDHHHHH',
  'Địa Không':  'HHDHHDHHDHHD', // tr.206
  'Địa Kiếp':   'HHDHHDHHDHHD',
  'Kình Dương': 'HDHHDHHDHHDH', // tr.214, 227: chỉ đắc ở Thìn Tuất Sửu Mùi
  'Đà La':      'HDHHDHHDHHDH', // tr.227
};
/** Bảng theo "Tử vi hàm số" (Nguyễn Phát Lộc), phần ý nghĩa chính tinh. 42 ô có trên ba lá số tuvi.vn đều khớp.
 *  Ba chỗ in nhầm đã sửa: Thiên Lương hãm ở "Tý" là Tỵ, Vũ Khúc đắc ở "Dần" là Dậu, "Mạo" là Mão. Phụ tinh dùng chung bảng Hi Di,
 *  riêng sáu sao cuối theo tuvi.vn, đối chiếu 114 lá. */
export const BANG_PHO_BIEN: Record<string, string> = {
  ...BANG_HI_DI,
  //             TSDMTTNMTDTH
  'Tử Vi':      'BDMBVMMDMBVB', // tr.135
  'Thiên Cơ':   'DDHMMVDDVMMH', // tr.118
  'Thái Dương': 'HDVVVMMDHHHH', // tr.108
  'Vũ Khúc':    'VMVDMHVMVDMH', // tr.140-141
  'Thiên Đồng': 'VHMDHDHHMHHD', // tr.123
  'Liêm Trinh': 'VDVHMHVDVHMH', // tr.90
  'Thiên Phủ':  'MBMBVDMDMBVD', // tr.129
  'Thái Âm':    'VDHHHHHDVMMM', // tr.103
  'Tham Lang':  'HMDHVHHMDHVH', // tr.99
  'Cự Môn':     'VHVMHHVHDMHD', // tr.85
  'Thiên Tướng':'VDMHVDVDMHVD', // tr.131
  'Thiên Lương':'VDVVMHMDVHMH', // tr.125-126
  'Thất Sát':   'MDMHHVMDMHHV', // tr.113
  'Phá Quân':   'MVHHDHMVHHDH', // tr.94
  'Lộc Tồn':    'M-MM--M-BB--',
  'Thiên Mã':   '--D--D--H--H',
  'Thiên Hình': 'HHDDHHHHDDHH',
  'Thiên Khốc': 'D-HDHHDDHDHH',
  'Thiên Hư':   'HHHHHDHHDHHD',
  'Thiên Riêu': 'HHDDHHHHHDDH',
};
export type BangThe = 'phoBien' | 'hiDi';
export const theDung = (sao: string, cung: number, bang: BangThe = 'phoBien'): The | undefined => { const b = (bang === 'hiDi' ? BANG_HI_DI : BANG_PHO_BIEN)[sao]; return b ? TEN[b[cung]] : undefined; };
