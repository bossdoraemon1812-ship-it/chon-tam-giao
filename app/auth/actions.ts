"use server";
import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { createClient } from "@/lib/supabase/server";

function authUrl(path: string, messageType: "error" | "success", message: string) {
  const params = new URLSearchParams({ [messageType]: message });
  return path + "?" + params.toString();
}

export async function signIn(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  if (!email || !password) redirect(authUrl("/dang-nhap", "error", "Vui lòng nhập email và mật khẩu."));
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) redirect(authUrl("/dang-nhap", "error", "Thông tin đăng nhập chưa chính xác hoặc tài khoản chưa xác minh."));
  redirect("/tai-khoan");
}

export async function signUp(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  if (!name || !email || password.length < 8) redirect(authUrl("/dang-ky", "error", "Vui lòng nhập đủ thông tin; mật khẩu cần ít nhất 8 ký tự."));

  const headerStore = await headers();
  const host = headerStore.get("x-forwarded-host") || headerStore.get("host");
  const protocol = headerStore.get("x-forwarded-proto") || "https";
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || (host ? protocol + "://" + host : "http://localhost:3000");

  const supabase = await createClient();
  let signupError: { message: string } | null = null;
  try {
    const result = await supabase.auth.signUp({
      email, password,
      options: { data: { display_name: name }, emailRedirectTo: siteUrl + "/auth/callback" },
    });
    signupError = result.error;
  } catch (error) {
    console.error("Supabase sign-up failed:", error);
    redirect(authUrl("/dang-ky", "error", "Chưa thể tạo tài khoản lúc này. Vui lòng thử lại sau."));
  }
  if (signupError) {
    console.error("Supabase sign-up returned an error:", signupError.message);
    redirect(authUrl("/dang-ky", "error", "Không thể tạo tài khoản. Hãy kiểm tra email hoặc thử lại."));
  }
  redirect(authUrl("/dang-ky", "success", "Hãy kiểm tra email để xác minh tài khoản."));
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/");
}