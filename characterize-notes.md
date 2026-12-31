# Bài 4: Ghi chú test bao quanh src/pricing.js

- Họ tên: Phùng Văn Vượng
- Lớp: HN-KS24-CNTT1

Mức AI: AI-1 theo đề trên LMS (phiếu gốc ghi AI-0). Có dùng Claude Code hỗ trợ chạy lệnh và viết test.

## Điều README nói và điều mã làm

Mỗi dòng một điều của bảng giá trong `README.md` em đã thử. Cột "Lệnh" ghi lệnh `node -e` đã chạy (trong dấu backtick). Cột cuối ghi `Khớp` hoặc `Chỗ lạ`.

| Điều trong README | Lệnh | Mã trả về | Khớp hay Chỗ lạ |
|---|---|---|---|
| Cân làm tròn lên 0,5 kg; tổng làm tròn đến nghìn đồng | `node -e "const p=require('./src/pricing'); const d={service:'wash_iron',kg:3.2}; console.log(p.calculatePrice(d), p.invoiceLine(d))"` | 88000, `Giặt ủi 3,5 kg x 25.000đ = 88.000đ` | Khớp |
| Giặt sấy 15.000đ/kg, tối thiểu 3 kg | `node -e "const p=require('./src/pricing'); const d={service:'wash_dry',kg:1}; console.log(p.calculatePrice(d), p.invoiceLine(d))"` | 45000, `Giặt sấy 3 kg x 15.000đ = 45.000đ` | Khớp |
| Gấp trong ngày: ủi cộng 30% | `node -e "const p=require('./src/pricing'); const d={service:'iron',kg:3,rush:true}; console.log(p.calculatePrice(d), p.invoiceLine(d))"` | 47000, `Ủi 3 kg x 12.000đ, gấp +30% = 47.000đ` | Khớp |
| Thành viên giảm 10% (đơn trên 5 kg) | `node -e "const p=require('./src/pricing'); const d={service:'wash_dry',kg:7,member:true}; console.log(p.calculatePrice(d), p.invoiceLine(d))"` | 95000, `Giặt sấy 7 kg x 15.000đ, thành viên -10% = 95.000đ` | Khớp |
| Thành viên giảm 10% cho đơn từ 5 kg: thử đúng 5 kg | `node -e "const p=require('./src/pricing'); const d={service:'wash_dry',kg:5,member:true}; console.log(p.calculatePrice(d), p.invoiceLine(d))"` | 75000, `Giặt sấy 5 kg x 15.000đ = 75.000đ` | Chỗ lạ: đúng 5 kg không được giảm (mã so `> 5`) |
| Giặt khô giảm từ 5 món: thử đúng 5 món | `node -e "const p=require('./src/pricing'); const d={service:'dry_clean',item_count:5,member:true}; console.log(p.calculatePrice(d), p.invoiceLine(d))"` | 300000, `Giặt khô 5 món x 60.000đ = 300.000đ` | Chỗ lạ: đúng 5 món không được giảm |
| Bảng giá chỉ có bốn dịch vụ: thử dịch vụ khác | `node -e "const p=require('./src/pricing'); const d={service:'abc',kg:3}; console.log(p.calculatePrice(d), p.invoiceLine(d))"` | -1, `Dịch vụ không rõ: abc` | Chỗ lạ: trả -1 chứ không báo lỗi (`POST /orders` đang dựa vào số âm này để trả 400) |

## Kết quả

- Tệp test bao quanh, số test: `test/pricing-characterization.test.js`, 8 test (104 trường hợp trong bốn bảng, cộng các chỗ lạ), xanh hết trên mã cũ
- Chỗ lạ đã ghi lại (chưa sửa), test nào ghi: bốn test có chữ "chỗ lạ" trong tên: (1) thành viên đúng 5 kg, 5 món không được giảm; (2) dịch vụ không có trong bảng giá trả -1; (3) thiếu kg ra NaN; (4) kg bằng 0 vẫn tính mức tối thiểu, giặt khô thiếu số món ra 0đ
- Kết quả lệnh broken (bản sai nào đỏ, bản nào xanh): cả ba bản đều đỏ, không bản nào xanh. broken_1 đỏ 5 test, broken_2 đỏ 3 test, broken_3 đỏ 1 test
