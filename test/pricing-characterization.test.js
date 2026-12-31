// Test bao quanh src/pricing.js: ghi lại điều mã ĐANG làm trước khi sửa bảng giá, kể cả chỗ lạ (ghi lại, chưa sửa).
// Số tiền và dòng hóa đơn chép từ đầu ra thật của mã cũ, không tính lại theo README.
const test = require('node:test');
const assert = require('node:assert/strict');
const { calculatePrice, invoiceLine } = require('../src/pricing');

// Mỗi dòng: [kg hoặc số món, gấp, thành viên, tiền, dòng hóa đơn].

test('bao quanh: giặt sấy: tối thiểu 3 kg, làm tròn cân, gấp +50%, thành viên -10%', () => {
  const rows = [
    [1, false, false, 45000, 'Giặt sấy 3 kg x 15.000đ = 45.000đ'],
    [1, true, false, 68000, 'Giặt sấy 3 kg x 15.000đ, gấp +50% = 68.000đ'],
    [1, false, true, 45000, 'Giặt sấy 3 kg x 15.000đ = 45.000đ'],
    [1, true, true, 68000, 'Giặt sấy 3 kg x 15.000đ, gấp +50% = 68.000đ'],
    [3, false, false, 45000, 'Giặt sấy 3 kg x 15.000đ = 45.000đ'],
    [3, true, false, 68000, 'Giặt sấy 3 kg x 15.000đ, gấp +50% = 68.000đ'],
    [3, false, true, 45000, 'Giặt sấy 3 kg x 15.000đ = 45.000đ'],
    [3, true, true, 68000, 'Giặt sấy 3 kg x 15.000đ, gấp +50% = 68.000đ'],
    [3.01, false, false, 53000, 'Giặt sấy 3,5 kg x 15.000đ = 53.000đ'],
    [3.01, true, false, 79000, 'Giặt sấy 3,5 kg x 15.000đ, gấp +50% = 79.000đ'],
    [3.01, false, true, 53000, 'Giặt sấy 3,5 kg x 15.000đ = 53.000đ'],
    [3.01, true, true, 79000, 'Giặt sấy 3,5 kg x 15.000đ, gấp +50% = 79.000đ'],
    [4.5, false, false, 68000, 'Giặt sấy 4,5 kg x 15.000đ = 68.000đ'],
    [4.5, true, false, 101000, 'Giặt sấy 4,5 kg x 15.000đ, gấp +50% = 101.000đ'],
    [4.5, false, true, 68000, 'Giặt sấy 4,5 kg x 15.000đ = 68.000đ'],
    [4.5, true, true, 101000, 'Giặt sấy 4,5 kg x 15.000đ, gấp +50% = 101.000đ'],
    [4.6, false, false, 75000, 'Giặt sấy 5 kg x 15.000đ = 75.000đ'],
    [4.6, true, false, 113000, 'Giặt sấy 5 kg x 15.000đ, gấp +50% = 113.000đ'],
    [4.6, false, true, 75000, 'Giặt sấy 5 kg x 15.000đ = 75.000đ'],
    [4.6, true, true, 113000, 'Giặt sấy 5 kg x 15.000đ, gấp +50% = 113.000đ'],
    [5, false, false, 75000, 'Giặt sấy 5 kg x 15.000đ = 75.000đ'],
    [5, true, false, 113000, 'Giặt sấy 5 kg x 15.000đ, gấp +50% = 113.000đ'],
    [5, false, true, 75000, 'Giặt sấy 5 kg x 15.000đ = 75.000đ'],
    [5, true, true, 113000, 'Giặt sấy 5 kg x 15.000đ, gấp +50% = 113.000đ'],
    [5.01, false, false, 83000, 'Giặt sấy 5,5 kg x 15.000đ = 83.000đ'],
    [5.01, true, false, 124000, 'Giặt sấy 5,5 kg x 15.000đ, gấp +50% = 124.000đ'],
    [5.01, false, true, 74000, 'Giặt sấy 5,5 kg x 15.000đ, thành viên -10% = 74.000đ'],
    [5.01, true, true, 111000, 'Giặt sấy 5,5 kg x 15.000đ, thành viên -10%, gấp +50% = 111.000đ'],
    [7, false, false, 105000, 'Giặt sấy 7 kg x 15.000đ = 105.000đ'],
    [7, true, false, 158000, 'Giặt sấy 7 kg x 15.000đ, gấp +50% = 158.000đ'],
    [7, false, true, 95000, 'Giặt sấy 7 kg x 15.000đ, thành viên -10% = 95.000đ'],
    [7, true, true, 142000, 'Giặt sấy 7 kg x 15.000đ, thành viên -10%, gấp +50% = 142.000đ'],
    [50, false, false, 750000, 'Giặt sấy 50 kg x 15.000đ = 750.000đ'],
    [50, true, false, 1125000, 'Giặt sấy 50 kg x 15.000đ, gấp +50% = 1.125.000đ'],
    [50, false, true, 675000, 'Giặt sấy 50 kg x 15.000đ, thành viên -10% = 675.000đ'],
    [50, true, true, 1013000, 'Giặt sấy 50 kg x 15.000đ, thành viên -10%, gấp +50% = 1.013.000đ'],
  ];
  for (const [kg, rush, member, price, line] of rows) {
    const d = { service: 'wash_dry', kg, rush, member };
    assert.equal(calculatePrice(d), price, JSON.stringify(d));
    assert.equal(invoiceLine(d), line, JSON.stringify(d));
  }
});

