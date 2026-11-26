# Cài đặt app Phòng mạch KCB – bản độc lập (không cần tài khoản Claude)

Cần: 1 tài khoản Google (Gmail) và 1 tài khoản GitHub. Làm trên **máy tính**, khoảng 30–45 phút, chỉ làm một lần.

## Bước 1 – Tạo nơi lưu dữ liệu (Firebase)
1. Vào https://console.firebase.google.com → đăng nhập Gmail → **Create a project / Tạo dự án**, đặt tên ví dụ `phongmach-kcb`. Tắt Google Analytics (không cần) → Create.
2. Menu trái **Build → Firestore Database → Create database**
   - Location: **asia-southeast1 (Singapore)**
   - Chọn **Start in production mode** → Create.
3. Tab **Rules** của Firestore: xoá hết, dán nội dung file `firestore.rules`, **sửa danh sách email** thành email của bạn và nhân viên (chữ thường) → **Publish**.
4. Menu trái **Build → Authentication → Get started → Email/Password → Enable → Save**.
5. Tab **Users → Add user**: tạo tài khoản cho từng người (email + mật khẩu mạnh). Email phải trùng danh sách ở bước 3.
6. Tab **Settings → User actions**: bỏ chọn **Enable create (sign-up)** để người lạ không tự tạo tài khoản được.
7. Bánh răng ⚙ **Project settings → General → Your apps → biểu tượng `</>` (Web)** → đặt tên app → Register (không cần chọn Hosting) → **copy đoạn `firebaseConfig`** (từ `const firebaseConfig = {` đến `};`).

## Bước 2 – Đưa app lên mạng (GitHub Pages, miễn phí)
1. Vào https://github.com → Sign up (nếu chưa có) → nút **+ → New repository**, tên `phongmach`, chọn **Public** → Create.
2. Bấm **uploading an existing file** → kéo thả **tất cả file** trong thư mục này (index.html, icd10.json, sw.js, manifest.webmanifest, các file icon) → **Commit changes**.
   (Không cần tải lên HUONG-DAN.md và firestore.rules.)
3. **Settings → Pages → Branch: main / (root) → Save**. Chờ 1–2 phút, trang hiện địa chỉ dạng `https://TEN-GITHUB.github.io/phongmach/`.
4. Quay lại Firebase → **Authentication → Settings → Authorized domains → Add domain** → nhập `TEN-GITHUB.github.io`.

## Bước 3 – Mở app lần đầu
1. Mở địa chỉ ở bước 2.3 → app hỏi cấu hình → dán đoạn `firebaseConfig` → **Lưu và tiếp tục**.
   (Gửi đoạn này cho Claude để gắn sẵn vào app thì các máy khác không phải dán nữa.)
2. Đăng nhập bằng tài khoản đã tạo ở bước 1.5.

## Bước 4 – Chuyển dữ liệu từ app trên Claude sang
1. App cũ (trên Claude) → **Cài đặt → Sao lưu (.json)** → lưu file.
2. App mới → **Cài đặt → Khôi phục từ file sao lưu** → chọn file vừa lưu → Khôi phục.

## Bước 5 – Cài lên điện thoại Samsung / máy tính
- Điện thoại: mở địa chỉ app bằng **Chrome** → **⋮ → Cài đặt ứng dụng** (hoặc *Thêm vào màn hình chính*). App có biểu tượng riêng, mở toàn màn hình.
- Samsung Internet: **≡ → Thêm trang vào → Màn hình chờ**.
- Máy tính (Chrome/Edge): biểu tượng **Cài đặt** ở cuối thanh địa chỉ.

## Ghi chú
- Mất mạng vẫn mở và nhập được; có mạng lại sẽ tự đồng bộ.
- Gói miễn phí Firebase (Spark) đủ cho phòng mạch nhỏ: 1 GB dữ liệu, 50.000 lượt đọc và 20.000 lượt ghi mỗi ngày. App chỉ đồng bộ liên tục 62 ngày gần nhất; dữ liệu cũ hơn chỉ tải khi mở hồ sơ hoặc báo cáo.
- Cập nhật app: thay file `index.html` (và `sw.js` nếu có) trên GitHub bằng bản mới → mở app, kéo xuống tải lại.
- Đoạn `firebaseConfig` không phải mật khẩu; dữ liệu được bảo vệ bằng đăng nhập + danh sách email trong Rules. Đặt mật khẩu mạnh, mỗi người một tài khoản.
- Định kỳ vào Cài đặt → Sao lưu để giữ một bản dự phòng.
