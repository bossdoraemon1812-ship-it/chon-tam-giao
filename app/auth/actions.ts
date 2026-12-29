"use server";
import { redirect } from "next/navigation";
import { headers, cookies } from "next/headers";
import { createClient } from "@/lib/supabase/server";

function authUrl(path: string, messageType: "error" | "success", message: string) {
  const params = new URLSearchParams({ [messageType]: message });
  return path + "?" + params.toString();
}

async function logByteStringDiagnostics() {
  const issues: string[] = [];
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
  const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? "";
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";
  const inspectEnv = (label: string, value: string) => {
    const invalid: string[] = [];
    for (let i = 0; i < value.length; i++) {
      const code = value.charCodeAt(i);
      if (code > 255) invalid.push(`index:${i} code:${code}`);
    }
    console.error("SUPABASE ENV CHECK:", JSON.stringify({
      variable: label,
      present: value.length > 0,
      length: value.length,
      nonByteStringCharacters: invalid,
    }));
  };
  inspectEnv("NEXT_PUBLIC_SUPABASE_URL", supabaseUrl);
  inspectEnv("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY", publishableKey);
  inspectEnv("NEXT_PUBLIC_SUPABASE_ANON_KEY", anonKey);
  try {
    const requestHeaders = await headers();
    for (const [name, value] of requestHeaders.entries()) {
      for (let i = 0; i < value.length; i++) {
        const code = value.charCodeAt(i);
        if (code > 255) {
          issues.push(`header:${name} index:${i} code:${code}`);
          break;
        }
      }
    }
  } catch (error) {
    console.error("Header diagnostic failed:", error instanceof Error ? error.message : String(error));
  }

  try {
    const cookieStore = await cookies();
    for (const cookie of cookieStore.getAll()) {
      for (let i = 0; i < cookie.value.length; i++) {
        const code = cookie.value.charCodeAt(i);
        if (code > 255) {
          issues.push(`cookie:${cookie.name} index:${i} code:${code}`);
          break;
        }
      }
    }
  } catch (error) {
    console.error("Cookie diagnostic failed:", error instanceof Error ? error.message : String(error));
  }

  console.error("SIGNUP BYTE STRING DIAGNOSTIC:", issues.length ? issues.join("; ") : "No non-ByteString characters found in request headers/cookies.");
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

  const siteUrl = "https://chon-tam-giao.vercel.app";
  let signupError: { message: string } | null = null;
  try {
    const supabase = await createClient();
    const result = await supabase.auth.signUp({
      email,
      password,
      options: { data: { display_name: name }, emailRedirectTo: siteUrl + "/auth/callback" },
    });
    signupError = result.error;
  } catch (error) {
    await logByteStringDiagnostics();
    console.error("Supabase sign-up exception:", error instanceof Error ? error.stack : String(error));
    redirect(authUrl("/dang-ky", "error", "Chưa thể tạo tài khoản. Đã ghi log chẩn đoán để tìm nguyên nhân."));
  }

  if (signupError) {
    await logByteStringDiagnostics();
    const details = signupError as Error & { status?: number; code?: string; name?: string };
    console.error("SUPABASE SIGNUP ERROR DETAILS:", JSON.stringify({
      name: details.name ?? null,
      message: details.message,
      status: details.status ?? null,
      code: details.code ?? null,
      stack: details.stack ?? null,
    }));
    redirect(authUrl("/dang-ky", "error", "Supabase: " + signupError.message));
  }
  redirect(authUrl("/dang-ky", "success", "Hãy kiểm tra email để xác minh tài khoản."));
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/");
}
