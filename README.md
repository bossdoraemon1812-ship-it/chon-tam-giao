# CHỐN TÂM GIAO

Website cộng đồng tu học và sẻ chia, xây dựng bằng Next.js, TypeScript và Supabase.

## Chức năng trong bản khởi đầu
- Trang chủ tiếng Việt, responsive cho điện thoại và máy tính.
- Đăng ký thành viên bằng email và mật khẩu.
- Xác minh email qua liên kết gửi từ Supabase.
- Đăng nhập, xác minh phiên ở máy chủ và đăng xuất.
- Quản lý phiên bằng cookie thông qua `@supabase/ssr`.

## Chạy trên máy
1. Cài Node.js 20 trở lên.
2. Sao chép `.env.example` thành `.env.local`.
3. Điền Project URL, publishable/anon key và URL website trong Supabase Dashboard → Project Settings → API.
4. Trong Supabase Dashboard → Authentication → URL Configuration, đặt Site URL và thêm Redirect URL `http://localhost:3000/auth/callback` cùng URL production tương ứng.
5. Bật xác minh email trong Authentication → Providers → Email.
6. Chạy:

```bash
npm install
npm run dev
```

Mở http://localhost:3000.

## Bảo mật
- Không commit `.env.local`, mật khẩu hoặc token.
- Chỉ dùng publishable/anon key ở trình duyệt; quyền truy cập dữ liệu phải được bảo vệ bằng Row Level Security (RLS).
- Không bao giờ đưa service role key vào biến `NEXT_PUBLIC_*` hoặc mã chạy trên trình duyệt.
- Xác minh người dùng bằng `supabase.auth.getUser()` ở máy chủ; không dùng dữ liệu session phía client làm căn cứ phân quyền.
- Token phiên được thư viện Supabase SSR quản lý qua cookie; cấu hình HTTPS ở môi trường production.

## Cấu trúc chính
- `app/`: giao diện, callback và Server Actions.
- `lib/supabase/`: Supabase browser/server clients và cập nhật session.
- `middleware.ts`: làm mới cookie phiên khi điều hướng.

## Trạng thái
Đây là nền tảng MVP. Chưa có cộng đồng bài viết, thư viện nội dung, ĐẠO TRÍ AI, phân quyền quản trị hay hệ thống kiểm duyệt. Những phần này sẽ được bổ sung sau khi cấu hình Supabase và kiểm thử đăng nhập thành công.
