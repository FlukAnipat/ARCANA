import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ARCANA — ไพ่ใบที่ใช่ อาจกำลังรออยู่",
  description: "ลองเปิดไพ่ดูเรื่องความรัก ชีวิต งาน และอนาคต แบบเป็นกันเอง ไม่ต้องสมัครสมาชิก",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return <html lang="th"><body>{children}</body></html>;
}
