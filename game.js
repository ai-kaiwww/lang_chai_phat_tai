// Làng Chài Phát Tài: bản nhân vật đi câu, mang cá đi bán, đứng lên ô để nâng cấp
{
const cv = document.getElementById('cv'), ctx = cv.getContext('2d');
const SAVE = 'langchai-carry-v1';
const $ = id => document.getElementById(id);

// ================= dữ liệu từng đảo =================
// mỗi đảo một bản đồ, món hàng, máy móc và cơ chế riêng
const LEVELED = { bag: { max: Infinity, g: 1.7 }, spd: { max: Infinity, g: 1.75 } };
const ISL = [];
// ---------- đảo 1: Làng chài (giữ nguyên như cũ) ----------
ISL[0] = () => ({
  name: 'Làng chài',
  ITEMS: {
    ca: { n: 'Cá rô', v: 4, c: '#6fa8bd' },
    muc: { n: 'Mực', v: 10, c: '#f2a7b8' },
    ngu: { n: 'Cá ngừ', v: 28, c: '#2f5d8a' },
    canuong: { n: 'Cá nướng', v: 12, c: '#c9783a' },
    mucnuong: { n: 'Mực nướng', v: 30, c: '#e0663a' },
    hop: { n: 'Cá hộp', v: 110, c: '#d23c3c' },
  },
  WORLD: { w: 22, h: 26, shore: 4.5 }, start: [11, 7.5],
  ZONES: {
    base: { x: 6, y: 4.5, w: 10, h: 10.5, name: 'Bến cá' },
    east: { x: 16, y: 4.5, w: 5, h: 10.5, name: 'Khu nướng', req: 'east' },
    west: { x: 1, y: 4.5, w: 5, h: 10.5, name: 'Bến mực', req: 'west' },
    south: { x: 6, y: 15, w: 10, h: 8, name: 'Xưởng hộp', req: 'south' },
  },
  SPOTS: {
    A: { x: 8, y: 3.1, item: 'ca', req: null, fish: 'fishA', pile: 'pA' },
    B: { x: 13.5, y: 3.1, item: 'ca', req: 'spotB', fish: 'fishB', pile: 'pB' },
    C: { x: 2.4, y: 3.1, item: 'muc', req: 'spotC', fish: 'fishC', pile: 'pC' },
    D: { x: 4.9, y: 3.1, item: 'muc', req: 'spotD', fish: 'fishD', pile: 'pD' },
    E: { x: 18.6, y: 3.1, item: 'ngu', req: 'spotE', fish: 'fishE', pile: 'pE', boat: true },
  },
  SLOTS: {
    pA: { x: 9.1, y: 5.5, kind: 'pile', cap: 24, req: 'fishA' },
    pB: { x: 14.6, y: 5.5, kind: 'pile', cap: 24, req: 'fishB' },
    pC: { x: 3.4, y: 5.5, kind: 'pile', cap: 24, req: 'fishC' },
    pD: { x: 5.5, y: 5.5, kind: 'pile', cap: 24, req: 'fishD' },
    pE: { x: 19.7, y: 5.5, kind: 'pile', cap: 24, req: 'fishE' },
    grillIn: { x: 17.1, y: 7.8, kind: 'in', cap: 24, req: 'grill', acc: ['ca', 'muc'], label: 'Bỏ cá, mực' },
    grillOut: { x: 19.9, y: 7.8, kind: 'out', cap: 40, req: 'grill', label: 'Lấy đồ nướng' },
    canIn: { x: 6.9, y: 19, kind: 'in', cap: 24, req: 'canner', acc: ['ngu'], label: 'Bỏ cá ngừ' },
    canOut: { x: 9.7, y: 19, kind: 'out', cap: 40, req: 'canner', label: 'Lấy cá hộp' },
    c1: { x: 11, y: 9.9, kind: 'counter', cap: 40, req: null, acc: ['ngu', 'muc', 'ca'], label: 'Bày cá lên sạp' },
    c2: { x: 18.5, y: 10.9, kind: 'counter', cap: 40, req: 'c2', acc: ['mucnuong', 'canuong'], label: 'Bày đồ nướng' },
    tr: { x: 13.6, y: 20.5, kind: 'counter', cap: 60, req: 'truck', acc: ['hop'], label: 'Xếp hàng lên xe' },
  },
  COUNTERS: {
    c1: { x: 11, y: 11, cash: { x: 12.9, y: 12.3 }, qx: 11, qy: 12.4, cashier: 'cash1', name: 'Sạp hải sản', stripe: '#ff5a3c' },
    c2: { x: 18.5, y: 12, cash: { x: 20.2, y: 13.1 }, qx: 18.5, qy: 13.4, cashier: 'cash2', req: 'c2', name: 'Quầy đồ nướng', stripe: '#2f9e5b' },
    tr: { x: 14.5, y: 22.2, cash: { x: 12.3, y: 21.9 }, truck: true, cashier: 'cashT', req: 'truck', name: 'Bến xe tải' },
  },
  truckLabel: 'CÁ HỘP',
  STATIONS: {
    grill: { x: 18.5, y: 7.8, in: 'grillIn', out: 'grillOut', map: { ca: 'canuong', muc: 'mucnuong' }, req: 'grill', type: 'grill', fast: 'grillSpd', t: [1.4, 0.7] },
    canner: { x: 8.3, y: 19, in: 'canIn', out: 'canOut', map: { ngu: 'hop' }, req: 'canner', type: 'machine', sign: 'Đóng hộp', fast: 'canSpd', t: [2.0, 1.0] },
  },
  CARRIERS: {
    carry1: { home: [8, 8], jobs: [{ from: ['pA', 'pB'], to: 'c1' }] },
    carry2: { home: [16.8, 6], jobs: [{ from: ['pA', 'pB', 'pC', 'pD'], to: 'grillIn' }, { from: ['grillOut'], to: 'c2' }] },
    carry3: { home: [3.5, 9], jobs: [{ from: ['pC', 'pD'], to: 'c1' }] },
    carry4: { home: [12, 17], jobs: [{ from: ['pE'], to: 'canIn' }, { from: ['canOut'], to: 'tr' }] },
    carry5: { home: [17, 10], jobs: [{ from: ['grillOut'], to: 'c2' }] },
  },
  AUTO: { grill: ['c2'], canner: ['truck'] },
  scaled: true,
  PADS: [
    ['spotB', 'Chỗ câu|thứ hai', 25, 13.5, 6.4, []],
    ['bag', 'Giỏ', 25, 13.9, 8.6, ['spotB']],
    ['fishA', 'Thuê|ngư dân', 60, 7, 6.6, ['spotB']],
    ['cash1', 'Thuê|thu ngân', 120, 8.4, 12.4, ['fishA']],
    ['fishB', 'Thuê|ngư dân', 120, 12.4, 6.6, ['fishA']],
    ['carry1', 'Người|chở cá', 220, 7.2, 9.2, ['fishB']],
    ['spd', 'Dép', 40, 13.9, 10.9, ['spotB']],
    ['east', 'Mở khu|nướng', 350, 15.1, 7.2, ['carry1']],
    ['grill', 'Bếp nướng|+ quầy bán', 600, 18.5, 7.8, ['east']],
    ['c2', 'Quầy|đồ nướng', 400, 18.5, 11.5, ['grill']],
    ['cash2', 'Thuê|thu ngân', 600, 17, 14, ['c2']],
    ['carry2', 'Thuê|phụ bếp', 900, 17.2, 5.7, ['c2']],
    ['grillSpd', 'Bếp đôi|nướng x2', 1200, 17.3, 9.6, ['carry2']],
    ['west', 'Mở bến|mực', 1500, 6.8, 13.2, ['carry2']],
    ['spotC', 'Chỗ câu|mực', 800, 2.4, 6.4, ['west']],
    ['fishC', 'Thuê|ngư dân', 1200, 2.6, 8.4, ['spotC']],
    ['spotD', 'Chỗ câu|mực 2', 1500, 4.6, 8.4, ['spotC']],
    ['fishD', 'Thuê|ngư dân', 1800, 2.6, 10.4, ['spotD']],
    ['carry3', 'Người|chở mực', 2400, 4.6, 10.4, ['fishC']],
    ['sign', 'Biển hiệu|đông khách', 2000, 9.4, 8.4, ['west']],
    ['south', 'Mở xưởng|đóng hộp', 5000, 8.2, 14.4, ['carry3']],
    ['spotE', 'Thuyền|cá ngừ', 4000, 18.6, 5.6, ['south']],
    ['canner', 'Máy hộp|+ bến xe', 7000, 8.3, 19, ['south']],
    ['truck', 'Bến|xe tải', 6000, 13.6, 20.5, ['canner']],
    ['fishE', 'Thuê|ngư dân', 7000, 20.3, 9.5, ['spotE']],
    ['carry4', 'Người|chở hộp', 12000, 13, 16.4, ['truck', 'fishE']],
    ['cashT', 'Thuê|thu ngân', 10000, 7.2, 21.8, ['truck']],
    ['canSpd', 'Máy đôi|hộp x2', 15000, 8.9, 16.4, ['canner']],
    ['carry5', 'Phụ quầy|đồ nướng', 9000, 9.8, 13.6, ['carry3', 'c2']],
    ['island', 'Ra đảo|mới', 14000, 14.8, 18.4, ['carry4', 'cashT', 'canSpd', 'carry5', 'sign', 'grillSpd', 'fishD', 'cash2']],
  ],
  NAMES: {
    spotB: 'chỗ câu thứ hai', fishA: 'ngư dân đầu tiên', cash1: 'thu ngân, tiền tự vào túi', fishB: 'ngư dân thứ hai', carry1: 'người chở cá ra sạp',
    east: 'khu nướng', grill: 'bếp nướng', c2: 'quầy đồ nướng', cash2: 'thu ngân quầy nướng', carry2: 'phụ bếp',
    grillSpd: 'bếp đôi', west: 'bến mực', spotC: 'chỗ câu mực', fishC: 'ngư dân câu mực', spotD: 'chỗ câu mực thứ hai', fishD: 'ngư dân câu mực', carry3: 'người chở mực',
    sign: 'biển hiệu, khách tới đông hơn', south: 'xưởng đóng hộp', spotE: 'thuyền câu cá ngừ', canner: 'máy đóng hộp', truck: 'bến xe tải', fishE: 'ngư dân câu cá ngừ',
    carry4: 'người chở cá hộp', cashT: 'thu ngân bến xe', canSpd: 'máy đóng hộp đôi', carry5: 'phụ quầy đồ nướng',
  },
  PALMS: [[0.6, 5.5], [0.5, 9], [0.7, 13], [21.4, 6], [21.5, 10.5], [21.3, 14.5], [2, 16.5], [4.5, 18], [1.2, 21], [3.5, 23.5], [18, 17], [20.5, 19.5], [17.5, 23], [20.8, 24.5], [0.8, 25]],
  tips: ['Kéo ngón tay để đi. Ra đầu cầu tàu để câu cá.', 'Giỏ có cá rồi. Mang tới sạp hải sản để bày bán.'],
});

// ---------- đảo 2: Rừng đước (tôm, cua, nước ròng, đơn hàng) ----------
ISL[1] = () => ({
  name: 'Rừng đước',
  intro: 'Đảo rừng đước có tôm, cua và tôm hùm. Cứ một lúc nước lại ròng, cua bò ra bãi bùn: chạy qua là nhặt được. Mở Bảng đơn hàng để nhận đơn giao gấp, thưởng gấp mấy lần.',
  ITEMS: {
    tom: { n: 'Tôm', v: 4, c: '#e9a98f' },
    cua: { n: 'Cua', v: 9, c: '#5b6b4a' },
    tomhum: { n: 'Tôm hùm', v: 26, c: '#3b4f78' },
    tomhap: { n: 'Tôm hấp', v: 11, c: '#f2643c' },
    cuahap: { n: 'Cua hấp', v: 25, c: '#e2522a' },
    tomdong: { n: 'Tôm hùm đông lạnh', v: 100, c: '#7fb7e0' },
  },
  WORLD: { w: 22, h: 26, shore: 4.5 }, start: [11, 7.5],
  ZONES: {
    base: { x: 6, y: 4.5, w: 10, h: 10.5, name: 'Bến tôm' },
    mud: { x: 16, y: 4.5, w: 5, h: 6, name: 'Bãi bùn', mud: true },
    east: { x: 16, y: 10.5, w: 5, h: 9, name: 'Khu hấp', req: 'east' },
    west: { x: 1, y: 4.5, w: 5, h: 10.5, name: 'Bến tôm hùm', req: 'west' },
    south: { x: 6, y: 15, w: 10, h: 8, name: 'Xưởng đông lạnh', req: 'south' },
  },
  SPOTS: {
    A: { x: 8, y: 3.1, item: 'tom', req: null, fish: 'fishA', pile: 'pA' },
    B: { x: 13.5, y: 3.1, item: 'tom', req: 'spotB', fish: 'fishB', pile: 'pB' },
    C: { x: 2.4, y: 3.1, item: 'tomhum', req: 'spotC', fish: 'fishC', pile: 'pC' },
    D: { x: 4.9, y: 3.1, item: 'tomhum', req: 'spotD', fish: 'fishD', pile: 'pD' },
  },
  SLOTS: {
    pA: { x: 9.1, y: 5.5, kind: 'pile', cap: 24, req: 'fishA' },
    pB: { x: 14.6, y: 5.5, kind: 'pile', cap: 24, req: 'fishB' },
    pC: { x: 3.4, y: 5.5, kind: 'pile', cap: 24, req: 'fishC' },
    pD: { x: 5.5, y: 5.5, kind: 'pile', cap: 24, req: 'fishD' },
    pCua: { x: 15.0, y: 9.0, kind: 'pile', cap: 30, req: 'crabber', label: 'Cua bắt được' },
    ord: { x: 9.4, y: 8.4, kind: 'order', cap: 99, req: 'board', label: 'Giao đơn ở đây' },
    grillIn: { x: 17.1, y: 12.6, kind: 'in', cap: 24, req: 'grill', acc: ['tom', 'cua'], label: 'Bỏ tôm, cua' },
    grillOut: { x: 19.9, y: 12.6, kind: 'out', cap: 40, req: 'grill', label: 'Lấy đồ hấp' },
    canIn: { x: 6.9, y: 19, kind: 'in', cap: 24, req: 'canner', acc: ['tomhum'], label: 'Bỏ tôm hùm' },
    canOut: { x: 9.7, y: 19, kind: 'out', cap: 40, req: 'canner', label: 'Lấy hàng lạnh' },
    c1: { x: 11, y: 9.9, kind: 'counter', cap: 40, req: null, acc: ['tomhum', 'cua', 'tom'], label: 'Bày lên sạp' },
    c2: { x: 18.5, y: 15.3, kind: 'counter', cap: 40, req: 'c2', acc: ['cuahap', 'tomhap'], label: 'Bày đồ hấp' },
    tr: { x: 13.6, y: 20.5, kind: 'counter', cap: 60, req: 'truck', acc: ['tomdong'], label: 'Xếp hàng lên xe' },
  },
  COUNTERS: {
    c1: { x: 11, y: 11, cash: { x: 12.9, y: 12.3 }, qx: 11, qy: 12.4, cashier: 'cash1', name: 'Sạp tôm cua', stripe: '#2b7fbf' },
    c2: { x: 18.5, y: 16.4, cash: { x: 20.2, y: 17.5 }, qx: 18.5, qy: 17.8, cashier: 'cash2', req: 'c2', name: 'Quầy đồ hấp', stripe: '#e8642c' },
    tr: { x: 14.5, y: 22.2, cash: { x: 12.3, y: 21.9 }, truck: true, cashier: 'cashT', req: 'truck', name: 'Bến xe lạnh' },
  },
  truckLabel: 'ĐÔNG LẠNH',
  STATIONS: {
    grill: { x: 18.5, y: 12.6, in: 'grillIn', out: 'grillOut', map: { tom: 'tomhap', cua: 'cuahap' }, req: 'grill', type: 'pot', fast: 'grillSpd', t: [1.5, 0.75] },
    canner: { x: 8.3, y: 19, in: 'canIn', out: 'canOut', map: { tomhum: 'tomdong' }, req: 'canner', type: 'machine', sign: 'Cấp đông', fast: 'canSpd', t: [2.0, 1.0] },
  },
  CARRIERS: {
    carry1: { home: [8, 8], jobs: [{ from: ['pA', 'pB', 'pCua'], to: 'c1' }] },
    carry2: { home: [16.8, 11.4], jobs: [{ from: ['pA', 'pB', 'pCua'], to: 'grillIn' }, { from: ['grillOut'], to: 'c2' }] },
    carry3: { home: [3.5, 9], jobs: [{ from: ['pC', 'pD'], to: 'c1' }] },
    carry4: { home: [12, 17], jobs: [{ from: ['pC', 'pD'], to: 'canIn' }, { from: ['canOut'], to: 'tr' }] },
    carry5: { home: [17, 14], jobs: [{ from: ['grillOut'], to: 'c2' }] },
  },
  AUTO: { grill: ['c2'], canner: ['truck'] },
  // nước ròng: cua bò ra các hang trên bãi bùn
  HOLES: [[16.8, 5.3], [18.3, 5.2], [19.8, 5.4], [17.5, 6.5], [19.0, 6.7], [20.4, 6.4], [16.9, 7.8], [18.3, 8.0], [19.7, 7.9], [17.5, 8.9], [19.0, 9.0], [20.4, 8.9]],
  CRABBERS: { crabber: { home: [17.2, 9.6] }, crab2: { home: [19.6, 9.6] } },
  PADS: [
    ['spotB', 'Chỗ câu|thứ hai', 25, 13.5, 6.4, []],
    ['bag', 'Giỏ', 30, 13.9, 8.6, ['spotB']],
    ['spd', 'Dép', 45, 13.9, 10.9, ['spotB']],
    ['fishA', 'Thuê|ngư dân', 50, 7, 6.6, ['spotB']],
    ['board', 'Bảng|đơn hàng', 90, 9.4, 8.4, ['fishA']],
    ['cash1', 'Thuê|thu ngân', 110, 8.4, 12.4, ['fishA']],
    ['fishB', 'Thuê|ngư dân', 120, 12.4, 6.6, ['fishA']],
    ['crabber', 'Thuê người|bắt cua', 220, 15.1, 7.2, ['board']],
    ['carry1', 'Người|chở hàng', 260, 7.2, 9.2, ['fishB']],
    ['trap1', 'Đào thêm|hang cua', 380, 16.9, 9.9, ['crabber']],
    ['east', 'Mở khu|hấp', 450, 15.1, 12.2, ['carry1']],
    ['grill', 'Nồi hấp|+ quầy bán', 700, 18.5, 12.6, ['east']],
    ['c2', 'Quầy|đồ hấp', 400, 18.5, 15.9, ['grill']],
    ['cash2', 'Thuê|thu ngân', 700, 17, 18.7, ['c2']],
    ['carry2', 'Thuê|phụ bếp', 1000, 17.2, 10.9, ['c2']],
    ['tide', 'Đắp đê|ròng lâu hơn', 900, 18.4, 9.9, ['trap1', 'grill']],
    ['grillSpd', 'Nồi đôi|hấp x2', 1300, 17.3, 14.2, ['carry2']],
    ['board2', 'Đơn lớn|thưởng x4', 1600, 20.3, 14.2, ['grillSpd', 'board']],
    ['west', 'Mở bến|tôm hùm', 1700, 6.8, 13.2, ['carry2']],
    ['spotC', 'Chỗ câu|tôm hùm', 900, 2.4, 6.4, ['west']],
    ['fishC', 'Thuê|ngư dân', 1300, 2.6, 8.4, ['spotC']],
    ['spotD', 'Chỗ câu|tôm hùm 2', 1700, 4.6, 8.4, ['spotC']],
    ['fishD', 'Thuê|ngư dân', 2000, 2.6, 10.4, ['spotD']],
    ['carry3', 'Người chở|tôm hùm', 2600, 4.6, 10.4, ['fishC']],
    ['fastNet', 'Lưới mới|câu nhanh', 2400, 2.6, 12.4, ['fishD']],
    ['crab2', 'Người bắt|cua thứ hai', 2800, 19.9, 9.9, ['tide', 'west']],
    ['sign', 'Biển hiệu|đông khách', 2500, 14.6, 13.6, ['west']],
    ['south', 'Mở xưởng|đông lạnh', 6000, 8.2, 14.4, ['carry3']],
    ['canner', 'Máy cấp đông|+ bến xe', 8000, 8.3, 19, ['south']],
    ['truck', 'Bến|xe lạnh', 6000, 13.6, 20.5, ['canner']],
    ['carry4', 'Người chở|hàng lạnh', 13000, 13, 16.4, ['truck', 'fishD']],
    ['cashT', 'Thuê|thu ngân', 11000, 7.2, 21.8, ['truck']],
    ['canSpd', 'Máy đôi|đông x2', 16000, 8.9, 16.4, ['canner']],
    ['carry5', 'Phụ quầy|đồ hấp', 10000, 9.8, 13.6, ['carry3', 'c2']],
    ['island', 'Ra đảo|mới', 30000, 14.8, 18.4, ['carry4', 'cashT', 'canSpd', 'carry5', 'sign', 'grillSpd', 'fishD', 'cash2', 'crab2', 'board2', 'fastNet']],
  ],
  NAMES: {
    spotB: 'chỗ câu thứ hai', fishA: 'ngư dân đầu tiên', cash1: 'thu ngân, tiền tự vào túi', fishB: 'ngư dân thứ hai', carry1: 'người chở hàng ra sạp',
    board: 'bảng đơn hàng: giao đúng đơn trước khi hết giờ để được thưởng', crabber: 'người bắt cua lúc nước ròng', trap1: 'thêm hang cua, cua ra nhiều hơn',
    east: 'khu hấp', grill: 'nồi hấp', c2: 'quầy đồ hấp', cash2: 'thu ngân quầy hấp', carry2: 'phụ bếp', tide: 'đê chắn, nước ròng lâu hơn',
    grillSpd: 'nồi hấp đôi', board2: 'đơn lớn, thưởng gấp 4', west: 'bến tôm hùm', spotC: 'chỗ câu tôm hùm', fishC: 'ngư dân câu tôm hùm', spotD: 'chỗ câu tôm hùm thứ hai',
    fishD: 'ngư dân câu tôm hùm', carry3: 'người chở tôm hùm', fastNet: 'lưới mới, ngư dân câu nhanh hơn', crab2: 'người bắt cua thứ hai', sign: 'biển hiệu, khách tới đông hơn',
    south: 'xưởng đông lạnh', canner: 'máy cấp đông', truck: 'bến xe lạnh', carry4: 'người chở hàng lạnh', cashT: 'thu ngân bến xe', canSpd: 'máy cấp đông đôi', carry5: 'phụ quầy đồ hấp',
  },
  PALMS: [[0.6, 5.5], [0.5, 9], [0.7, 13], [21.6, 11.5], [21.5, 15.5], [21.3, 19], [2, 16.5], [4.5, 18], [1.2, 21], [3.5, 23.5], [18, 21.5], [20.5, 22.5], [17.5, 24], [20.8, 25], [0.8, 25]],
  tips: ['Kéo ngón tay để đi. Ra đầu cầu tàu để câu tôm.', 'Có tôm rồi. Mang tới sạp tôm cua để bày bán.'],
});

// ---------- đảo 3: Làng chài đêm (nhà hàng có bàn ăn, tàu ra khơi) ----------
ISL[2] = () => ({
  name: 'Làng chài đêm',
  night: true,
  intro: 'Đảo này buôn bán về đêm. Mở bếp là có bàn ăn: khách ngồi gọi món, bưng đúng món tới bàn trước khi khách hết kiên nhẫn để được thêm tiền boa. Về sau có tàu ra khơi chở cá hồng về nấu lẩu.',
  ITEMS: {
    camu: { n: 'Cá mú', v: 5, c: '#b4553a' },
    baongu: { n: 'Bào ngư', v: 15, c: '#9fb0a2' },
    cahong: { n: 'Cá hồng', v: 24, c: '#e0485a' },
    camunuong: { n: 'Cá mú nướng', v: 15, c: '#c06a2e' },
    baongunuong: { n: 'Bào ngư nướng', v: 40, c: '#d9a05a' },
    lauca: { n: 'Lẩu cá hồng', v: 85, c: '#c2412d' },
  },
  WORLD: { w: 22, h: 26, shore: 4.5 }, start: [11, 7.6],
  ZONES: {
    base: { x: 6, y: 4.5, w: 10, h: 10.5, name: 'Bến cá mú' },
    east: { x: 16, y: 4.5, w: 5, h: 15, name: 'Sân nhà hàng', req: 'east' },
    west: { x: 1, y: 4.5, w: 5, h: 10.5, name: 'Bãi lặn', req: 'west' },
    south: { x: 6, y: 15, w: 10, h: 8, name: 'Chợ đêm', req: 'south' },
  },
  SPOTS: {
    A: { x: 8, y: 3.1, item: 'camu', req: null, fish: 'fishA', pile: 'pA' },
    B: { x: 13.5, y: 3.1, item: 'camu', req: 'spotB', fish: 'fishB', pile: 'pB' },
    C: { x: 2.4, y: 3.1, item: 'baongu', req: 'spotC', fish: 'fishC', pile: 'pC', dive: true },
    D: { x: 4.9, y: 3.1, item: 'baongu', req: 'spotD', fish: 'fishD', pile: 'pD', dive: true },
  },
  SLOTS: {
    pA: { x: 9.1, y: 5.5, kind: 'pile', cap: 24, req: 'fishA' },
    pB: { x: 14.6, y: 5.5, kind: 'pile', cap: 24, req: 'fishB' },
    pC: { x: 3.4, y: 5.5, kind: 'pile', cap: 24, req: 'fishC' },
    pD: { x: 5.5, y: 5.5, kind: 'pile', cap: 24, req: 'fishD' },
    pE: { x: 20.0, y: 5.6, kind: 'pile', cap: 40, req: 'boat', label: 'Cá tàu chở về' },
    grillIn: { x: 12.0, y: 8.6, kind: 'in', cap: 24, req: 'grill', acc: ['camu', 'baongu'], label: 'Bỏ cá mú, bào ngư' },
    grillOut: { x: 14.8, y: 8.6, kind: 'out', cap: 40, req: 'grill', label: 'Lấy món nướng' },
    potIn: { x: 17.2, y: 15.4, kind: 'in', cap: 24, req: 'pot', acc: ['cahong'], label: 'Bỏ cá hồng' },
    potOut: { x: 20.0, y: 15.4, kind: 'out', cap: 30, req: 'pot', label: 'Lấy lẩu' },
    c1: { x: 11, y: 11.5, kind: 'counter', cap: 40, req: null, acc: ['baongunuong', 'camunuong', 'cahong', 'baongu', 'camu'], label: 'Bày lên sạp' },
    c2: { x: 11, y: 18.0, kind: 'counter', cap: 40, req: 'c2', acc: ['lauca', 'baongunuong', 'camunuong'], label: 'Bày món mang về' },
    t1: { x: 8.4, y: 8.4, kind: 'table', cap: 4, req: 't1' },
    t2: { x: 8.4, y: 11.2, kind: 'table', cap: 4, req: 't2' },
    t3: { x: 17.4, y: 8.4, kind: 'table', cap: 4, req: 't3' },
    t4: { x: 19.8, y: 8.4, kind: 'table', cap: 4, req: 't4' },
    t5: { x: 17.4, y: 11.4, kind: 'table', cap: 4, req: 't5' },
    t6: { x: 19.8, y: 11.4, kind: 'table', cap: 4, req: 't6' },
  },
  COUNTERS: {
    c1: { x: 11, y: 12.6, cash: { x: 12.9, y: 13.9 }, qx: 11, qy: 14.0, cashier: 'cash1', name: 'Sạp hải sản', stripe: '#c9302c' },
    c2: { x: 11, y: 19.1, cash: { x: 12.9, y: 20.4 }, qx: 11, qy: 20.5, cashier: 'cash2', req: 'c2', name: 'Quầy mang về', stripe: '#d4a017' },
    t1: { x: 8.4, y: 8.4, table: true, cash: { x: 9.3, y: 9.2 }, cashier: 'cashR', req: 't1', name: 'Bàn 1' },
    t2: { x: 8.4, y: 11.2, table: true, cash: { x: 9.3, y: 12.0 }, cashier: 'cashR', req: 't2', name: 'Bàn 2' },
    t3: { x: 17.4, y: 8.4, table: true, cash: { x: 18.3, y: 9.2 }, cashier: 'cashR', req: 't3', name: 'Bàn 3' },
    t4: { x: 19.8, y: 8.4, table: true, cash: { x: 20.7, y: 9.2 }, cashier: 'cashR', req: 't4', name: 'Bàn 4' },
    t5: { x: 17.4, y: 11.4, table: true, cash: { x: 18.3, y: 12.2 }, cashier: 'cashR', req: 't5', name: 'Bàn 5' },
    t6: { x: 19.8, y: 11.4, table: true, cash: { x: 20.7, y: 12.2 }, cashier: 'cashR', req: 't6', name: 'Bàn 6' },
  },
  STATIONS: {
    grill: { x: 13.4, y: 8.6, in: 'grillIn', out: 'grillOut', map: { camu: 'camunuong', baongu: 'baongunuong' }, req: 'grill', type: 'grill', fast: 'grillSpd', t: [1.6, 0.8] },
    pot: { x: 18.6, y: 15.4, in: 'potIn', out: 'potOut', map: { cahong: 'lauca' }, req: 'pot', type: 'pot', fast: 'potSpd', t: [2.4, 1.2] },
  },
  CARRIERS: {
    carry1: { home: [15, 10.5], jobs: [{ from: ['pA', 'pB'], to: 'grillIn' }] },
    carry2: { home: [13.4, 10.2], jobs: [{ from: ['grillOut'], to: 'c1' }] },
    carry3: { home: [3.5, 9], jobs: [{ from: ['pC', 'pD'], to: 'grillIn' }] },
    carry4: { home: [19, 13.4], jobs: [{ from: ['pE'], to: 'potIn' }] },
    carry5: { home: [13, 16.6], jobs: [{ from: ['grillOut', 'potOut'], to: 'c2' }] },
    waiter1: { home: [10.2, 9.8], waiter: true, jobs: [{ from: ['grillOut', 'potOut'], to: '@tables' }] },
    waiter2: { home: [18.6, 9.9], waiter: true, jobs: [{ from: ['grillOut', 'potOut'], to: '@tables' }] },
    waiter3: { home: [18.6, 13.4], waiter: true, jobs: [{ from: ['potOut', 'grillOut'], to: '@tables' }] },
  },
  AUTO: { grill: ['t1', 't2'], stall: ['c2'] },
  BOATS: { boat: { x: 18.6, pile: 'pE', item: 'cahong', n: 10, big: 'boatNet', fast: 'boat2' } },
  PADS: [
    ['spotB', 'Chỗ câu|thứ hai', 25, 13.5, 6.4, []],
    ['grill', 'Bếp nướng|+ 2 bàn ăn', 70, 13.4, 8.6, ['spotB']],
    ['bag', 'Giỏ', 30, 10.6, 7.0, ['spotB']],
    ['spd', 'Dép', 45, 10.6, 9.7, ['spotB']],
    ['t1', 'Bàn|ăn', 1, 8.4, 8.4, ['grill']],
    ['t2', 'Bàn|ăn', 1, 8.4, 11.2, ['grill']],
    ['fishA', 'Thuê|ngư dân', 60, 6.9, 6.4, ['grill']],
    ['waiter1', 'Thuê|bồi bàn', 160, 6.9, 9.8, ['fishA']],
    ['fishB', 'Thuê|ngư dân', 140, 12.2, 6.4, ['fishA']],
    ['cash1', 'Thuê|thu ngân', 120, 8.6, 14.1, ['fishA']],
    ['cashR', 'Thu ngân|nhà hàng', 260, 6.9, 13.6, ['waiter1']],
    ['carry1', 'Người|chở cá', 280, 15.1, 11.2, ['fishB']],
    ['grillSpd', 'Bếp đôi|nướng x2', 700, 15.1, 6.9, ['carry1']],
    ['carry2', 'Phụ bếp|bưng ra sạp', 900, 13.4, 10.6, ['grillSpd']],
    ['west', 'Mở bãi|lặn', 1300, 6.9, 12.0, ['carry1']],
    ['spotC', 'Chỗ lặn|bào ngư', 800, 2.4, 6.4, ['west']],
    ['fishC', 'Thuê|thợ lặn', 1200, 2.6, 8.4, ['spotC']],
    ['spotD', 'Chỗ lặn|thứ hai', 1600, 4.6, 8.4, ['spotC']],
    ['fishD', 'Thuê|thợ lặn', 1900, 2.6, 10.4, ['spotD']],
    ['carry3', 'Người chở|bào ngư', 2400, 4.6, 10.4, ['fishC']],
    ['east', 'Mở sân|nhà hàng', 2800, 15.1, 13.6, ['carry3']],
    ['t3', 'Kê thêm|bàn ăn', 1800, 17.4, 8.4, ['east']],
    ['t4', 'Kê thêm|bàn ăn', 2600, 19.8, 8.4, ['t3']],
    ['waiter2', 'Bồi bàn|thứ hai', 3400, 18.6, 13.4, ['t3']],
    ['decor', 'Đèn lồng|khách boa nhiều', 4000, 2.6, 12.4, ['t4']],
    ['t5', 'Kê thêm|bàn ăn', 4600, 17.4, 11.4, ['t4']],
    ['t6', 'Kê thêm|bàn ăn', 6000, 19.8, 11.4, ['t5']],
    ['boat', 'Tàu|ra khơi', 7000, 18.6, 5.8, ['east', 'fishD']],
    ['pot', 'Nồi lẩu|cá hồng', 8000, 18.6, 15.4, ['boat']],
    ['carry4', 'Người chở|cá hồng', 9000, 17.2, 17.8, ['pot']],
    ['boatNet', 'Lưới kéo|gấp đôi cá', 11000, 20.1, 17.8, ['pot']],
    ['potSpd', 'Nồi đôi|lẩu x2', 13000, 4.6, 12.4, ['pot']],
    ['waiter3', 'Bồi bàn|thứ ba', 14000, 18.6, 18.8, ['t6', 'pot']],
    ['south', 'Mở|chợ đêm', 16000, 13.8, 14.4, ['carry4']],
    ['stall', 'Quầy|mang về', 12000, 11, 18.4, ['south']],
    ['c2', 'Quầy', 1, 11, 18.4, ['stall']],
    ['cash2', 'Thuê|thu ngân', 14000, 8.2, 20.8, ['c2']],
    ['carry5', 'Phụ quầy|mang về', 18000, 8.2, 16.6, ['c2']],
    ['sign', 'Biển hiệu|đông khách', 16000, 13.6, 16.6, ['south']],
    ['boat2', 'Tàu lớn|chạy nhanh', 24000, 14.4, 21.4, ['boatNet', 'south']],
    ['island', 'Ra đảo|mới', 60000, 14.8, 18.6, ['carry5', 'cash2', 'sign', 'boat2', 'waiter3', 'potSpd', 'decor', 'cashR', 'carry2', 'cash1']],
  ],
  NAMES: {
    spotB: 'chỗ câu thứ hai', grill: 'bếp nướng và 2 bàn ăn', fishA: 'ngư dân đầu tiên', waiter1: 'bồi bàn, tự bưng món ra bàn', fishB: 'ngư dân thứ hai',
    cash1: 'thu ngân sạp, tiền tự vào túi', cashR: 'thu ngân nhà hàng, khách ăn xong tiền tự vào túi', carry1: 'người chở cá vào bếp', grillSpd: 'bếp đôi', carry2: 'phụ bếp bưng món nướng ra sạp',
    west: 'bãi lặn bào ngư', spotC: 'chỗ lặn bào ngư', fishC: 'thợ lặn', spotD: 'chỗ lặn thứ hai', fishD: 'thợ lặn thứ hai', carry3: 'người chở bào ngư vào bếp',
    east: 'sân nhà hàng', t3: 'bàn ăn thứ 3', t4: 'bàn ăn thứ 4', t5: 'bàn ăn thứ 5', t6: 'bàn ăn thứ 6', waiter2: 'bồi bàn thứ hai', decor: 'đèn lồng, khách kiên nhẫn và boa nhiều hơn',
    boat: 'tàu ra khơi, chở cá hồng về', pot: 'nồi lẩu cá hồng', carry4: 'người chở cá hồng', boatNet: 'lưới kéo, tàu chở gấp đôi cá', potSpd: 'nồi lẩu đôi', waiter3: 'bồi bàn thứ ba',
    south: 'chợ đêm', stall: 'quầy mang về', cash2: 'thu ngân quầy mang về', carry5: 'phụ quầy mang về', sign: 'biển hiệu, khách tới đông hơn', boat2: 'tàu lớn, đi về nhanh gấp đôi',
  },
  PALMS: [[0.6, 5.5], [0.5, 9], [0.7, 13], [21.6, 6.2], [21.6, 13.5], [21.5, 19.5], [2, 16.5], [4.5, 18], [1.2, 21], [3.5, 23.5], [18, 21.5], [20.5, 23], [17.5, 24.5], [20.8, 25], [0.8, 25]],
  tips: ['Kéo ngón tay để đi. Ra đầu cầu tàu để câu cá mú.', 'Có cá rồi. Mang tới sạp để bán, hoặc mở bếp để khách ngồi ăn.'],
});
const themeOf = L => L <= 0 ? 0 : 1 + (L - 1) % 2;

const CAPS = [5, 8, 11, 14, 17, 20, 24, 28, 32, 36, 40, 45, 50];
const capAt = lv => lv < CAPS.length ? CAPS[lv] : CAPS[CAPS.length - 1] + 5 * (lv - CAPS.length + 1);
let ITEMS, WORLD, ZONES, SPOTS, SLOTS, COUNTERS, STATIONS, CARRIERS, PADS, PAD, NAMES, PALMS, AUTO, HIDDEN, ISLE, TH = -1;
function applyIsland(L) {
  const th = themeOf(L); if (th === TH) return false; TH = th;
  const D = ISL[th](); ISLE = D;
  ({ ITEMS, WORLD, ZONES, SPOTS, SLOTS, COUNTERS, STATIONS, CARRIERS, NAMES, PALMS } = D);
  AUTO = D.AUTO || {}; HIDDEN = new Set(Object.values(AUTO).flat());
  PADS = D.PADS.map(([id, label, price, x, y, req]) => ({ id, label, price: D.scaled && !LEVELED[id] && id !== 'island' ? Math.round(price * (price >= 4000 ? 0.4 : 0.65)) : price, x, y, req }));
  PAD = Object.fromEntries(PADS.map(p => [p.id, p]));
  return true;
}
function peekL() { try { const d = JSON.parse(localStorage.getItem(SAVE) || 'null'); return d && d.v === 2 ? (d.L || 0) : 0; } catch (e) { return 0; } }
applyIsland(peekL());

// ================= trạng thái =================
const lvMulP = () => Math.pow(3, S.L), lvMulV = () => Math.pow(3.6, S.L);
const price = p => Math.round(p.price * (LEVELED[p.id] ? Math.pow(LEVELED[p.id].g, S.lv[p.id] || 0) : 1) * lvMulP());
function labelOf(p) { if (p.id === 'bag') { const n = (S.lv.bag || 0) + 1; return `Giỏ cấp ${n + 1}|${capAt(n)} món`; } if (p.id === 'spd') return `Dép cấp ${(S.lv.spd || 0) + 2}|nhanh hơn`; return p.label; }
const val = t => Math.round(ITEMS[t].v * lvMulV());
let S;
function fresh(L = 0, earned = 0) {
  applyIsland(L);
  return { v: 2, L, money: 0, earned, done: {}, lv: { bag: 0, spd: 0 }, paid: {}, px: ISLE.start[0], py: ISLE.start[1], slots: Object.fromEntries(Object.keys(SLOTS).map(k => [k, []])), cash: Object.fromEntries(Object.keys(COUNTERS).map(k => [k, 0])), stack: [], auto: 0, saved: Date.now(), tut: 0 };
}
const has = id => !id || !!S.done[id];
const cap = () => capAt(S.lv.bag || 0);
const speed = () => 3.6 * (1 + 1.0 * (1 - Math.pow(0.92, S.lv.spd || 0)));
const catchT = () => 0.75;
const fishT = () => catchT() * 1.6 * (S.done.fastNet ? 0.7 : 1);
const procT = id => STATIONS[id].t[S.done[STATIONS[id].fast] ? 1 : 0];
const carrierCap = () => 8 + Math.floor((S.lv.bag || 0) / 3) * 2;
const spawnT = () => 1.6 / (S.done.sign ? 1.7 : 1) / (1 + 0.15 * S.L);

// ================= thực thể chạy (không lưu) =================
let customers = {}, spawnTimer = {}, truck = null, truckTimer = 4;
let carriers = {}, fishers = {}, stations = {}, fx = [], pops = [];
// cơ chế riêng từng đảo: nước ròng bắt cua, đơn hàng, bàn ăn, tàu ra khơi
let tide = { t: 0, n: 0, spawn: 0 }, crabs = [], crabbers = {}, order = null, orderCool = 6, diners = {}, dinerCool = {}, boats = {};
const shopIds = () => Object.keys(COUNTERS).filter(k => COUNTERS[k].qx != null);
const tableIds = () => Object.keys(SLOTS).filter(k => SLOTS[k].kind === 'table');
function resetRuntime() {
  customers = {}; spawnTimer = {}; for (const k of shopIds()) { customers[k] = []; spawnTimer[k] = 0; }
  truck = null; truckTimer = 4; tide = { t: 0, n: 0, spawn: 0 }; crabs = []; order = null; orderCool = 6; diners = {}; dinerCool = {}; boats = {}; fx = []; pops = [];
}
resetRuntime();
let player = { x: 11, y: 7.5, walk: 0, fishP: 0, dropT: 0, padT: 0, cashT: 0, moving: false };
function rebuild() {
  const old = carriers; carriers = {}; fishers = {};
  for (const id in CARRIERS) if (S.done[id]) { const C = CARRIERS[id]; carriers[id] = old[id] || { x: C.home[0], y: C.home[1], stack: [], j: 0, st: 'go', wait: 0, walk: 0, t: 0 }; }
  for (const k in SPOTS) if (S.done[SPOTS[k].fish]) fishers[k] = { t: Math.random() };
  for (const k in STATIONS) stations[k] = stations[k] || { t: 0, cur: null };
  const CR = ISLE.CRABBERS || {}; for (const id in CR) if (S.done[id] && !crabbers[id]) crabbers[id] = { x: CR[id].home[0], y: CR[id].home[1], stack: [], walk: 0, t: 0 };
  for (const id in crabbers) if (!S.done[id]) delete crabbers[id];
}

// ================= tiện ích =================
const dist = (a, b, x, y) => Math.hypot(a - x, b - y);
function inRaw(x, y) {
  if (x < 0.3 || x > WORLD.w - 0.3 || y > WORLD.h - 0.3) return false;
  for (const k in ZONES) { const z = ZONES[k]; if (has(z.req) && x > z.x && x < z.x + z.w && y > z.y - 0.1 && y < z.y + z.h) return true; }
  for (const k in SPOTS) { const p = SPOTS[k]; if (has(p.req) && Math.abs(x - p.x) < 0.55 && y > 2.5 && y < 4.8) return true; }
  return false;
}
function walkable(x, y) { return inRaw(x, y) && inRaw(x - 0.25, y) && inRaw(x + 0.25, y) && inRaw(x, y + 0.25); }
function fmt(k) { // đơn vị: nghìn đồng
  const x = Math.floor(k);
  if (x < 1000) return x + 'K';
  if (x < 1e6) return trim(x / 1e3) + ' tr';
  if (x < 1e9) return trim(x / 1e6) + ' tỷ';
  return trim(x / 1e9) + ' nghìn tỷ';
}
const trim = y => (y >= 100 ? y.toFixed(0) : y.toFixed(y >= 10 ? 1 : 2).replace(/\.?0+$/, '')).replace('.', ',');
function toast(t, ms = 2600) { const el = document.createElement('div'); el.className = 'toast'; el.textContent = t; $('toasts').appendChild(el); setTimeout(() => el.remove(), ms); while ($('toasts').children.length > 3) $('toasts').firstChild.remove(); }
function earn(k, x, y, auto) {
  S.money += k; S.earned += k; if (auto) S.auto += k;
  pops.push({ x, y, t: 0, text: '+' + fmt(k) });
}

// ================= cập nhật =================
const keys = {};
let joy = null;
let botDir = null;
function inputDir() {
  if (botDir) return botDir;
  let dx = 0, dy = 0;
  if (keys.ArrowLeft || keys.a) dx--; if (keys.ArrowRight || keys.d) dx++; if (keys.ArrowUp || keys.w) dy--; if (keys.ArrowDown || keys.s) dy++;
  if (joy && joy.active) { const jx = joy.cx - joy.ox, jy = joy.cy - joy.oy, m = Math.hypot(jx, jy); if (m > 6) { dx = jx / Math.max(m, 40); dy = jy / Math.max(m, 40); } }
  const m = Math.hypot(dx, dy); if (m > 1) { dx /= m; dy /= m; }
  return [dx, dy];
}
function moveEnt(e, tx, ty, sp, dt) {
  const dx = tx - e.x, dy = ty - e.y, d = Math.hypot(dx, dy);
  if (d < 0.05) return true;
  const s = Math.min(d, sp * dt); e.x += dx / d * s; e.y += dy / d * s; e.walk += s * 3; return d - s < 0.05;
}
function flyItem(t, x1, y1, x2, y2, h1 = 0, h2 = 0) { fx.push({ t, x1, y1, x2, y2, h1, h2, k: 0 }); }

function update(dt) {
  // người chơi
  const [dx, dy] = inputDir(); const sp = speed();
  player.moving = !!(dx || dy);
  if (player.moving) {
    const nx = player.x + dx * sp * dt, ny = player.y + dy * sp * dt;
    if (walkable(nx, player.y)) player.x = nx;
    if (walkable(player.x, ny)) player.y = ny;
    player.walk += sp * dt * 3; player.face = dx < 0 ? -1 : dx > 0 ? 1 : player.face;
  }
  S.px = player.x; S.py = player.y;

  // câu cá
  let fishing = null;
  for (const k in SPOTS) { const p = SPOTS[k]; if (has(p.req) && dist(player.x, player.y, p.x, p.y + 0.3) < 0.75) fishing = k; }
  player.fishing = fishing;
  if (fishing && S.stack.length < cap()) {
    player.fishP += dt / catchT();
    if (player.fishP >= 1) { player.fishP = 0; const it = SPOTS[fishing].item; S.stack.push(it); flyItem(it, SPOTS[fishing].x, SPOTS[fishing].y - 1.3, player.x, player.y, 0, S.stack.length * 0.16 + 0.6); if (!S.tut) S.tut = 1; }
  } else player.fishP = Math.max(0, player.fishP - dt);

  // lấy, bỏ hàng
  player.dropT -= dt;
  if (player.dropT <= 0) {
    for (const id in SLOTS) {
      const sl = SLOTS[id]; if (!has(sl.req)) continue;
      if (dist(player.x, player.y, sl.x, sl.y) > 0.75) continue;
      const arr = S.slots[id];
      if ((sl.kind === 'pile' || sl.kind === 'out') && arr.length && S.stack.length < cap()) {
        const it = arr.pop(); S.stack.push(it); flyItem(it, sl.x, sl.y, player.x, player.y, arr.length * 0.08, S.stack.length * 0.16 + 0.6); player.dropT = 0.07; break;
      }
      if (sl.kind !== 'pile' && sl.kind !== 'out' && roomOf(id) > 0) {
        const acc = accOf(id);
        let i = -1; for (let j = S.stack.length - 1; j >= 0; j--) if (acc.includes(S.stack[j])) { i = j; break; }
        if (i >= 0) { const it = S.stack.splice(i, 1)[0]; if (sl.kind === 'order') order.got++; else arr.push(it); flyItem(it, player.x, player.y, sl.x, sl.y, S.stack.length * 0.16 + 0.6, arr.length * 0.06); player.dropT = sl.kind === 'table' ? 0.15 : 0.07; if (S.tut === 1) S.tut = 2; break; }
      }
    }
  }
  // nhặt tiền
  for (const id in COUNTERS) {
    const C = COUNTERS[id]; if (!has(C.req) || S.cash[id] <= 0) continue;
    if (dist(player.x, player.y, C.cash.x, C.cash.y) < 0.9) { const k = S.cash[id]; S.cash[id] = 0; earn(k, C.cash.x, C.cash.y); for (let i = 0; i < Math.min(8, 1 + k / 20); i++) fx.push({ cash: 1, x1: C.cash.x, y1: C.cash.y, x2: player.x, y2: player.y, h1: 0.2, h2: 1, k: -i * 0.04 }); if (S.tut === 2) S.tut = 3; }
  }
  // ô nâng cấp
  let onPad = null;
  for (const p of PADS) if (padVisible(p) && !padLocked(p) && dist(player.x, player.y, p.x, p.y) < 0.8) onPad = p;
  if (onPad) {
    player.padT += dt;
    if (player.padT > 0.25 && S.money > 0) {
      const pr = price(onPad); const rate = Math.max(pr / 1.3, 25);
      const a = Math.min(S.money, pr - (S.paid[onPad.id] || 0), rate * dt);
      S.money -= a; S.paid[onPad.id] = (S.paid[onPad.id] || 0) + a;
      if (Math.random() < 0.5) fx.push({ cash: 1, x1: player.x, y1: player.y, x2: onPad.x, y2: onPad.y, h1: 1, h2: 0, k: 0 });
      if (S.paid[onPad.id] >= pr - 1e-6) unlock(onPad);
    }
  } else player.padT = 0;

  // ngư dân
  for (const k in fishers) {
    const f = fishers[k], sp = SPOTS[k], arr = S.slots[sp.pile];
    if (arr.length >= SLOTS[sp.pile].cap) continue;
    f.t += dt / fishT();
    if (f.t >= 1) { f.t = 0; arr.push(sp.item); flyItem(sp.item, sp.x, sp.y - 1.3, SLOTS[sp.pile].x, SLOTS[sp.pile].y, 0, arr.length * 0.08); }
  }
  // máy chế biến
  for (const k in STATIONS) {
    const st = STATIONS[k]; if (!has(st.req)) continue;
    const r = stations[k], inA = S.slots[st.in], outA = S.slots[st.out];
    if (!r.cur && inA.length && outA.length < SLOTS[st.out].cap) { r.cur = inA.shift(); r.t = 0; }
    if (r.cur) { r.t += dt / procT(k); if (r.t >= 1) { const o = st.map[r.cur]; outA.push(o); flyItem(o, st.x, st.y, SLOTS[st.out].x, SLOTS[st.out].y, 0.5, outA.length * 0.06); r.cur = null; } }
  }
  // người chở
  for (const id in carriers) updCarrier(id, carriers[id], dt);
  // khách
  for (const id of shopIds()) updCustomers(id, dt);
  updTruck(dt); updTide(dt); updCrabbers(dt); updOrder(dt); updDiners(dt); updBoats(dt);
  // hiệu ứng
  for (const f of fx) f.k += dt * 3.5;
  fx = fx.filter(f => f.k < 1);
  for (const p of pops) p.t += dt;
  pops = pops.filter(p => p.t < 1);
}
const PER = { bag: 2, spd: 3 }; // giỏ: 2 lần mở ô khác mới được nâng 1 lần, dép: 3 lần
const stages = () => PADS.reduce((n, p) => n + (!LEVELED[p.id] && !HIDDEN.has(p.id) && S.done[p.id] ? 1 : 0), 0);
const needMore = p => LEVELED[p.id] ? Math.max(0, PER[p.id] * (S.lv[p.id] || 0) + 1 - stages()) : 0;
const padLocked = p => needMore(p) > 0;
function padVisible(p) { if (HIDDEN.has(p.id)) return false; if (LEVELED[p.id]) return (S.lv[p.id] || 0) < LEVELED[p.id].max && p.req.every(r => S.done[r]) && !padLocked(p); return !S.done[p.id] && p.req.every(r => S.done[r]); }
function unlock(p) {
  if (LEVELED[p.id]) {
    S.lv[p.id] = (S.lv[p.id] || 0) + 1; delete S.paid[p.id]; player.padT = -0.5;
    for (let i = 0; i < 14; i++) pops.push({ x: p.x + (Math.random() - 0.5), y: p.y + (Math.random() - 0.5), t: -Math.random() * 0.3, spark: 1 });
    toast(p.id === 'bag' ? `Giỏ cấp ${S.lv.bag + 1}: mang được ${cap()} món` : `Dép cấp ${S.lv.spd + 1}: chạy nhanh hơn`);
    save(); return;
  }
  S.done[p.id] = true; delete S.paid[p.id];
  for (const a of AUTO[p.id] || []) S.done[a] = true; // mở kèm, để món làm ra luôn có chỗ bán
  for (const k of ['bag', 'spd']) { const q = PADS.find(x => x.id === k); if (needMore(q) === 0 && PER[k] * (S.lv[k] || 0) + 1 === stages()) toast(k === 'bag' ? 'Có thể nâng giỏ rồi!' : 'Có thể nâng dép rồi!'); }
  if (p.id === 'island') {
    const L = S.L + 1, earned = S.earned;
    const changed = TH !== themeOf(L);
    S = fresh(L, earned); player.x = S.px; player.y = S.py;
    carriers = {}; stations = {}; crabbers = {}; resetRuntime(); rebuild(); save();
    if (changed) reView();
    showModal(`Chào mừng tới đảo ${L + 1}: ${ISLE.name}!`, (ISLE.intro || 'Mọi thứ bắt đầu lại, nhưng hải sản ở đây bán được giá hơn nhiều.') + ` Đảo này có ${PADS.filter(q => !HIDDEN.has(q.id) && !LEVELED[q.id]).length} ô nâng cấp.`);
    return;
  }
  rebuild();
  for (let i = 0; i < 14; i++) pops.push({ x: p.x + (Math.random() - 0.5), y: p.y + (Math.random() - 0.5), t: -Math.random() * 0.3, spark: 1 });
  toast('Đã mở: ' + (NAMES[p.id] || p.id));
  save();
}
function updCarrier(id, c, dt) {
  const C = CARRIERS[id], job = C.jobs[c.j % C.jobs.length], sp = 2.8;
  if (C.waiter) return updWaiter(id, c, dt);
  if (c.st === 'go') {
    // chọn đống có nhiều hàng nhất
    let best = null, bn = -1; for (const s of job.from) { if (!has(SLOTS[s].req)) continue; const n = S.slots[s].length; if (n > bn) { bn = n; best = s; } }
    if (!best) { c.j++; return; }
    c.src = best;
    if (moveEnt(c, SLOTS[best].x, SLOTS[best].y + 0.2, sp, dt)) { c.st = 'load'; c.wait = 0; }
  } else if (c.st === 'load') {
    c.t -= dt; c.wait += dt;
    const arr = S.slots[c.src];
    if (c.t <= 0 && arr.length && c.stack.length < carrierCap()) { const it = arr.pop(); c.stack.push(it); c.t = 0.12; c.wait = 0; }
    if (c.stack.length >= carrierCap() || (c.stack.length && c.wait > 1.2)) { c.st = 'to'; }
    else if (!c.stack.length && c.wait > 1.5) { c.j++; c.st = 'go'; }
  } else if (c.st === 'to') {
    const T = SLOTS[job.to];
    if (!has(T.req)) { c.st = 'go'; c.j++; return; }
    if (moveEnt(c, T.x, T.y - 0.25, sp, dt)) { c.st = 'unload'; c.wait = 0; }
  } else if (c.st === 'unload') {
    c.t -= dt; c.wait += dt;
    const T = SLOTS[job.to], arr = S.slots[job.to];
    if (c.t <= 0 && c.stack.length && arr.length < T.cap) { const i = c.stack.findLastIndex(x => T.acc.includes(x)); if (i >= 0) { const it = c.stack.splice(i, 1)[0]; arr.push(it); c.t = 0.12; c.wait = 0; } }
    if (!c.stack.length || c.wait > 3) { if (c.stack.length && c.wait > 3) c.stack.length = 0; c.st = 'go'; c.j++; }
  }
}
const SHIRTS = ['#e85d75', '#f2a541', '#5b8def', '#8e6bd6', '#3fb68b', '#e07a3f', '#d64f9b', '#4aa3b8'];
// ================= cơ chế riêng từng đảo =================
function accOf(id) {
  const sl = SLOTS[id];
  if (sl.kind === 'table') { const d = diners[id]; return d && d.st === 'wait' && S.slots[id].length < d.n ? [d.want] : []; }
  if (sl.kind === 'order') return order && order.got < order.n ? [order.t] : [];
  return sl.acc || [];
}
function roomOf(id) {
  const sl = SLOTS[id];
  if (sl.kind === 'table') { const d = diners[id]; return d && d.st === 'wait' ? d.n - S.slots[id].length : 0; }
  if (sl.kind === 'order') return order ? order.n - order.got : 0;
  return sl.cap - S.slots[id].length;
}
// --- nước ròng, cua bò ra bãi bùn ---
const TIDE_P = 30;
const lowLen = () => S.done.tide ? 17 : 11;
const isLow = () => !!ISLE.HOLES && (tide.t % TIDE_P) < lowLen();
const holesN = () => S.done.trap1 ? ISLE.HOLES.length : 8;
function updTide(dt) {
  if (!ISLE.HOLES) return;
  const was = isLow(); tide.t += dt; const low = isLow();
  if (low && !was) { tide.n++; if (tide.n <= 3 || S.tut < 4) toast('Nước ròng! Cua bò ra bãi bùn, chạy qua là nhặt được.'); }
  if (!low) { if (crabs.length) crabs = []; return; }
  tide.spawn -= dt;
  if (tide.spawn <= 0) {
    tide.spawn = S.done.trap1 ? 0.45 : 0.75;
    const free = []; for (let i = 0; i < holesN(); i++) if (!crabs.some(c => c.h === i)) free.push(i);
    if (free.length) { const h = free[Math.floor(Math.random() * free.length)]; crabs.push({ h, x: ISLE.HOLES[h][0], y: ISLE.HOLES[h][1], t: 0 }); }
  }
  for (const c of crabs) c.t += dt;
  for (let i = crabs.length - 1; i >= 0; i--) {
    const c = crabs[i];
    if (c.t > 0.35 && S.stack.length < cap() && dist(player.x, player.y, c.x, c.y) < 0.65) { crabs.splice(i, 1); S.stack.push('cua'); flyItem('cua', c.x, c.y, player.x, player.y, 0, S.stack.length * 0.16 + 0.6); if (!S.tut) S.tut = 1; }
  }
}
function updCrabbers(dt) {
  const P = SLOTS.pCua; if (!P) return;
  for (const id in crabbers) {
    const c = crabbers[id], home = ISLE.CRABBERS[id].home, pile = S.slots.pCua;
    if (c.stack.length >= 6 || (c.stack.length && !isLow())) {
      if (moveEnt(c, P.x, P.y + 0.25, 2.6, dt)) { c.t -= dt; if (c.t <= 0 && pile.length < P.cap) { const it = c.stack.pop(); pile.push(it); flyItem(it, c.x, c.y, P.x, P.y, 1, pile.length * 0.06); c.t = 0.12; } }
    } else if (isLow()) {
      let best = null, bd = 1e9; for (const k of crabs) { if (k.t < 0.35 || (k.claim && k.claim !== id)) continue; const d = dist(c.x, c.y, k.x, k.y); if (d < bd) { bd = d; best = k; } }
      if (best) { best.claim = id; if (moveEnt(c, best.x, best.y, 2.6, dt)) { crabs.splice(crabs.indexOf(best), 1); c.stack.push('cua'); } }
    } else moveEnt(c, home[0], home[1], 2, dt);
  }
}
// --- bảng đơn hàng ---
function orderPool() { const o = ['tom', 'cua']; if (S.done.spotC) o.push('tomhum'); if (S.done.grill) o.push('tomhap', 'cuahap'); if (S.done.canner) o.push('tomdong'); return o; }
function updOrder(dt) {
  if (!SLOTS.ord || !S.done.board) return;
  if (!order) {
    orderCool -= dt; if (orderCool > 0) return;
    const pool = orderPool(), t = pool[Math.floor(Math.random() * pool.length)], big = !!S.done.board2;
    const base = t === 'tomdong' ? 3 : ITEMS[t].v >= 20 ? 4 : 6;
    const n = Math.round((base + Math.random() * 4) * (big ? 1.6 : 1));
    order = { t, n, got: 0, left: 60 + n * 3, time: 60 + n * 3, mult: big ? 4 : 2.5 };
    toast(`Đơn mới: ${n} ${ITEMS[t].n.toLowerCase()}, thưởng x${order.mult}`); return;
  }
  order.left -= dt;
  const sl = SLOTS.ord;
  if (order.got >= order.n) {
    const k = Math.round(val(order.t) * order.n * order.mult); earn(k, sl.x, sl.y);
    for (let i = 0; i < 18; i++) pops.push({ x: sl.x + (Math.random() - 0.5) * 1.4, y: sl.y + (Math.random() - 0.5), t: -Math.random() * 0.3, spark: 1 });
    toast(`Xong đơn! Thưởng ${fmt(k)}`); order = null; orderCool = 9;
  } else if (order.left <= 0) {
    if (order.got) earn(val(order.t) * order.got, sl.x, sl.y);
    toast('Hết giờ, đơn bị huỷ. Đơn mới sắp tới.'); order = null; orderCool = 7;
  }
}
// --- bàn ăn: khách ngồi gọi món ---
function dishPool() { const o = ['camunuong']; if (S.done.spotC) o.push('baongunuong'); if (S.done.pot) o.push('lauca'); return o; }
function updDiners(dt) {
  for (const id of tableIds()) {
    const sl = SLOTS[id]; if (!has(sl.req)) continue;
    let d = diners[id];
    if (!d) {
      dinerCool[id] = (dinerCool[id] ?? 1 + Math.random() * 3) - dt; if (dinerCool[id] > 0) continue;
      d = diners[id] = { x: sl.x + (Math.random() - 0.5) * 3, y: WORLD.h + 0.5, st: 'walk', color: SHIRTS[Math.floor(Math.random() * SHIRTS.length)], walk: 0, t: 0, n: 0 };
    }
    if (d.st === 'walk') {
      if (moveEnt(d, sl.x, sl.y + 0.78, 2.6, dt)) {
        const pool = dishPool(), ready = pool.filter(t => ['grillOut', 'potOut'].some(o => S.slots[o] && S.slots[o].includes(t))), from = ready.length && Math.random() < 0.75 ? ready : pool; d.want = from[Math.floor(Math.random() * from.length)];
        d.n = 1 + Math.floor(Math.random() * (S.done.sign ? 3 : 2)); d.pmax = S.done.decor ? 60 : 42; d.pat = d.pmax; d.st = 'wait';
      }
    } else if (d.st === 'wait') {
      d.pat -= dt;
      if (S.slots[id].length >= d.n) { d.st = 'eat'; d.t = 2.4; }
      else if (d.pat <= 0) { d.st = 'leave'; d.angry = 1; S.slots[id].length = 0; }
    } else if (d.st === 'eat') {
      d.t -= dt;
      if (d.t <= 0) {
        const tip = d.pat > d.pmax * 0.5; let k = 0; for (const it of S.slots[id]) k += val(it);
        k = Math.round(k * 1.4 * (tip ? 1.3 : 1) * (S.done.decor ? 1.25 : 1)); S.slots[id].length = 0; d.st = 'leave'; d.tip = tip;
        const C = COUNTERS[id]; if (S.done[C.cashier]) earn(k, C.cash.x, C.cash.y, true); else S.cash[id] += k;
      }
    } else {
      moveEnt(d, d.x + (d.x < 11 ? -0.4 : 0.4), WORLD.h + 1, 2.6, dt);
      if (d.y > WORLD.h + 0.8) { diners[id] = null; dinerCool[id] = spawnT() * 1.6 * (0.6 + Math.random() * 0.8); }
    }
  }
}
// bồi bàn: chỉ bưng món đang có khách gọi, không bỏ món
function wantsLeft(skip) {
  const need = {};
  for (const id of tableIds()) { const d = diners[id]; if (d && d.st === 'wait') need[d.want] = (need[d.want] || 0) + d.n - S.slots[id].length; }
  for (const k in carriers) if (k !== skip && CARRIERS[k].waiter) for (const it of carriers[k].stack) if (need[it]) need[it]--;
  return need;
}
function updWaiter(id, c, dt) {
  const C = CARRIERS[id], job = C.jobs[0], sp = 3;
  if (c.st === 'unload' || c.st === 'to') {
    let best = null, bd = 1e9;
    for (const tid of tableIds()) { const a = accOf(tid); if (!a.length || !c.stack.includes(a[0])) continue; const d = dist(c.x, c.y, SLOTS[tid].x, SLOTS[tid].y); if (d < bd) { bd = d; best = tid; } }
    if (!best) { if (!c.stack.length) c.st = 'go'; else { c.wait += dt; moveEnt(c, C.home[0], C.home[1], sp, dt); if (c.wait > 20) { c.stack.length = 0; c.st = 'go'; } } return; }
    const T = SLOTS[best];
    if (moveEnt(c, T.x + 0.5, T.y - 0.45, sp, dt)) {
      c.t -= dt; if (c.t <= 0) { const want = accOf(best)[0], i = c.stack.lastIndexOf(want); if (i >= 0) { S.slots[best].push(c.stack.splice(i, 1)[0]); flyItem(want, c.x, c.y, T.x, T.y, 1.2, 0.8); c.t = 0.25; c.wait = 0; } }
    }
    return;
  }
  const need = wantsLeft(id);
  let src = null, bd = 1e9;
  for (const s of job.from) { if (!has(SLOTS[s].req)) continue; if (!S.slots[s].some(t => need[t] > 0)) continue; const d = dist(c.x, c.y, SLOTS[s].x, SLOTS[s].y); if (d < bd) { bd = d; src = s; } }
  if (!src) { if (c.stack.length) { c.st = 'to'; return; } moveEnt(c, C.home[0], C.home[1], sp * 0.7, dt); return; }
  if (moveEnt(c, SLOTS[src].x, SLOTS[src].y + 0.25, sp, dt)) {
    c.t -= dt;
    if (c.t <= 0) { const arr = S.slots[src]; const i = arr.findLastIndex(t => need[t] > 0); if (i >= 0 && c.stack.length < 4) { c.stack.push(arr.splice(i, 1)[0]); c.t = 0.15; } else { c.st = 'to'; c.wait = 0; } }
  }
}
// --- tàu ra khơi ---
function updBoats(dt) {
  const BO = ISLE.BOATS || {};
  for (const id in BO) {
    const B = BO[id]; if (!S.done[id]) continue;
    const b = boats[id] || (boats[id] = { st: 'dock', t: 0, p: 0 }), trip = S.done[B.fast] ? 9 : 16;
    if (b.st === 'dock') { b.t += dt; if (b.t > 2.5 && S.slots[B.pile].length < SLOTS[B.pile].cap - 6) { b.st = 'trip'; b.p = 0; } }
    else {
      b.p += dt / trip;
      if (b.p >= 1) {
        b.st = 'dock'; b.t = 0; const arr = S.slots[B.pile], n = B.n * (S.done[B.big] ? 2 : 1);
        for (let i = 0; i < n && arr.length < SLOTS[B.pile].cap; i++) { arr.push(B.item); if (i < 8) fx.push({ t: B.item, x1: B.x + 1.2, y1: 2.6, x2: SLOTS[B.pile].x, y2: SLOTS[B.pile].y, h1: 0.6, h2: arr.length * 0.06, k: -i * 0.08 }); }
      }
    }
  }
}
function updCustomers(id, dt) {
  const C = COUNTERS[id]; if (!has(C.req)) return;
  const L = customers[id];
  spawnTimer[id] -= dt;
  if (spawnTimer[id] <= 0 && L.filter(c => c.st !== 'leave').length < 7) {
    spawnTimer[id] = spawnT() * (0.7 + Math.random() * 0.6);
    L.push({ x: C.qx + (Math.random() - 0.5), y: WORLD.h + 0.5, st: 'walk', want: 1 + Math.floor(Math.random() * (S.done.sign ? 4 : 3)), got: 0, color: SHIRTS[Math.floor(Math.random() * SHIRTS.length)], walk: 0, t: 0, paid: 0 });
  }
  let qi = 0;
  for (const c of L) {
    if (c.st === 'leave') { moveEnt(c, c.x + (c.x < 11 ? -0.01 : 0.01), WORLD.h + 1, 2.6, dt); continue; }
    const tx = C.qx, ty = C.qy + qi * 0.8; qi++;
    const there = moveEnt(c, tx, ty, 2.6, dt);
    c.st = there ? (qi === 1 ? 'buy' : 'queue') : 'walk';
    if (c.st === 'buy') {
      c.t -= dt;
      const arr = S.slots[id];
      if (c.t <= 0 && arr.length && c.got < c.want) {
        const it = arr.pop(); c.got++; c.paid += val(it); c.t = 0.3; (c.bag = c.bag || []).push(it);
        flyItem(it, SLOTS[id].x, SLOTS[id].y, c.x, c.y, 0.3, 1.2);
      }
      if (c.got >= c.want) {
        c.st = 'leave';
        if (S.done[C.cashier]) earn(c.paid, C.cash.x, C.cash.y, true); else S.cash[id] += c.paid;
      }
    }
  }
  customers[id] = L.filter(c => c.y < WORLD.h + 0.9);
}
function updTruck(dt) {
  const C = COUNTERS.tr; if (!C || !has(C.req)) return;
  if (!truck) { truckTimer -= dt; if (truckTimer <= 0) truck = { x: WORLD.w + 3, st: 'in', load: 0, pay: 0, t: 0, wait: 0 }; return; }
  if (truck.st === 'in') { truck.x -= 6 * dt; if (truck.x <= C.x) { truck.x = C.x; truck.st = 'load'; } }
  else if (truck.st === 'load') {
    truck.t -= dt; truck.wait += dt; const arr = S.slots.tr;
    if (truck.t <= 0 && arr.length && truck.load < 25) { const it = arr.pop(); truck.load++; truck.pay += val(it); truck.t = 0.1; truck.wait = 0; flyItem(it, SLOTS.tr.x, SLOTS.tr.y, truck.x, C.y, 0.3, 0.6); }
    if (truck.load >= 25 || (truck.load && truck.wait > 2.5)) {
      truck.st = 'out';
      if (S.done[C.cashier]) earn(truck.pay, C.cash.x, C.cash.y, true); else S.cash.tr += truck.pay;
    }
  } else { truck.x -= 7 * dt; if (truck.x < -4) { truck = null; truckTimer = 3; } }
}

// ================= mũi tên chỉ đường =================
function target() {
  // đang mang hàng: tới chỗ nhận hàng đó
  if (S.stack.length) {
    let best = null, bd = 1e9;
    for (const id in SLOTS) { const sl = SLOTS[id]; if (!has(sl.req) || sl.kind === 'pile' || sl.kind === 'out' || roomOf(id) <= 0) continue; const acc = accOf(id); if (!S.stack.some(t => acc.includes(t))) continue; const d = dist(player.x, player.y, sl.x, sl.y); if (d < bd) { bd = d; best = sl; } }
    if (best && (S.stack.length >= cap() || S.tut < 2 || best.kind === 'table' || best.kind === 'order')) return best;
  }
  const cheap = PADS.filter(p => padVisible(p) && !padLocked(p)).map(p => [p, price(p) - (S.paid[p.id] || 0)]).sort((a, b) => a[1] - b[1])[0];
  if (cheap && S.money >= cheap[1]) return cheap[0];
  let cash = null; for (const id in COUNTERS) if (S.cash[id] > 0 && has(COUNTERS[id].req)) cash = COUNTERS[id].cash;
  if (cash && (S.tut < 3 || (cheap && S.money + Object.values(S.cash).reduce((a, b) => a + b, 0) >= cheap[1]))) return cash;
  if (S.stack.length) {
    let best = null, bd = 1e9;
    for (const id in SLOTS) { const sl = SLOTS[id]; if (!has(sl.req) || !sl.acc) continue; if (!S.stack.some(t => sl.acc.includes(t))) continue; const d = dist(player.x, player.y, sl.x, sl.y); if (d < bd) { bd = d; best = sl; } }
    if (best && S.stack.length >= cap()) return best;
  }
  if (S.tut < 3) return { x: SPOTS.A.x, y: SPOTS.A.y + 0.3 };
  return null;
}

// ================= vẽ =================
let flat = true, W = 0, H = 0, DPR = 1, sc = 40, camX = 11, camY = 9, T = 0;
function resize() {
  DPR = Math.min(2, window.devicePixelRatio || 1); W = innerWidth; H = innerHeight;
  // có bản 3D thì lớp này chỉ để nhận chạm: thu về 1 điểm ảnh, trong suốt, trình duyệt khỏi phải ghép cả màn hình
  flat = !(window.__view && window.__view.ok);
  cv.width = flat ? W * DPR : 1; cv.height = flat ? H * DPR : 1; cv.style.width = W + 'px'; cv.style.height = H + 'px'; cv.style.opacity = flat ? '' : '0';
  sc = Math.max(30, Math.min(60, Math.min(W / 10.5, H / 14)));
}
const sx = x => (x - camX) * sc + W / 2, sy = y => (y - camY) * sc + H / 2;
function rr(x, y, w, h, r) { ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x, y, w, h, r) : ctx.rect(x, y, w, h); }
function font(px, w = 700) { ctx.font = `${w} ${px}px "Baloo 2", "Be Vietnam Pro", sans-serif`; }

