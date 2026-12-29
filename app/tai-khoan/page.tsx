import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { signOut } from "@/app/auth/actions";

export default async function AccountPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/dang-nhap");
  const displayName = user.user_metadata?.display_name || user.email || "Thành viên";

  return <main className="authwrap"><section className="authcard">
    <Link className="brand" href="/">CHỐN TÂM GIAO</Link><h1>Xin chào, {displayName}</h1>
    <p>Tài khoản đã đăng nhập: <strong>{user.email}</strong></p>
    <div className="notice">Phiên đăng nhập được xác minh ở máy chủ. Các không gian thành viên sẽ được phát triển tiếp trong những bước sau.</div>
    <form action={signOut}><button className="btn secondary full" type="submit">Đăng xuất</button></form>
    <p className="small"><Link className="textlink" href="/">← Về trang chủ</Link></p>
  </section></main>;
}