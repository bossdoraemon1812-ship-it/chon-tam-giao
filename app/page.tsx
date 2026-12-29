import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

export default async function Home() {
  // Supabase is optional for rendering the public landing page.
  // If its environment variables or network are unavailable, keep the
  // homepage available and treat the visitor as signed out.
  let user = null;
  try {
    const supabase = await createClient();
    const { data, error } = await supabase.auth.getUser();
    if (error) console.error("Homepage Supabase auth lookup failed:", error.message);
    user = data?.user ?? null;
  } catch (error) {
    console.error("Homepage Supabase initialization failed:", error);
  }

  return <main className="shell">
    <header className="nav">
      <Link className="brand" href="/">CHỐN TÂM GIAO</Link>
      <nav className="navlinks"><a href="#khong-gian">Không gian</a><a href="#thuc-hanh">Thực hành</a>{user ? <Link href="/tai-khoan">Tài khoản</Link> : <Link href="/dang-nhap">Đăng nhập</Link>}</nav>
    </header>
    <section className="hero">
      <div><div className="eyebrow">Một chốn trở về giữa đời thường</div><h1>Lắng tâm.<br/>Sáng trí.<br/>Sống an lành.</h1><p>Không gian tu học và sẻ chia, nơi những điều giản dị của Thiền và Tịnh được đưa vào đời sống mỗi ngày — qua hơi thở, lòng từ và sự tỉnh thức.</p><div className="actions"><Link className="btn" href={user ? "/tai-khoan" : "/dang-ky"}>{user ? "Vào không gian" : "Tham gia cộng đồng"}</Link><a className="btn secondary" href="#khong-gian">Khám phá</a></div></div>
      <div className="art" aria-label="Minh họa mặt trời trên núi"><div className="sun"/><div className="mountain back"/><div className="mountain"/></div>
    </section>
    <section className="features" id="khong-gian">
      <article className="feature"><div className="eyebrow">01 · Học hỏi</div><h3>Pháp học gần gũi</h3><p>Chia sẻ lời Phật dạy và kiến thức tu học bằng ngôn ngữ giản dị, có thể ứng dụng trong đời sống.</p></article>
      <article className="feature" id="thuc-hanh"><div className="eyebrow">02 · Thực hành</div><h3>Thiền trong từng việc nhỏ</h3><p>Trở về với hơi thở, nhận diện cảm xúc và nuôi dưỡng sự bình an giữa những bộn bề.</p></article>
      <article className="feature"><div className="eyebrow">03 · Kết nối</div><h3>Giao hòa thiện lành</h3><p>Một cộng đồng tôn trọng, lắng nghe và cùng nâng đỡ nhau trên hành trình chuyển hóa.</p></article>
    </section>
    <footer className="footer">CHỐN TÂM GIAO · Thiền tịnh song tu · Tu trong đời sống</footer>
  </main>;
}
