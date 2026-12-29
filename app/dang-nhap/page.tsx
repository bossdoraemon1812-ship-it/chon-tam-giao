import Link from "next/link";
import { signIn } from "@/app/auth/actions";

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const params = await searchParams;
  return <main className="authwrap"><section className="authcard">
    <Link className="brand" href="/">CHỐN TÂM GIAO</Link><h1>Chào mừng trở về</h1><p>Đăng nhập để tiếp tục hành trình học hỏi và thực hành.</p>
    {params.error && <div className="notice error">{params.error}</div>}
    <form action={signIn}>
      <div className="field"><label htmlFor="email">Địa chỉ email</label><input id="email" name="email" type="email" autoComplete="email" required /></div>
      <div className="field"><label htmlFor="password">Mật khẩu</label><input id="password" name="password" type="password" autoComplete="current-password" required /></div>
      <button className="btn full" type="submit">Đăng nhập</button>
    </form>
    <p className="small">Chưa có tài khoản? <Link className="textlink" href="/dang-ky">Đăng ký thành viên</Link></p>
    <p className="small"><Link className="textlink" href="/">← Trở về trang chủ</Link></p>
  </section></main>;
}