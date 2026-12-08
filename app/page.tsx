import Link from "next/link";
import { Navbar } from "@/components/Navbar";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-[linear-gradient(135deg,#5b97e6_0%,#7acdf1_50%,#ffffff_100%)] font-['Segoe_UI',Tahoma,Geneva,Verdana,sans-serif] text-slate-800">
      <Navbar activePath="/" />

      <main className="flex flex-1 items-center justify-center px-5 py-8">
        <section className="w-full max-w-[960px] animate-[fadeUp_0.35s_ease] rounded-[20px] bg-white px-5 py-7 text-center shadow-[0_20px_40px_rgba(15,23,42,0.14)] sm:px-9 sm:py-10">
          <span className="mb-4 inline-block rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1.5 text-[13px] font-semibold text-blue-700">
            เว็บไซต์รวมผลงาน • 5 หน้า
          </span>
          <h1 className="mb-3 text-[24px] font-bold text-slate-900 sm:text-[30px]">
            ยินดีต้อนรับสู่เว็บไซต์
          </h1>
          <p className="mx-auto mb-8 max-w-[560px] text-[15px] leading-[1.65] text-slate-500">
            เลือกหน้าที่ต้องการเยี่ยมชมได้จากเมนูด้านบนหรือการ์ดด้านล่าง
            ทั้งหน้าพอร์ตโฟลิโอ แบบฟอร์มติดต่อ และหน้าตัวอย่าง Button Component
          </p>

          <div className="grid grid-cols-1 gap-5 text-left md:grid-cols-3">
            <Link
              href="/portfolio"
              className="group flex flex-col rounded-[14px] border-[1.5px] border-slate-200 bg-slate-50 p-6 text-inherit no-underline transition-all duration-200 hover:-translate-y-1 hover:border-blue-500 hover:bg-white hover:shadow-[0_12px_24px_rgba(37,99,235,0.14)]"
            >
              <div className="mb-2.5 flex items-center justify-between">
                <h2 className="m-0 text-[20px] font-bold text-slate-900">
                  Portfolio
                </h2>
                <span
                  className="text-[18px] text-blue-600 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                >
                  →
                </span>
              </div>
              <p className="mb-5 flex-1 text-[14px] leading-[1.6] text-slate-600">
                ดูประวัติส่วนตัว ทักษะ ประสบการณ์ทำงาน และการศึกษาของ Phuwaret
                Phattarapakorn
              </p>
              <span className="inline-block text-[14px] font-semibold text-blue-600">
                เปิดหน้า Portfolio
              </span>
            </Link>

            <Link
              href="/contact"
              className="group flex flex-col rounded-[14px] border-[1.5px] border-slate-200 bg-slate-50 p-6 text-inherit no-underline transition-all duration-200 hover:-translate-y-1 hover:border-blue-500 hover:bg-white hover:shadow-[0_12px_24px_rgba(37,99,235,0.14)]"
            >
              <div className="mb-2.5 flex items-center justify-between">
                <h2 className="m-0 text-[20px] font-bold text-slate-900">
                  Contact Form
                </h2>
                <span
                  className="text-[18px] text-blue-600 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                >
                  →
                </span>
              </div>
              <p className="mb-5 flex-1 text-[14px] leading-[1.6] text-slate-600">
                กรอกแบบฟอร์มข้อมูลส่วนตัว
              </p>
              <span className="inline-block text-[14px] font-semibold text-blue-600">
                เปิดหน้า Contact
              </span>
            </Link>

            <Link
              href="/button-component"
              className="group flex flex-col rounded-[14px] border-[1.5px] border-slate-200 bg-slate-50 p-6 text-inherit no-underline transition-all duration-200 hover:-translate-y-1 hover:border-blue-500 hover:bg-white hover:shadow-[0_12px_24px_rgba(37,99,235,0.14)]"
            >
              <div className="mb-2.5 flex items-center justify-between">
                <h2 className="m-0 text-[20px] font-bold text-slate-900">
                  Button Component
                </h2>
                <span
                  className="text-[18px] text-blue-600 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                >
                  →
                </span>
              </div>
              <p className="mb-5 flex-1 text-[14px] leading-[1.6] text-slate-600">
                ดูตัวอย่างปุ่มทั้ง 4 อัตลักษณ์ ได้แก่ default, outline, ghost และ
                error
              </p>
              <span className="inline-block text-[14px] font-semibold text-blue-600">
                เปิดหน้า Button Component 
              </span>
            </Link>
           <Link
              href="/customers"
              className="group flex flex-col rounded-[14px] border-[1.5px] border-slate-200 bg-slate-50 p-6 text-inherit no-underline transition-all duration-200 hover:-translate-y-1 hover:border-blue-500 hover:bg-white hover:shadow-[0_12px_24px_rgba(37,99,235,0.14)]"
            >
              <div className="mb-2.5 flex items-center justify-between">
                <h2 className="m-0 text-[20px] font-bold text-slate-900">
                  customers
                </h2>
                <span
                  className="text-[18px] text-blue-600 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                >
                  →
                </span>
              </div>
              <p className="mb-5 flex-1 text-[14px] leading-[1.6] text-slate-600">
                ดูตัวอย่าง server side rendering และ client side rendering ของหน้าแสดงข้อมูลลูกค้า
              </p>
              <span className="inline-block text-[14px] font-semibold text-blue-600">
                เปิดหน้า customers
              </span>
            </Link>
          </div>
          <div className="mt-8 text-[13px] text-slate-400">
            <p>© 2024 Phuwaret Phattarapakorn. All rights reserved.</p>
          </div>     
        </section>
      </main>
    </div>
  );
}
