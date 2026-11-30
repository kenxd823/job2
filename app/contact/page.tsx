import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = {
  title: {
    absolute: "ติดต่อ | กรอกข้อมูลส่วนตัว",
  },
  description: "แบบฟอร์มกรอกข้อมูลส่วนตัว",
};

export default function ContactPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[linear-gradient(135deg,#5b97e6_0%,#7acdf1_50%,#ffffff_100%)] p-5 font-['Segoe_UI',Tahoma,Geneva,Verdana,sans-serif]">
      <div className="w-full max-w-[390px] animate-[fadeUp_0.35s_ease] rounded-2xl bg-white px-[30px] py-8 shadow-[0_18px_36px_rgba(15,23,42,0.18)]">
        <nav
          className="mb-5 flex items-center justify-between gap-2.5 border-b border-slate-200 pb-3.5"
          aria-label="เมนูนำทาง"
        >
          <Link
            href="/"
            className="rounded-lg bg-blue-50 px-3 py-1.5 text-[13px] font-semibold text-blue-600 no-underline transition-colors duration-200 hover:bg-blue-600 hover:text-white"
          >
            ← หน้าแรก
          </Link>
        </nav>

        <h1 className="mb-6 text-center text-[24px] font-bold tracking-[0.2px] text-slate-800 after:mx-auto after:mt-2.5 after:block after:h-[3px] after:w-12 after:rounded-full after:bg-[linear-gradient(90deg,#2563eb,#38bdf8)] after:content-['']">
          กรอกข้อมูลส่วนตัว
        </h1>
        <ContactForm />
      </div>
    </div>
  );
}
