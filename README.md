# Làng Chài Phát Tài

Game câu cá kinh doanh 3D chạy trên trình duyệt. Chạy và deploy không cần build: chỉ là 3 file tĩnh.

- `index.html`: giao diện, HUD
- `game.js`: luật chơi, lưu tiến trình bằng localStorage
- `view.js`: phần vẽ 3D (đã đóng gói sẵn thư viện, tạo ra từ `src/`, đừng sửa tay)

## Chạy thử trên máy
```
npx serve .
```

## Sửa phần vẽ 3D
Mã nguồn nằm ở `src/view.js` (cảnh vật, nhân vật) và `src/perf.js` (công cụ tối ưu). Sửa xong thì build lại:
```
cd src && npm install && npm run build
```

## Deploy Netlify
Kết nối repo GitHub này, để trống Build command, Publish directory là `.`