test('bao quanh: giặt ủi: tối thiểu 3 kg, làm tròn cân, gấp +50%, thành viên -10%', () => {
  const rows = [
    [2.9, false, false, 75000, 'Giặt ủi 3 kg x 25.000đ = 75.000đ'],
    [2.9, true, false, 113000, 'Giặt ủi 3 kg x 25.000đ, gấp +50% = 113.000đ'],
    [2.9, false, true, 75000, 'Giặt ủi 3 kg x 25.000đ = 75.000đ'],
    [2.9, true, true, 113000, 'Giặt ủi 3 kg x 25.000đ, gấp +50% = 113.000đ'],
    [3.2, false, false, 88000, 'Giặt ủi 3,5 kg x 25.000đ = 88.000đ'],
    [3.2, true, false, 131000, 'Giặt ủi 3,5 kg x 25.000đ, gấp +50% = 131.000đ'],
    [3.2, false, true, 88000, 'Giặt ủi 3,5 kg x 25.000đ = 88.000đ'],
    [3.2, true, true, 131000, 'Giặt ủi 3,5 kg x 25.000đ, gấp +50% = 131.000đ'],
    [5, false, false, 125000, 'Giặt ủi 5 kg x 25.000đ = 125.000đ'],
    [5, true, false, 188000, 'Giặt ủi 5 kg x 25.000đ, gấp +50% = 188.000đ'],
    [5, false, true, 125000, 'Giặt ủi 5 kg x 25.000đ = 125.000đ'],
    [5, true, true, 188000, 'Giặt ủi 5 kg x 25.000đ, gấp +50% = 188.000đ'],
    [5.1, false, false, 138000, 'Giặt ủi 5,5 kg x 25.000đ = 138.000đ'],
    [5.1, true, false, 206000, 'Giặt ủi 5,5 kg x 25.000đ, gấp +50% = 206.000đ'],
    [5.1, false, true, 124000, 'Giặt ủi 5,5 kg x 25.000đ, thành viên -10% = 124.000đ'],
    [5.1, true, true, 186000, 'Giặt ủi 5,5 kg x 25.000đ, thành viên -10%, gấp +50% = 186.000đ'],
    [6.3, false, false, 163000, 'Giặt ủi 6,5 kg x 25.000đ = 163.000đ'],
    [6.3, true, false, 244000, 'Giặt ủi 6,5 kg x 25.000đ, gấp +50% = 244.000đ'],
    [6.3, false, true, 146000, 'Giặt ủi 6,5 kg x 25.000đ, thành viên -10% = 146.000đ'],
    [6.3, true, true, 219000, 'Giặt ủi 6,5 kg x 25.000đ, thành viên -10%, gấp +50% = 219.000đ'],
  ];
  for (const [kg, rush, member, price, line] of rows) {
    const d = { service: 'wash_iron', kg, rush, member };
    assert.equal(calculatePrice(d), price, JSON.stringify(d));
    assert.equal(invoiceLine(d), line, JSON.stringify(d));
  }
});

