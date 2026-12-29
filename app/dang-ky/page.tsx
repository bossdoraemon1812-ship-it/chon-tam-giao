import Link from "next/link";
import { signUp } from "@/app/auth/actions";

export default async function RegisterPage({ searchParams }: { searchParams: Promise<{ error?: string; success?: string }> }) {
  const params = await searchParams;
  return <main className="authwrap"><section className="authcard">
    <Link className="brand" href="/">CHỐN TÂM GIAO</Link><h1>Gia nhập cộng đồng</h1><p>Tạo tài khoản để cùng học hỏi, thực hành và sẻ chia.</p>
    {params.error && <div className="notice error">{params.error}</div>}
    {params.success && <div className="notice">{params.success}</div>}
    <form action={signUp}>
      <div className="field"><label htmlFor="name">Tên hiển thị</label><input id="name" name="name" autoComplete="name" required /></div>
      <div className="field"><label htmlFor="email">Địa chỉ email</label><input id="email" name="email" type="email" autoComplete="email" required /></div>
      <div className="field"><label htmlFor="password">Mật khẩu (ít nhất 8 ký tự)</label><input id="password" name="password" type="password" minLength={8} autoComplete="new-password" required /></div>
      <button className="btn full" type="submit">Tạo tài khoản</button>
    </form>
    <p className="small">Đã có tài khoản? <Link className="textlink" href="/dang-nhap">Đăng nhập</Link></p>
  </section></main>;
}