function drawItem(t, x, y, s) { // x,y là tâm, đơn vị pixel, s = cỡ
  ctx.save(); ctx.translate(x, y);
  const c = ITEMS[t] ? ITEMS[t].c : '#999';
  if (!['ca', 'ngu', 'muc', 'canuong', 'mucnuong', 'hop'].includes(t)) { ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(0, 0, s * 0.42, s * 0.26, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#ffffff55'; ctx.beginPath(); ctx.ellipse(-s * 0.08, -s * 0.08, s * 0.2, s * 0.07, 0, 0, 7); ctx.fill(); }
  else if (t === 'ca' || t === 'ngu') {
    const k = t === 'ngu' ? 1.25 : 1;
    ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(0, 0, s * 0.5 * k, s * 0.24 * k, 0, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.moveTo(s * 0.42 * k, 0); ctx.lineTo(s * 0.68 * k, -s * 0.2 * k); ctx.lineTo(s * 0.68 * k, s * 0.2 * k); ctx.fill();
    ctx.fillStyle = '#ffffff55'; ctx.beginPath(); ctx.ellipse(-s * 0.05, -s * 0.07 * k, s * 0.3 * k, s * 0.07 * k, 0, 0, 7); ctx.fill();
    ctx.fillStyle = '#1b1b1b'; ctx.beginPath(); ctx.arc(-s * 0.3 * k, -s * 0.04, s * 0.05, 0, 7); ctx.fill();
  } else if (t === 'muc') {
    ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(-s * 0.1, 0, s * 0.38, s * 0.2, 0, 0, 7); ctx.fill();
    ctx.strokeStyle = c; ctx.lineWidth = s * 0.07; ctx.lineCap = 'round';
    for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(s * 0.22, i * s * 0.06); ctx.quadraticCurveTo(s * 0.45, i * s * 0.1, s * 0.6, i * s * 0.14 + Math.sin(T * 6 + i) * s * 0.04); ctx.stroke(); }
    ctx.fillStyle = '#1b1b1b'; ctx.beginPath(); ctx.arc(s * 0.12, -s * 0.06, s * 0.045, 0, 7); ctx.arc(s * 0.12, s * 0.06, s * 0.045, 0, 7); ctx.fill();
  } else if (t === 'canuong' || t === 'mucnuong') {
    ctx.strokeStyle = '#d9b77a'; ctx.lineWidth = s * 0.06; ctx.beginPath(); ctx.moveTo(-s * 0.62, 0); ctx.lineTo(s * 0.62, 0); ctx.stroke();
    ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(0, 0, s * 0.45, s * 0.22, 0, 0, 7); ctx.fill();
    ctx.strokeStyle = '#5a2a10'; ctx.lineWidth = s * 0.05; for (let i = -1; i <= 1; i++) { ctx.beginPath(); ctx.moveTo(i * s * 0.18 - s * 0.06, -s * 0.16); ctx.lineTo(i * s * 0.18 + s * 0.06, s * 0.16); ctx.stroke(); }
    if (t === 'mucnuong') { ctx.fillStyle = '#ffd166'; ctx.beginPath(); ctx.arc(s * 0.25, -s * 0.05, s * 0.06, 0, 7); ctx.fill(); }
  } else if (t === 'hop') {
    ctx.fillStyle = '#cfd6dc'; rr(-s * 0.32, -s * 0.24, s * 0.64, s * 0.48, s * 0.1); ctx.fill();
    ctx.fillStyle = c; ctx.fillRect(-s * 0.32, -s * 0.1, s * 0.64, s * 0.2);
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(0, 0, s * 0.12, s * 0.06, 0, 0, 7); ctx.fill();
  }
  ctx.restore();
}
function drawStack(arr, x, y, s, step) { for (let i = 0; i < arr.length; i++) drawItem(arr[i], x, y - i * step, s); }
function drawPile(arr, x, y) { // xếp đống 3 cột
  const s = sc * 0.55;
  for (let i = 0; i < arr.length; i++) { const col = i % 3, row = Math.floor(i / 3); drawItem(arr[i], x + (col - 1) * s * 0.55, y - row * s * 0.22 + (col % 2) * s * 0.08, s); }
}
function drawShelf(arr, x, y) { // bày hàng trên mặt quầy
  const s = sc * 0.42;
  for (let i = 0; i < arr.length; i++) { const col = i % 5, row = Math.floor(i / 5); drawItem(arr[i], x + (col - 2) * s * 0.95, y - row * s * 0.2, s); }
}
function person(x, y, shirt, walk, opts = {}) {
  const px = sx(x), py = sy(y), s = sc;
  const bob = Math.abs(Math.sin(walk)) * s * 0.06;
  ctx.fillStyle = '#0002'; ctx.beginPath(); ctx.ellipse(px, py, s * 0.3, s * 0.12, 0, 0, 7); ctx.fill();
  // chân
  ctx.fillStyle = '#3b2a20'; const lg = Math.sin(walk) * s * 0.08;
  ctx.fillRect(px - s * 0.13, py - s * 0.22 + lg, s * 0.09, s * 0.2); ctx.fillRect(px + s * 0.04, py - s * 0.22 - lg, s * 0.09, s * 0.2);
  // thân
  ctx.fillStyle = shirt; rr(px - s * 0.2, py - s * 0.62 - bob, s * 0.4, s * 0.44, s * 0.12); ctx.fill();
  // tay
  ctx.fillStyle = '#f1c27d'; ctx.beginPath(); ctx.arc(px - s * 0.23, py - s * 0.38 - bob, s * 0.07, 0, 7); ctx.arc(px + s * 0.23, py - s * 0.38 - bob, s * 0.07, 0, 7); ctx.fill();
  // đầu
  ctx.beginPath(); ctx.arc(px, py - s * 0.78 - bob, s * 0.17, 0, 7); ctx.fill();
  // nón lá
  ctx.fillStyle = opts.hat || '#f3e1a6'; ctx.beginPath(); ctx.moveTo(px - s * 0.36, py - s * 0.82 - bob); ctx.lineTo(px, py - s * 1.12 - bob); ctx.lineTo(px + s * 0.36, py - s * 0.82 - bob); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#c9a85a'; ctx.lineWidth = Math.max(1, s * 0.025); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(px - s * 0.18, py - s * 0.95 - bob); ctx.lineTo(px + s * 0.18, py - s * 0.95 - bob); ctx.stroke();
  return { hx: px, hy: py - s * 0.6 - bob };
}
function drawBubble(px, py, t, n) {
  ctx.fillStyle = '#fff'; rr(px - sc * 0.42, py - sc * 0.5, sc * 0.84, sc * 0.42, sc * 0.14); ctx.fill();
  ctx.beginPath(); ctx.moveTo(px - 5, py - sc * 0.09); ctx.lineTo(px, py); ctx.lineTo(px + 5, py - sc * 0.09); ctx.fill();
  drawItem(t, px - sc * 0.14, py - sc * 0.29, sc * 0.34);
  ctx.fillStyle = '#14303d'; font(sc * 0.26); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('' + n, px + sc * 0.22, py - sc * 0.28);
}
function palm(x, y) {
  const px = sx(x), py = sy(y), s = sc;
  ctx.fillStyle = '#0002'; ctx.beginPath(); ctx.ellipse(px + s * 0.3, py, s * 0.7, s * 0.22, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = '#9b6a3c'; ctx.lineWidth = s * 0.16; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(px, py); ctx.quadraticCurveTo(px + s * 0.2, py - s * 0.8, px - s * 0.05, py - s * 1.6); ctx.stroke();
  ctx.fillStyle = '#2f9e5b';
  for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2 + Math.sin(T + x) * 0.06; ctx.beginPath(); ctx.ellipse(px - s * 0.05 + Math.cos(a) * s * 0.45, py - s * 1.6 + Math.sin(a) * s * 0.25, s * 0.5, s * 0.15, a, 0, 7); ctx.fill(); }
  ctx.fillStyle = '#7a4a22'; ctx.beginPath(); ctx.arc(px - s * 0.1, py - s * 1.52, s * 0.09, 0, 7); ctx.arc(px + s * 0.06, py - s * 1.5, s * 0.09, 0, 7); ctx.fill();
}
function zoneRect(z) { return [sx(z.x), sy(z.y), z.w * sc, z.h * sc]; }
function drawGround() {
  // cỏ
  ctx.fillStyle = '#8fcf6b'; ctx.fillRect(0, 0, W, H);
  // biển
  const g = ctx.createLinearGradient(0, sy(-2), 0, sy(WORLD.shore));
  g.addColorStop(0, '#0f6f9e'); g.addColorStop(1, '#3cc3d4');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, sy(WORLD.shore));
  ctx.strokeStyle = '#ffffff55'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  for (let r = 0; r < 5; r++) { const yy = WORLD.shore - 0.7 - r * 1.1; ctx.beginPath(); for (let x = -1; x < WORLD.w + 1; x += 0.25) { const X = sx(x), Y = sy(yy + Math.sin(x * 1.5 + T * 1.4 + r) * 0.08); x === -1 ? ctx.moveTo(X, Y) : ctx.lineTo(X, Y); } ctx.stroke(); }
  // cát dọc bờ
  ctx.fillStyle = '#f6e2b0'; ctx.fillRect(0, sy(WORLD.shore), W, sc * 0.5);
  ctx.strokeStyle = '#ffffffcc'; ctx.lineWidth = 4; ctx.beginPath(); for (let x = -1; x < WORLD.w + 1; x += 0.2) { const X = sx(x), Y = sy(WORLD.shore + Math.sin(x * 2 + T * 2) * 0.05); x === -1 ? ctx.moveTo(X, Y) : ctx.lineTo(X, Y); } ctx.stroke();
  // các khu
  for (const k in ZONES) {
    const z = ZONES[k], [x, y, w, h] = zoneRect(z);
    if (has(z.req)) {
      ctx.fillStyle = '#f3d9a0'; rr(x, y, w, h, sc * 0.3); ctx.fill();
      ctx.fillStyle = '#e9cc8d'; for (let i = 0; i < z.w; i += 2) for (let j = 0; j < z.h; j += 2) { ctx.beginPath(); ctx.arc(sx(z.x + i + 0.7), sy(z.y + j + 1.1), sc * 0.05, 0, 7); ctx.fill(); }
    } else {
      ctx.fillStyle = '#7dbd5a'; rr(x + 3, y + 3, w - 6, h - 6, sc * 0.3); ctx.fill();
      ctx.setLineDash([sc * 0.25, sc * 0.18]); ctx.strokeStyle = '#ffffffaa'; ctx.lineWidth = 3; ctx.stroke(); ctx.setLineDash([]);
      font(sc * 0.42); ctx.fillStyle = '#ffffffdd'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(z.name, x + w / 2, y + h / 2 - sc * 0.3);
      font(sc * 0.28, 600); ctx.fillText('Chưa mở', x + w / 2, y + h / 2 + sc * 0.15);
    }
  }
  // đường cho khách
  for (const id of shopIds()) { const C = COUNTERS[id]; if (!has(C.req)) continue; ctx.fillStyle = '#e8c98a88'; ctx.fillRect(sx(C.qx - 0.45), sy(C.qy - 0.4), sc * 0.9, (WORLD.h - C.qy + 1) * sc); }
  if (COUNTERS.tr && has('truck')) { ctx.fillStyle = '#9aa3a8'; ctx.fillRect(0, sy(21.6), W, sc * 1.3); ctx.strokeStyle = '#fff'; ctx.setLineDash([sc * 0.4, sc * 0.3]); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, sy(22.25)); ctx.lineTo(W, sy(22.25)); ctx.stroke(); ctx.setLineDash([]); }
  // cầu tàu
  for (const k in SPOTS) {
    const p = SPOTS[k]; if (!has(p.req)) continue;
    ctx.fillStyle = '#a8743f'; ctx.fillRect(sx(p.x - 0.6), sy(2.35), sc * 1.2, sc * 2.35);
    ctx.strokeStyle = '#7d5226'; ctx.lineWidth = 2; for (let yy = 2.55; yy < 4.7; yy += 0.3) { ctx.beginPath(); ctx.moveTo(sx(p.x - 0.6), sy(yy)); ctx.lineTo(sx(p.x + 0.6), sy(yy)); ctx.stroke(); }
    ctx.fillStyle = '#6b4520'; for (const dx of [-0.6, 0.48]) ctx.fillRect(sx(p.x + dx), sy(2.25), sc * 0.12, sc * 0.3);
    if (p.item === 'ngu') { // thuyền lớn
      ctx.fillStyle = '#d64f4f'; ctx.beginPath(); ctx.moveTo(sx(p.x + 0.7), sy(1.2)); ctx.lineTo(sx(p.x + 3), sy(1.2)); ctx.lineTo(sx(p.x + 2.7), sy(2.5)); ctx.lineTo(sx(p.x + 1), sy(2.5)); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.fillRect(sx(p.x + 1.4), sy(1.4), sc * 0.8, sc * 0.6);
    }
    // vùng câu
    ctx.strokeStyle = '#ffffff'; ctx.globalAlpha = 0.5 + 0.3 * Math.sin(T * 4); ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(sx(p.x), sy(p.y - 1.3), sc * 0.55, sc * 0.25, 0, 0, 7); ctx.stroke(); ctx.globalAlpha = 1;
    // bóng cá dưới nước
    ctx.fillStyle = '#0b4d6e55'; for (let i = 0; i < 3; i++) { const a = T * 0.8 + i * 2.1; ctx.beginPath(); ctx.ellipse(sx(p.x + Math.cos(a) * 0.9), sy(p.y - 1.4 + Math.sin(a) * 0.35), sc * 0.22, sc * 0.08, a + 1.57, 0, 7); ctx.fill(); }
  }
}
function fences() {
  ctx.fillStyle = '#b9824a';
  for (const k in ZONES) {
    const z = ZONES[k]; if (!has(z.req)) continue;
    const edges = [[z.x, z.y + z.h, z.x + z.w, z.y + z.h], [z.x, z.y + 0.3, z.x, z.y + z.h], [z.x + z.w, z.y + 0.3, z.x + z.w, z.y + z.h]];
    for (const [x1, y1, x2, y2] of edges) {
      const n = Math.round(Math.hypot(x2 - x1, y2 - y1) / 0.45);
      for (let i = 0; i <= n; i++) {
        const x = x1 + (x2 - x1) * i / n, y = y1 + (y2 - y1) * i / n;
        const ox = x1 === x2 ? (x === z.x ? -0.2 : 0.2) : 0, oy = y1 === y2 ? 0.2 : 0;
        if (walkable(x + ox, y + oy)) continue; // giáp khu đã mở
        if (y1 === y2 && Object.values(COUNTERS).some(C => C.qx && has(C.req) && Math.abs(x - C.qx) < 0.6)) continue; // cổng cho khách
        ctx.fillStyle = '#00000022'; ctx.beginPath(); ctx.ellipse(sx(x) + 3, sy(y) + 2, sc * 0.1, sc * 0.05, 0, 0, 7); ctx.fill();
        ctx.fillStyle = '#b9824a'; rr(sx(x) - sc * 0.07, sy(y) - sc * 0.32, sc * 0.14, sc * 0.34, sc * 0.05); ctx.fill();
        ctx.fillStyle = '#e0b077'; ctx.beginPath(); ctx.arc(sx(x), sy(y) - sc * 0.32, sc * 0.07, 0, 7); ctx.fill();
      }
    }
  }
}
function drawPad(p) {
  const x = sx(p.x), y = sy(p.y), s = sc * 1.36, pr = price(p), paid = S.paid[p.id] || 0;
  const can = S.money + paid >= pr;
  ctx.fillStyle = '#00000038'; rr(x - s / 2, y - s / 2, s, s, sc * 0.2); ctx.fill();
  if (paid > 0) { ctx.fillStyle = '#3fb68b'; ctx.save(); rr(x - s / 2, y - s / 2, s, s, sc * 0.2); ctx.clip(); ctx.fillRect(x - s / 2, y + s / 2 - s * paid / pr, s, s * paid / pr); ctx.restore(); }
  ctx.strokeStyle = can ? '#fff' : '#ffffff88'; ctx.lineWidth = 3; ctx.setLineDash([sc * 0.18, sc * 0.1]); rr(x - s / 2, y - s / 2, s, s, sc * 0.2); ctx.stroke(); ctx.setLineDash([]);
  ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  const [a, b] = labelOf(p).split('|'); font(sc * 0.27); ctx.fillText(a, x, y - sc * 0.36); ctx.fillText(b || '', x, y - sc * 0.1);
  if (padLocked(p)) { font(sc * 0.22, 800); ctx.fillText(`Mở thêm ${needMore(p)} ô`, x, y + sc * 0.28); return; }
  font(sc * 0.34, 800); ctx.fillStyle = can ? '#ffe36b' : '#fff'; ctx.fillText(fmt(pr - paid), x, y + sc * 0.28);
}
function drawSlotMark(sl, id) {
  const x = sx(sl.x), y = sy(sl.y);
  ctx.fillStyle = sl.kind === 'pile' ? '#00000014' : '#ffffff55'; rr(x - sc * 0.6, y - sc * 0.45, sc * 1.2, sc * 0.9, sc * 0.15); ctx.fill();
  if (sl.label && S.slots[id].length === 0) { ctx.fillStyle = '#7a5a2a'; font(sc * 0.27, 700); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(sl.label, x, y + (sl.kind === 'counter' && id !== 'tr' ? -0.62 : 0.62) * sc); }
}
function drawCounter(id) {
  const C = COUNTERS[id]; if (!has(C.req)) return;
  if (C.truck) {
    // bãi xếp hàng
    ctx.fillStyle = '#c99a5a'; ctx.fillRect(sx(13), sy(20), sc * 1.2, sc * 1); return;
  }
  if (C.table) { ctx.fillStyle = '#00000022'; ctx.beginPath(); ctx.ellipse(sx(C.x), sy(C.y) + sc * 0.1, sc * 0.6, sc * 0.3, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#a8743f'; ctx.beginPath(); ctx.ellipse(sx(C.x), sy(C.y) - sc * 0.2, sc * 0.55, sc * 0.32, 0, 0, 7); ctx.fill(); return; }
  const x = sx(C.x), y = sy(C.y);
  ctx.fillStyle = '#00000025'; ctx.fillRect(x - sc * 1.1, y - sc * 0.2, sc * 2.3, sc * 0.6);
  ctx.fillStyle = '#a8743f'; rr(x - sc * 1.15, y - sc * 0.55, sc * 2.3, sc * 0.75, sc * 0.1); ctx.fill();
  ctx.fillStyle = '#c98f52'; rr(x - sc * 1.15, y - sc * 0.55, sc * 2.3, sc * 0.3, sc * 0.1); ctx.fill();
  // mái che sọc
  const cols = [C.stripe || '#ff5a3c', '#fff'];
  for (let i = 0; i < 6; i++) { ctx.fillStyle = cols[i % 2]; ctx.fillRect(x - sc * 1.2 + i * sc * 0.4, y - sc * 1.55, sc * 0.4, sc * 0.45); }
  ctx.fillStyle = '#7d5226'; ctx.fillRect(x - sc * 1.15, y - sc * 1.1, sc * 0.08, sc * 0.6); ctx.fillRect(x + sc * 1.07, y - sc * 1.1, sc * 0.08, sc * 0.6);
  font(sc * 0.26); const tw = ctx.measureText(C.name).width + sc * 0.3;
  ctx.fillStyle = '#7d5226'; rr(x - tw / 2, y - sc * 2.05, tw, sc * 0.42, sc * 0.1); ctx.fill();
  ctx.fillStyle = '#fff6dc'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(C.name, x, y - sc * 1.83);
}
function drawCash(id) {
  const C = COUNTERS[id]; if (!has(C.req) || S.cash[id] <= 0) return;
  const n = Math.min(14, 1 + Math.floor(Math.log2(1 + S.cash[id] / val(Object.keys(ITEMS)[0]))));
  const x = sx(C.cash.x), y = sy(C.cash.y);
  for (let i = 0; i < n; i++) { ctx.fillStyle = i % 2 ? '#3fae7a' : '#53c28d'; rr(x - sc * 0.35 + (i % 2) * 3, y - i * sc * 0.07, sc * 0.7, sc * 0.32, 4); ctx.fill(); ctx.strokeStyle = '#2a7a55'; ctx.lineWidth = 1; ctx.stroke(); }
  font(sc * 0.26); ctx.fillStyle = '#fff'; ctx.strokeStyle = '#2a7a55'; ctx.lineWidth = 4; ctx.textAlign = 'center'; ctx.strokeText(fmt(S.cash[id]), x, y - n * sc * 0.07 - sc * 0.25); ctx.fillText(fmt(S.cash[id]), x, y - n * sc * 0.07 - sc * 0.25);
}
function drawStation(k) {
  const st = STATIONS[k]; if (!has(st.req)) return;
  const x = sx(st.x), y = sy(st.y), r = stations[k];
  if (st.type !== 'machine') {
    ctx.fillStyle = '#00000030'; ctx.fillRect(x - sc * 0.9, y - sc * 0.1, sc * 1.8, sc * 0.5);
    ctx.fillStyle = '#3a3a3a'; rr(x - sc * 0.9, y - sc * 0.7, sc * 1.8, sc * 0.9, sc * 0.15); ctx.fill();
    ctx.fillStyle = r.cur ? `hsl(${15 + Math.sin(T * 10) * 8},90%,50%)` : '#7a2a10'; rr(x - sc * 0.75, y - sc * 0.6, sc * 1.5, sc * 0.6, sc * 0.1); ctx.fill();
    ctx.strokeStyle = '#999'; ctx.lineWidth = 2; for (let i = -3; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(x + i * sc * 0.2, y - sc * 0.6); ctx.lineTo(x + i * sc * 0.2, y); ctx.stroke(); }
    if (r.cur) { drawItem(r.cur, x, y - sc * 0.3, sc * 0.6); for (let i = 0; i < 3; i++) { const ph = (T * 0.7 + i / 3) % 1; ctx.fillStyle = `rgba(230,230,230,${0.6 * (1 - ph)})`; ctx.beginPath(); ctx.arc(x + Math.sin(ph * 6 + i) * sc * 0.2, y - sc * 0.8 - ph * sc * 1.3, sc * (0.15 + ph * 0.25), 0, 7); ctx.fill(); } }
    ring(x, y - sc * 1.0, r.cur ? r.t : 0);
  } else {
    ctx.fillStyle = '#00000030'; ctx.fillRect(x - sc * 1.1, y, sc * 2.2, sc * 0.5);
    ctx.fillStyle = '#5b6b78'; rr(x - sc * 0.8, y - sc * 1.2, sc * 1.6, sc * 1.4, sc * 0.15); ctx.fill();
    ctx.fillStyle = '#8fa3b3'; rr(x - sc * 0.65, y - sc * 1.05, sc * 1.3, sc * 0.5, sc * 0.1); ctx.fill();
    ctx.fillStyle = '#333'; ctx.fillRect(x - sc * 1.2, y - sc * 0.2, sc * 2.4, sc * 0.3);
    ctx.fillStyle = '#ffb703'; ctx.beginPath(); ctx.arc(x + sc * 0.45, y - sc * 0.4, sc * 0.1, 0, 7); ctx.fill();
    ctx.fillStyle = r.cur ? '#3fb68b' : '#d64f4f'; ctx.beginPath(); ctx.arc(x + sc * 0.2, y - sc * 0.4, sc * 0.1, 0, 7); ctx.fill();
    if (r.cur) drawItem(r.t < 0.5 ? r.cur : 'hop', x - sc * 0.9 + r.t * sc * 1.8, y - sc * 0.15, sc * 0.45);
    font(sc * 0.24); ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.fillText('Đóng hộp', x, y - sc * 0.8);
    ring(x, y - sc * 1.5, r.cur ? r.t : 0);
  }
}
function ring(x, y, p) { if (p <= 0) return; ctx.strokeStyle = '#ffffff66'; ctx.lineWidth = sc * 0.08; ctx.beginPath(); ctx.arc(x, y, sc * 0.18, 0, 7); ctx.stroke(); ctx.strokeStyle = '#ffe36b'; ctx.beginPath(); ctx.arc(x, y, sc * 0.18, -1.57, -1.57 + p * 6.283); ctx.stroke(); }
function drawTruck() {
  if (!truck || !COUNTERS.tr) return;
  const x = sx(truck.x), y = sy(COUNTERS.tr.y);
  ctx.fillStyle = '#00000030'; rr(x - sc * 1.4, y - sc * 0.2, sc * 3, sc * 0.6, 8); ctx.fill();
  ctx.fillStyle = '#2f6fb6'; rr(x - sc * 1.5, y - sc * 0.6, sc * 0.9, sc * 0.75, sc * 0.15); ctx.fill();
  ctx.fillStyle = '#bfe6f2'; ctx.fillRect(x - sc * 1.42, y - sc * 0.5, sc * 0.3, sc * 0.3);
  ctx.fillStyle = '#f4f4f4'; rr(x - sc * 0.6, y - sc * 0.95, sc * 2.1, sc * 1.1, sc * 0.1); ctx.fill(); ctx.strokeStyle = '#ccc'; ctx.lineWidth = 2; ctx.stroke();
  font(sc * 0.24); ctx.fillStyle = '#d23c3c'; ctx.textAlign = 'center'; ctx.fillText('CÁ HỘP', x + sc * 0.45, y - sc * 0.45);
  ctx.fillStyle = '#222'; for (const dx of [-1.2, -0.2, 1.1]) { ctx.beginPath(); ctx.arc(x + dx * sc, y + sc * 0.18, sc * 0.16, 0, 7); ctx.fill(); }
  if (truck.st === 'load') { font(sc * 0.26); ctx.fillStyle = '#fff'; ctx.strokeStyle = '#000'; ctx.lineWidth = 3; ctx.strokeText(truck.load + '/25', x + sc * 0.45, y - sc * 1.15); ctx.fillText(truck.load + '/25', x + sc * 0.45, y - sc * 1.15); }
}
function arrowAt(t) {
  if (!t) return;
  const x = sx(t.x), y = sy(t.y) - sc * (1.4 + 0.15 * Math.sin(T * 6));
  if (x > 20 && x < W - 20 && y > 70 && y < H - 20) {
    ctx.fillStyle = '#ffd23f'; ctx.strokeStyle = '#a86b00'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(x, y + sc * 0.45); ctx.lineTo(x - sc * 0.35, y); ctx.lineTo(x - sc * 0.14, y); ctx.lineTo(x - sc * 0.14, y - sc * 0.4); ctx.lineTo(x + sc * 0.14, y - sc * 0.4); ctx.lineTo(x + sc * 0.14, y); ctx.lineTo(x + sc * 0.35, y); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else {
    const px = sx(player.x), py = sy(player.y) - sc * 0.5, a = Math.atan2(sy(t.y) - py, sx(t.x) - px);
    ctx.save(); ctx.translate(px + Math.cos(a) * sc * 1.1, py + Math.sin(a) * sc * 1.1); ctx.rotate(a);
    ctx.fillStyle = '#ffd23f'; ctx.strokeStyle = '#a86b00'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(sc * 0.35, 0); ctx.lineTo(-sc * 0.15, -sc * 0.25); ctx.lineTo(-sc * 0.15, sc * 0.25); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
  }
}
function drawJoy() {
  if (joy && joy.active) {
    ctx.fillStyle = '#ffffff44'; ctx.beginPath(); ctx.arc(joy.ox, joy.oy, 50, 0, 7); ctx.fill(); ctx.strokeStyle = '#ffffffaa'; ctx.lineWidth = 3; ctx.stroke();
    let jx = joy.cx - joy.ox, jy = joy.cy - joy.oy; const m = Math.hypot(jx, jy); if (m > 40) { jx *= 40 / m; jy *= 40 / m; }
    ctx.fillStyle = '#ffffffdd'; ctx.beginPath(); ctx.arc(joy.ox + jx, joy.oy + jy, 24, 0, 7); ctx.fill();
  }
}
// cần điều khiển trong bản 3D: hai thẻ div di chuyển bằng transform
let joyEl = null;
function drawJoyDom() {
  if (!joyEl) {
    joyEl = document.createElement('div'); joyEl.id = 'joy'; joyEl.hidden = true; joyEl.appendChild(document.createElement('i')); document.body.appendChild(joyEl);
  }
  const on = !!(joy && joy.active);
  if (joyEl.hidden === on) joyEl.hidden = !on;
  if (!on) return;
  let jx = joy.cx - joy.ox, jy = joy.cy - joy.oy; const m = Math.hypot(jx, jy); if (m > 40) { jx *= 40 / m; jy *= 40 / m; }
  joyEl.style.transform = `translate(${joy.ox}px,${joy.oy}px)`; joyEl.firstChild.style.transform = `translate(${jx}px,${jy}px)`;
}
let lastDt = 0;
function render() {
  if (window.__view && window.__view.ok) {
    if (flat) resize();
    try { window.__view.render(lastDt, T); } catch (e) { window.__view.ok = false; console.error(e); }
    drawJoyDom(); return;
  }
  if (!flat) { resize(); for (const el of [joyEl, $('gl'), $('ov3d')]) if (el) el.style.display = 'none'; } // 3D hỏng giữa chừng: quay về bản 2D
  // camera
  const viewW = W / sc, viewH = H / sc;
  let tx = player.x, ty = player.y - 1.2;
  tx = viewW >= WORLD.w ? WORLD.w / 2 : Math.max(viewW / 2, Math.min(WORLD.w - viewW / 2, tx));
  ty = Math.max(viewH / 2 - 1.5, Math.min(WORLD.h - viewH / 2, ty));
  camX += (tx - camX) * 0.12; camY += (ty - camY) * 0.12;
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  drawGround();
  for (const id in SLOTS) if (has(SLOTS[id].req)) drawSlotMark(SLOTS[id], id);
  for (const p of PADS) if (padVisible(p)) drawPad(p);
  // các vật theo thứ tự y
  const list = [];
  for (const [x, y] of PALMS) list.push([y, () => palm(x, y)]);
  for (const id in COUNTERS) list.push([COUNTERS[id].y, () => drawCounter(id)]);
  for (const k in STATIONS) list.push([STATIONS[k].y + 0.2, () => drawStation(k)]);
  for (const id in SLOTS) if (has(SLOTS[id].req) && S.slots[id].length) { const onC = SLOTS[id].kind === 'counter' && id !== 'tr'; list.push([onC ? COUNTERS[id].y + 0.01 : SLOTS[id].y, () => onC ? drawShelf(S.slots[id], sx(COUNTERS[id].x), sy(COUNTERS[id].y) - sc * 0.4) : drawPile(S.slots[id], sx(SLOTS[id].x), sy(SLOTS[id].y))]); }
  for (const id in COUNTERS) list.push([COUNTERS[id].cash.y, () => drawCash(id)]);
  list.push([22.2, drawTruck]);
  for (const k in fishers) { const p = SPOTS[k]; list.push([p.y - 0.15, () => { const h = person(p.x - 0.3, p.y - 0.15, '#5b8def', 0, { hat: '#e9d36b' }); rod(h.hx + sc * 0.1, h.hy, p.x, p.y - 1.3, fishers[k].t); }]); }
  for (const c of crabs) list.push([c.y, () => drawItem('cua', sx(c.x), sy(c.y), sc * 0.5)]);
  for (const id in crabbers) { const c = crabbers[id]; list.push([c.y, () => { const h = person(c.x, c.y, '#8a6a3a', c.walk); drawStack(c.stack, h.hx, h.hy - sc * 0.55, sc * 0.48, sc * 0.15); }]); }
  for (const id in diners) { const d = diners[id]; if (d) list.push([d.y, () => { const h = person(d.x, d.y, d.color, d.walk); if (d.st === 'wait') drawBubble(h.hx, h.hy - sc * 0.6, d.want, d.n - S.slots[id].length); }]); }
  for (const id in carriers) { const c = carriers[id]; list.push([c.y, () => { const h = person(c.x, c.y, '#3fb68b', c.walk); drawStack(c.stack, h.hx, h.hy - sc * 0.55, sc * 0.48, sc * 0.15); }]); }
  for (const id in customers) for (const c of customers[id]) list.push([c.y, () => { const h = person(c.x, c.y, c.color, c.walk); if (c.st === 'buy' || c.st === 'queue') { const C = COUNTERS[id]; const it = S.slots[id].length ? S.slots[id][S.slots[id].length - 1] : SLOTS[id].acc[SLOTS[id].acc.length - 1]; drawBubble(h.hx, h.hy - sc * 0.55, it, c.want - c.got); } }]);
  list.push([player.y, () => {
    const h = person(player.x, player.y, '#ff5a3c', player.walk, { hat: '#fff1c1' });
    if (player.fishing) { const p = SPOTS[player.fishing]; rod(h.hx + sc * 0.1, h.hy, p.x, p.y - 1.3, player.fishP); }
    drawStack(S.stack, h.hx, h.hy - sc * 0.55, sc * 0.5, sc * 0.16);
    if (S.stack.length >= cap()) { font(sc * 0.3, 800); ctx.fillStyle = '#ffe36b'; ctx.strokeStyle = '#7a3a00'; ctx.lineWidth = 4; ctx.textAlign = 'center'; const yy = h.hy - sc * 0.75 - S.stack.length * sc * 0.16; ctx.strokeText('ĐẦY', h.hx, yy); ctx.fillText('ĐẦY', h.hx, yy); }
  }]);
  list.sort((a, b) => a[0] - b[0]); for (const [, f] of list) f();
  fences();
  // hàng bay
  for (const f of fx) {
    if (f.k < 0) continue; const k = f.k, x = f.x1 + (f.x2 - f.x1) * k, y = f.y1 + (f.y2 - f.y1) * k, h = f.h1 + (f.h2 - f.h1) * k + Math.sin(k * Math.PI) * 1.2;
    if (f.cash) { ctx.fillStyle = '#53c28d'; rr(sx(x) - sc * 0.2, sy(y) - h * sc - sc * 0.1, sc * 0.4, sc * 0.2, 3); ctx.fill(); }
    else drawItem(f.t, sx(x), sy(y) - h * sc - sc * 0.5, sc * 0.5);
  }
  for (const p of pops) {
    if (p.t < 0) continue;
    if (p.spark) { ctx.fillStyle = `hsla(${(p.x * 90) % 360},90%,60%,${1 - p.t})`; ctx.beginPath(); ctx.arc(sx(p.x), sy(p.y) - p.t * sc * 2, sc * 0.12, 0, 7); ctx.fill(); continue; }
    font(sc * 0.4, 800); ctx.textAlign = 'center'; ctx.fillStyle = `rgba(255,227,107,${1 - p.t})`; ctx.strokeStyle = `rgba(80,50,0,${1 - p.t})`; ctx.lineWidth = 4;
    ctx.strokeText(p.text, sx(p.x), sy(p.y) - sc * (1 + p.t * 1.5)); ctx.fillText(p.text, sx(p.x), sy(p.y) - sc * (1 + p.t * 1.5));
  }
  arrowAt(target());
  // cần điều khiển
  if (joy && joy.active) {
    ctx.fillStyle = '#ffffff44'; ctx.beginPath(); ctx.arc(joy.ox, joy.oy, 50, 0, 7); ctx.fill(); ctx.strokeStyle = '#ffffffaa'; ctx.lineWidth = 3; ctx.stroke();
    let jx = joy.cx - joy.ox, jy = joy.cy - joy.oy; const m = Math.hypot(jx, jy); if (m > 40) { jx *= 40 / m; jy *= 40 / m; }
    ctx.fillStyle = '#ffffffdd'; ctx.beginPath(); ctx.arc(joy.ox + jx, joy.oy + jy, 24, 0, 7); ctx.fill();
  }
}
function rod(hx, hy, tx, ty, p) {
  const bx = sx(tx), by = sy(ty) + Math.sin(T * 5) * 2 + (p > 0.85 ? 5 : 0);
  ctx.strokeStyle = '#5b3a1e'; ctx.lineWidth = sc * 0.05; ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(hx + (bx - hx) * 0.45, hy - sc * 0.9); ctx.stroke();
  ctx.strokeStyle = '#ffffffcc'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(hx + (bx - hx) * 0.45, hy - sc * 0.9); ctx.lineTo(bx, by); ctx.stroke();
  ctx.fillStyle = '#ff5a3c'; ctx.beginPath(); ctx.arc(bx, by, sc * 0.08, 0, 7); ctx.fill();
  ring(bx, by - sc * 0.45, p);
}

// ================= giao diện chữ =================
const HUD = { money: $('money'), bag: $('bag'), isle: $('isle'), tip: $('tip') }, shown = {};
const setText = (k, t) => shown[k] !== t && (HUD[k].textContent = shown[k] = t, true); // chỉ đụng vào trang khi chữ đổi
function hud() {
  if (setText('money', fmt(S.money))) { const now = performance.now(); if (now - (shown.bumpAt || 0) > 220) { shown.bumpAt = now; HUD.money.getAnimations?.().forEach(a => a.cancel()); HUD.money.animate?.([{ transform: 'scale(1)' }, { transform: 'scale(1.08)', offset: 0.4 }, { transform: 'scale(1)' }], { duration: 220, easing: 'ease-out' }); } }
  setText('bag', `Giỏ ${S.stack.length}/${cap()}`);
  const fr = Math.min(1, S.stack.length / cap()); if (shown.fr !== fr) { shown.fr = fr; HUD.bag.style.setProperty('--f', (fr * 100).toFixed(1) + '%'); HUD.bag.classList.toggle('full', fr >= 1); }
  setText('isle', `Đảo ${S.L + 1}`);
  const tip = S.tut === 0 ? ISLE.tips[0] : S.tut === 1 ? ISLE.tips[1] : S.tut === 2 ? 'Khách trả tiền ở cạnh sạp. Đi qua để nhặt tiền.' : S.tut === 3 ? 'Đứng lên ô có giá để trả tiền mở thêm.' : '';
  if (setText('tip', tip)) HUD.tip.hidden = !tip;
  if (S.tut === 3 && Object.keys(S.done).length >= 1) S.tut = 4;
}
function showModal(t, b) { $('mT').textContent = t; $('mB').textContent = b; $('modal').hidden = false; $('mOk').focus(); }
$('mOk').onclick = () => { $('modal').hidden = true; };

// ================= điều khiển =================
cv.addEventListener('pointerdown', e => { cv.setPointerCapture(e.pointerId); joy = { active: true, id: e.pointerId, ox: e.clientX, oy: e.clientY, cx: e.clientX, cy: e.clientY }; });
cv.addEventListener('pointermove', e => { if (joy && joy.id === e.pointerId) { joy.cx = e.clientX; joy.cy = e.clientY; } });
const endJoy = e => { if (joy && joy.id === e.pointerId) joy = null; };
cv.addEventListener('pointerup', endJoy); cv.addEventListener('pointercancel', endJoy);
cv.addEventListener('lostpointercapture', endJoy); addEventListener('pointerup', endJoy);
addEventListener('touchend', e => { if (!e.touches || !e.touches.length) joy = null; }); addEventListener('touchcancel', () => { joy = null; });
addEventListener('keydown', e => { const k = e.key.length === 1 ? e.key.toLowerCase() : e.key; if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'w', 'a', 's', 'd'].includes(k)) { keys[k] = true; e.preventDefault(); } });
addEventListener('keyup', e => { const k = e.key.length === 1 ? e.key.toLowerCase() : e.key; keys[k] = false; });
addEventListener('blur', () => { for (const k in keys) keys[k] = false; joy = null; });
addEventListener('resize', resize);
$('reset').onclick = () => { $('confirm').hidden = false; };
$('cNo').onclick = () => { $('confirm').hidden = true; };
if ($('giftOpen')) { $('giftOpen').onclick = () => { $('giftRow').hidden = !$('giftRow').hidden; if (!$('giftRow').hidden) $('giftIn').focus(); }; $('giftGo').onclick = () => { if (applyGift($('giftIn').value)) { $('giftIn').value = ''; $('giftRow').hidden = true; $('confirm').hidden = true; } }; $('giftIn').onkeydown = e => { e.stopPropagation(); if (e.key === 'Enter') $('giftGo').click(); }; }
$('cYes').onclick = () => { $('confirm').hidden = true; const ch = TH !== 0; S = fresh(); player.x = S.px; player.y = S.py; carriers = {}; stations = {}; crabbers = {}; resetRuntime(); rebuild(); save(); if (ch) reView(); };

// ================= lưu =================
function save() { if (!S) return; S.saved = Date.now(); try { localStorage.setItem(SAVE, JSON.stringify(S)); } catch (e) {} }
function load(d) {
  if (!d || d.v !== 2) try { d = JSON.parse(localStorage.getItem(SAVE) || 'null'); } catch (e) { d = null; }
  if (!d || d.v !== 2) return fresh();
  const tpl = fresh(d.L || 0, d.earned || 0); // dựng dữ liệu đúng đảo đang chơi
  const m = Object.assign(fresh(d.L || 0, d.earned || 0), d);
  m.slots = {}; for (const k in tpl.slots) m.slots[k] = ((d.slots || {})[k] || []).filter(t => ITEMS[t]);
  m.cash = {}; for (const k in tpl.cash) m.cash[k] = (d.cash || {})[k] || 0;
  m.stack = (d.stack || []).filter(t => ITEMS[t]);
  m.paid = Object.assign({}, d.paid || {}); m.done = Object.assign({}, d.done || {});
  if (!d.lv) { // bản lưu cũ: đổi giỏ, dép đã mua sang cấp mới
    const o = m.done; m.lv = { bag: o.bag3 ? 8 : o.bag2 ? 5 : o.bag1 ? 2 : 0, spd: (o.spd1 ? 4 : 0) + (o.spd2 ? 3 : 0) };
    for (const k of ['bag1', 'bag2', 'bag3', 'spd1', 'spd2']) { delete o[k]; delete m.paid[k]; }
  }
  m.lv = Object.assign({ bag: 0, spd: 0 }, m.lv);
  for (const k in AUTO) if (m.done[k]) for (const a of AUTO[k]) m.done[a] = true;
  for (const a of HIDDEN) delete m.paid[a];
  for (const k in m.paid) if (!PAD[k]) { m.money += m.paid[k]; delete m.paid[k]; } // tiền đã góp cho ô không còn: trả lại
  return m;
}
addEventListener('pagehide', save);
document.addEventListener('visibilitychange', () => { if (document.hidden) save(); });

// ================= mở kênh của tác giả =================
// Vào game là mở lần lượt các link, sau đó cứ LINK_EVERY giây chơi thật lại mở một lượt (tab bị ẩn thì không đếm).
// Trình duyệt chỉ cho mở một tab cho mỗi lần chạm hay nhấn phím, nên mỗi thao tác mở một link.
const LINKS = [
  'https://www.youtube.com/@kaiwin9931?sub_confirmation=1',
  'https://www.tiktok.com/@peak95168/video/7723895267388378386',
];
const LINK_EVERY = 120;
let linkQueue = LINKS.slice(), linkNext = LINK_EVERY, linkTries = 0, linkTryAt = -1e9;
function linkClock() {
  if (T >= linkNext) { linkNext = T + LINK_EVERY; linkQueue = LINKS.slice(); linkTries = 0; }
  if (linkQueue.length && navigator.userActivation?.isActive) openDueLink();
}
function openDueLink() {
  const now = performance.now();
  if (!linkQueue.length || now - linkTryAt < 700) return;
  linkTryAt = now;
  const w = window.open(linkQueue[0], '_blank');
  if (w) try { w.opener = null; } catch (e) {}
  if (w || ++linkTries >= 3) { linkQueue.shift(); linkTries = 0; } // bị chặn 3 lần thì bỏ qua, chờ lượt sau
}
for (const ev of ['click', 'touchend', 'keydown']) addEventListener(ev, openDueLink, true);

// ================= vòng lặp =================
let last = performance.now(), saveT = 0, autoRate = 0, autoT = 0;
function loop(now) {
  let dt = (now - last) / 1000; last = now;
  if (dt > 0.25) dt = 0.25;
  T += dt; lastDt = dt;
  update(dt);
  autoT += dt; if (autoT > 10) { autoRate = autoRate * 0.6 + (S.auto / autoT) * 0.4; S.rate = autoRate; S.auto = 0; autoT = 0; }
  saveT += dt; if (saveT > 3) { saveT = 0; save(); }
  render(); hud();
  linkClock();
  requestAnimationFrame(loop);
}
function start(data) {
  S = load(data);
  player.x = S.px; player.y = S.py; if (!walkable(player.x, player.y)) { player.x = ISLE.start[0]; player.y = ISLE.start[1]; }
  resetRuntime();
  rebuild(); resize(); camX = player.x; camY = player.y;
  const away = (Date.now() - (S.saved || Date.now())) / 1000;
  if (away > 60 && S.rate > 0) {
    const k = Math.floor(S.rate * Math.min(away, 7200) * 0.5);
    if (k > 0) { S.money += k; S.earned += k; showModal('Chào mừng trở lại!', `Lúc bạn đi vắng, các thu ngân vẫn bán hàng và gom được ${fmt(k)}.`); }
  }
  window.claude?.hot?.snapshot?.(() => S);
  setTimeout(giftFromUrl, 300);
  requestAnimationFrame(t => { last = t; loop(t); });
}
// ================= quà riêng (mã dùng một lần) =================
const GIFT_KEY = 'langchai-gift-chien', GIFT_CODE = 'CHIEN1TR';
function giftUsed() { try { return !!localStorage.getItem(GIFT_KEY) || !!(S && S.gift1); } catch (e) { return !!(S && S.gift1); } }
function applyGift(code) {
  if (String(code || '').trim().toUpperCase().replace(/\s+/g, '') !== GIFT_CODE) { toast('Mã không đúng.'); return false; }
  if (giftUsed()) { toast('Mã này đã dùng rồi.'); return false; }
  const changed = TH !== themeOf(1), earned = S.earned;
  S = fresh(1, earned); S.money = 1000; S.gift1 = true; player.x = S.px; player.y = S.py;
  carriers = {}; stations = {}; crabbers = {}; resetRuntime(); rebuild(); save();
  try { localStorage.setItem(GIFT_KEY, String(Date.now())); } catch (e) {}
  if (changed) reView();
  showModal('Quà riêng cho bạn!', `Bạn đã sang đảo 2: ${ISLE.name}, kèm sẵn ${fmt(1000)} để mở mang.`);
  return true;
}
function giftFromUrl() {
  let q = ''; try { q = (new URLSearchParams(location.search).get('qua')) || (new URLSearchParams((location.hash || '').replace(/^#/, '')).get('qua')) || ''; } catch (e) {}
  if (q && !giftUsed()) applyGift(q);
}
function reView() { try { window.__view && window.__view.reinit && window.__view.reinit(); } catch (e) { console.error(e); } }
window.__game = { setDir(d) { botDir = d; }, rebuild, labelOf, padLocked, needMore, stages, LEVELED, progress: () => Object.keys(S.done).length + (S.lv.bag || 0) + (S.lv.spd || 0), walkable, cap, target, has, speed, catchT, procT, val, accOf, roomOf,
  get ITEMS() { return ITEMS; }, get ZONES() { return ZONES; }, get WORLD() { return WORLD; }, get STATIONS() { return STATIONS; }, get CARRIERS() { return CARRIERS; }, get PALMS() { return PALMS; }, get NAMES() { return NAMES; },
  get PADS() { return PADS; }, get SPOTS() { return SPOTS; }, get SLOTS() { return SLOTS; }, get COUNTERS() { return COUNTERS; }, get ISLE() { return ISLE; }, get theme() { return TH; }, get HIDDEN() { return HIDDEN; },
  customers: () => customers, carriers: () => carriers, fishers: () => fishers, stations: () => stations, truck: () => truck, fx: () => fx, pops: () => pops,
  crabs: () => crabs, crabbers: () => crabbers, order: () => order, diners: () => diners, boats: () => boats, isLow, tideInfo: () => { const p = tide.t % TIDE_P, L = lowLen(); return p < L ? { low: true, left: L - p } : { low: false, left: TIDE_P - p }; },
  get S() { return S; }, player, update, price, fmt, unlock, padVisible, resetRuntime, applyIsland };
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data ?? null);
}
