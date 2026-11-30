import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { ButtonShowcase } from "./ButtonShowcase";

export const metadata: Metadata = {
  title: "Button Component",
  description:
    "ตัวอย่าง Button Component แบ่งออกเป็น 4 อัตลักษณ์ ได้แก่ default, outline, ghost และ error",
};

export default function ButtonComponentPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[linear-gradient(135deg,#5b97e6_0%,#7acdf1_50%,#ffffff_100%)] font-['Segoe_UI',Tahoma,Geneva,Verdana,sans-serif] text-slate-800">
      <Navbar activePath="/button-component" />

      <main className="flex flex-1 items-center justify-center px-5 py-9">
        <section className="w-full max-w-[820px] animate-[fadeUp_0.35s_ease] rounded-[20px] bg-white px-5 py-7 text-center shadow-[0_20px_40px_rgba(15,23,42,0.14)] sm:px-9 sm:py-10">
          <span className="mb-4 inline-block rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1.5 text-[13px] font-semibold text-blue-700">
            Button Component • 4 Variants
          </span>
          <h1 className="mb-3 text-[24px] font-bold text-slate-900 sm:text-[30px]">
            Button Component
          </h1>
          <p className="mx-auto mb-8 max-w-[600px] text-[15px] leading-[1.65] text-slate-500">
            ตัวอย่าง Button Component แบ่งออกเป็น 4 อัตลักษณ์ ได้แก่{" "}
            <strong>default</strong>, <strong>outline</strong>,{" "}
            <strong>ghost</strong> และ <strong>error</strong>
          </p>

          <ButtonShowcase />
        </section>
      </main>
    </div>
  );
}
