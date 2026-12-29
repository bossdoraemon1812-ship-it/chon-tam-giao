"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function signIn(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  if (!email || !password) redirect("/dang-nhap?error=Vui lòng nhập email và mật khẩu.");

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) redirect("/dang-nhap?error=Thông tin đăng nhập chưa chính xác hoặc tài khoản chưa xác minh.");
  redirect("/tai-khoan");
}

export async function signUp(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  if (!name || !email || password.length < 8) redirect("/dang-ky?error=Vui lòng nhập đủ thông tin; mật khẩu cần ít nhất 8 ký tự.");

  const supabase = await createClient();
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const { error } = await supabase.auth.signUp({
    email, password,
    options: {
      data: { display_name: name },
      emailRedirectTo: `${siteUrl}/auth/callback`,
    },
  });
  if (error) redirect("/dang-ky?error=Không thể tạo tài khoản. Hãy kiểm tra email hoặc thử lại.");
  redirect("/dang-ky?success=Hãy kiểm tra email để xác minh tài khoản.");
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/");
}