test('bao quanh: ủi: tối thiểu 2 kg, gấp chỉ +30%, thành viên -10%', () => {
  const rows = [
    [0.5, false, false, 24000, 'Ủi 2 kg x 12.000đ = 24.000đ'],
    [0.5, true, false, 31000, 'Ủi 2 kg x 12.000đ, gấp +30% = 31.000đ'],
    [0.5, false, true, 24000, 'Ủi 2 kg x 12.000đ = 24.000đ'],
    [0.5, true, true, 31000, 'Ủi 2 kg x 12.000đ, gấp +30% = 31.000đ'],
    [2, false, false, 24000, 'Ủi 2 kg x 12.000đ = 24.000đ'],
    [2, true, false, 31000, 'Ủi 2 kg x 12.000đ, gấp +30% = 31.000đ'],
    [2, false, true, 24000, 'Ủi 2 kg x 12.000đ = 24.000đ'],
    [2, true, true, 31000, 'Ủi 2 kg x 12.000đ, gấp +30% = 31.000đ'],
    [2.1, false, false, 30000, 'Ủi 2,5 kg x 12.000đ = 30.000đ'],
    [2.1, true, false, 39000, 'Ủi 2,5 kg x 12.000đ, gấp +30% = 39.000đ'],
    [2.1, false, true, 30000, 'Ủi 2,5 kg x 12.000đ = 30.000đ'],
    [2.1, true, true, 39000, 'Ủi 2,5 kg x 12.000đ, gấp +30% = 39.000đ'],
    [3, false, false, 36000, 'Ủi 3 kg x 12.000đ = 36.000đ'],
    [3, true, false, 47000, 'Ủi 3 kg x 12.000đ, gấp +30% = 47.000đ'],
    [3, false, true, 36000, 'Ủi 3 kg x 12.000đ = 36.000đ'],
    [3, true, true, 47000, 'Ủi 3 kg x 12.000đ, gấp +30% = 47.000đ'],
    [4.7, false, false, 60000, 'Ủi 5 kg x 12.000đ = 60.000đ'],
    [4.7, true, false, 78000, 'Ủi 5 kg x 12.000đ, gấp +30% = 78.000đ'],
    [4.7, false, true, 60000, 'Ủi 5 kg x 12.000đ = 60.000đ'],
    [4.7, true, true, 78000, 'Ủi 5 kg x 12.000đ, gấp +30% = 78.000đ'],
    [5, false, false, 60000, 'Ủi 5 kg x 12.000đ = 60.000đ'],
    [5, true, false, 78000, 'Ủi 5 kg x 12.000đ, gấp +30% = 78.000đ'],
    [5, false, true, 60000, 'Ủi 5 kg x 12.000đ = 60.000đ'],
    [5, true, true, 78000, 'Ủi 5 kg x 12.000đ, gấp +30% = 78.000đ'],
    [5.3, false, false, 66000, 'Ủi 5,5 kg x 12.000đ = 66.000đ'],
    [5.3, true, false, 86000, 'Ủi 5,5 kg x 12.000đ, gấp +30% = 86.000đ'],
    [5.3, false, true, 59000, 'Ủi 5,5 kg x 12.000đ, thành viên -10% = 59.000đ'],
    [5.3, true, true, 77000, 'Ủi 5,5 kg x 12.000đ, thành viên -10%, gấp +30% = 77.000đ'],
    [6, false, false, 72000, 'Ủi 6 kg x 12.000đ = 72.000đ'],
    [6, true, false, 94000, 'Ủi 6 kg x 12.000đ, gấp +30% = 94.000đ'],
    [6, false, true, 65000, 'Ủi 6 kg x 12.000đ, thành viên -10% = 65.000đ'],
    [6, true, true, 84000, 'Ủi 6 kg x 12.000đ, thành viên -10%, gấp +30% = 84.000đ'],
  ];
  for (const [kg, rush, member, price, line] of rows) {
    const d = { service: 'iron', kg, rush, member };
    assert.equal(calculatePrice(d), price, JSON.stringify(d));
    assert.equal(invoiceLine(d), line, JSON.stringify(d));
  }
});

test('bao quanh: giặt khô: tính theo món, gấp +50%, thành viên -10%', () => {
  const rows = [
    [1, false, false, 60000, 'Giặt khô 1 món x 60.000đ = 60.000đ'],
    [1, true, false, 90000, 'Giặt khô 1 món x 60.000đ, gấp +50% = 90.000đ'],
    [1, false, true, 60000, 'Giặt khô 1 món x 60.000đ = 60.000đ'],
    [1, true, true, 90000, 'Giặt khô 1 món x 60.000đ, gấp +50% = 90.000đ'],
    [5, false, false, 300000, 'Giặt khô 5 món x 60.000đ = 300.000đ'],
    [5, true, false, 450000, 'Giặt khô 5 món x 60.000đ, gấp +50% = 450.000đ'],
    [5, false, true, 300000, 'Giặt khô 5 món x 60.000đ = 300.000đ'],
    [5, true, true, 450000, 'Giặt khô 5 món x 60.000đ, gấp +50% = 450.000đ'],
    [6, false, false, 360000, 'Giặt khô 6 món x 60.000đ = 360.000đ'],
    [6, true, false, 540000, 'Giặt khô 6 món x 60.000đ, gấp +50% = 540.000đ'],
    [6, false, true, 324000, 'Giặt khô 6 món x 60.000đ, thành viên -10% = 324.000đ'],
    [6, true, true, 486000, 'Giặt khô 6 món x 60.000đ, thành viên -10%, gấp +50% = 486.000đ'],
    [20, false, false, 1200000, 'Giặt khô 20 món x 60.000đ = 1.200.000đ'],
    [20, true, false, 1800000, 'Giặt khô 20 món x 60.000đ, gấp +50% = 1.800.000đ'],
    [20, false, true, 1080000, 'Giặt khô 20 món x 60.000đ, thành viên -10% = 1.080.000đ'],
    [20, true, true, 1620000, 'Giặt khô 20 món x 60.000đ, thành viên -10%, gấp +50% = 1.620.000đ'],
  ];
  for (const [item_count, rush, member, price, line] of rows) {
    const d = { service: 'dry_clean', item_count, rush, member };
    assert.equal(calculatePrice(d), price, JSON.stringify(d));
    assert.equal(invoiceLine(d), line, JSON.stringify(d));
  }
});

