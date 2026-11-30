"use client";

import { useState } from "react";
import Button, {
  BUTTON_VARIANTS,
  type ButtonVariant,
} from "@/components/Button";

const VARIANT_ENTRIES = Object.entries(BUTTON_VARIANTS) as [
  ButtonVariant,
  { label: string; description: string },
][];

export function ButtonShowcase() {
  const [selectedVariant, setSelectedVariant] = useState<ButtonVariant | null>(
    null
  );

  const previewVariant: ButtonVariant = selectedVariant ?? "default";
  const previewLabel = selectedVariant
    ? BUTTON_VARIANTS[selectedVariant].label
    : "Button";

  return (
    <>
      <div
        className="mb-7 grid grid-cols-1 gap-[18px] sm:grid-cols-2"
        aria-label="รายการปุ่มทั้ง 4 แบบ"
      >
        {VARIANT_ENTRIES.map(([variant, config]) => {
          const isActive = selectedVariant === variant;
          const activeClasses = isActive
            ? variant === "error"
              ? "border-red-600 bg-white shadow-[0_10px_24px_rgba(220,38,38,0.12)]"
              : "border-blue-600 bg-white shadow-[0_10px_24px_rgba(37,99,235,0.12)]"
            : "border-slate-200 bg-slate-50 hover:border-slate-300 hover:bg-white hover:shadow-[0_10px_24px_rgba(15,23,42,0.06)]";

          return (
            <div
              key={variant}
              data-variant={variant}
              className={`flex flex-col items-center justify-between gap-3.5 rounded-[14px] border-[1.5px] px-5 py-6 transition-all duration-200 ${activeClasses}`}
            >
              <div className="flex flex-col items-center gap-1">
                <span className="rounded-full bg-slate-200 px-2.5 py-[3px] font-[Consolas,'Courier_New',monospace] text-[13px] font-bold text-slate-900">
                  {variant}
                </span>
                <span className="text-[13px] text-slate-500">
                  {config.description}
                </span>
              </div>

              <Button
                variant={variant}
                onClick={() => setSelectedVariant(variant)}
              >
                {config.label}
              </Button>
            </div>
          );
        })}
      </div>

      <div
        className="flex items-center justify-center rounded-[14px] border-[1.5px] border-dashed border-slate-300 bg-slate-50 px-5 py-[22px]"
        aria-label="ปุ่มตัวอย่าง"
      >
        <Button variant={previewVariant}>{previewLabel}</Button>
      </div>
    </>
  );
}
