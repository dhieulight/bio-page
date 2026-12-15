# Hướng dẫn đưa trang Bio lên mạng (Miễn phí & Lâu dài)

Thư mục `bio-page` này là web tĩnh (chỉ gồm HTML/CSS/JS), nên bạn có thể up lên mạng miễn phí, dùng lâu dài và ai cũng vào xem được bằng link `https://...`.

Trước khi up, bạn mở file `config.js` để điền tên, mô tả, ảnh đại diện và gắn các link của bạn vào.

---

## Cách 1: GitHub Pages (Khuyên dùng — Bền vững & Dễ sửa link trực tiếp trên web)

1. Tạo tài khoản miễn phí tại [github.com](https://github.com).
2. Tạo một Repository mới (chọn **Public**), ví dụ đặt tên là `bio` (hoặc `username.github.io`).
3. Bấm **uploading an existing file**, kéo toàn bộ 4 file (`index.html`, `style.css`, `config.js`, `app.js`) thả vào rồi bấm **Commit changes**.
4. Vào mục **Settings** → **Pages** → ở phần **Branch**, chọn `main` và `/ (root)` → bấm **Save**.
5. Chờ khoảng 1–2 phút, GitHub sẽ cấp cho bạn link công khai dạng:
   `https://ten-tai-khoan.github.io/bio/`
6. **Sau này muốn thêm/sửa link**: chỉ cần mở file `config.js` ngay trên web GitHub, bấm biểu tượng cây bút (Edit), sửa link rồi bấm **Commit changes** — web tự cập nhật sau ~30 giây!

---

## Cách 2: Netlify Drop (Nhanh nhất — Kéo thả là có link ngay)

1. Vào [app.netlify.com/drop](https://app.netlify.com/drop) (đăng nhập miễn phí).
2. Kéo **cả thư mục `bio-page`** thả vào trang web.
3. Sau vài giây bạn sẽ có ngay link công khai dạng `https://ten-ngau-nhien.netlify.app` (có thể vào **Site configuration → Change site name** để đổi thành tên bạn thích).

---

## Cách 3: Cloudflare Pages (Tốc độ rất nhanh ở Việt Nam)

1. Đăng nhập [dash.cloudflare.com](https://dash.cloudflare.com) → chọn **Workers & Pages** → **Create** → **Pages** → **Upload assets**.
2. Đặt tên project (ví dụ `my-bio`), kéo thả thư mục `bio-page` vào rồi bấm **Deploy site**.
3. Bạn sẽ nhận được link vĩnh viễn dạng `https://my-bio.pages.dev`.