test('bao quanh: thành viên đúng 5 kg, 5 món không được giảm, README ghi "từ 5" (chỗ lạ, ghi lại, chưa sửa)', () => {
  assert.equal(calculatePrice({ service: 'wash_dry', kg: 5, member: true }), 75000);
  assert.equal(invoiceLine({ service: 'wash_dry', kg: 5, member: true }), 'Giặt sấy 5 kg x 15.000đ = 75.000đ');
  assert.equal(calculatePrice({ service: 'wash_iron', kg: 5, member: true }), 125000);
  assert.equal(invoiceLine({ service: 'wash_iron', kg: 5, member: true }), 'Giặt ủi 5 kg x 25.000đ = 125.000đ');
  assert.equal(calculatePrice({ service: 'iron', kg: 5, member: true }), 60000);
  assert.equal(invoiceLine({ service: 'iron', kg: 5, member: true }), 'Ủi 5 kg x 12.000đ = 60.000đ');
  assert.equal(calculatePrice({ service: 'dry_clean', item_count: 5, member: true }), 300000);
  assert.equal(invoiceLine({ service: 'dry_clean', item_count: 5, member: true }), 'Giặt khô 5 món x 60.000đ = 300.000đ');
});

test('bao quanh: dịch vụ không có trong bảng giá trả -1, không báo lỗi (chỗ lạ, ghi lại, chưa sửa)', () => {
  assert.equal(calculatePrice({ service: 'abc', kg: 3 }), -1);
  assert.equal(invoiceLine({ service: 'abc', kg: 3 }), 'Dịch vụ không rõ: abc');
  assert.equal(calculatePrice({ service: 'abc', kg: 10, rush: true, member: true }), -1);
  assert.equal(invoiceLine({ service: 'abc', kg: 10, rush: true, member: true }), 'Dịch vụ không rõ: abc');
  assert.equal(calculatePrice({ kg: 3 }), -1);
  assert.equal(invoiceLine({ kg: 3 }), 'Dịch vụ không rõ: undefined');
});

test('bao quanh: thiếu kg ra NaN, không báo lỗi (chỗ lạ, ghi lại, chưa sửa)', () => {
  assert.equal(calculatePrice({ service: 'wash_dry' }), NaN);
  assert.equal(invoiceLine({ service: 'wash_dry' }), 'Giặt sấy NaN kg x 15.000đ = NaNđ');
});

test('bao quanh: kg bằng 0 vẫn tính mức tối thiểu; giặt khô thiếu số món ra 0đ (chỗ lạ, ghi lại, chưa sửa)', () => {
  assert.equal(calculatePrice({ service: 'wash_dry', kg: 0 }), 45000);
  assert.equal(invoiceLine({ service: 'wash_dry', kg: 0 }), 'Giặt sấy 3 kg x 15.000đ = 45.000đ');
  assert.equal(calculatePrice({ service: 'wash_iron', kg: 0 }), 75000);
  assert.equal(invoiceLine({ service: 'wash_iron', kg: 0 }), 'Giặt ủi 3 kg x 25.000đ = 75.000đ');
  assert.equal(calculatePrice({ service: 'iron', kg: 0 }), 24000);
  assert.equal(invoiceLine({ service: 'iron', kg: 0 }), 'Ủi 2 kg x 12.000đ = 24.000đ');
  assert.equal(calculatePrice({ service: 'dry_clean' }), 0);
  assert.equal(invoiceLine({ service: 'dry_clean' }), 'Giặt khô 0 món x 60.000đ = 0đ');
});
