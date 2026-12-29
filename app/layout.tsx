import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CHỐN TÂM GIAO",
  description: "Không gian tu học, sẻ chia và trở về với sự an tĩnh trong đời sống.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="vi"><body>{children}</body></html>;
}