import type { ButtonHTMLAttributes } from "react";

export type ButtonVariant = "default" | "outline" | "ghost" | "error";

export const BUTTON_VARIANTS: Record<
  ButtonVariant,
  { label: string; description: string }
> = {
  default: {
    label: "Default Button",
    description: "ปุ่มสีทึบ",
  },
  outline: {
    label: "Outline Button",
    description: "ปุ่มมีเส้นขอบ",
  },
  ghost: {
    label: "Ghost Button",
    description: "ไม่มีพื้นหลัง ไม่มีขอบ",
  },
  error: {
    label: "Error Button",
    description: "ปุ่มสีแดงสำหรับแจ้งเตือนหรือการลบ",
  },
};

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  default:
    "border-blue-600 bg-blue-600 text-white shadow-[0_6px_14px_rgba(37,99,235,0.24)] focus-visible:shadow-[0_0_0_4px_rgba(37,99,235,0.25)] enabled:hover:border-blue-700 enabled:hover:bg-blue-700 enabled:hover:shadow-[0_8px_18px_rgba(37,99,235,0.32)] enabled:active:border-blue-800 enabled:active:bg-blue-800",
  outline:
    "border-blue-600 bg-transparent text-blue-600 focus-visible:shadow-[0_0_0_4px_rgba(37,99,235,0.25)] enabled:hover:border-blue-700 enabled:hover:bg-blue-50 enabled:hover:text-blue-700 enabled:active:bg-blue-100",
  ghost:
    "border-transparent bg-transparent text-blue-600 focus-visible:shadow-[0_0_0_4px_rgba(37,99,235,0.25)] enabled:hover:bg-blue-600/10 enabled:hover:text-blue-700 enabled:active:bg-blue-600/18",
  error:
    "border-red-600 bg-red-600 text-white shadow-[0_6px_14px_rgba(220,38,38,0.24)] focus-visible:shadow-[0_0_0_4px_rgba(220,38,38,0.25)] enabled:hover:border-red-700 enabled:hover:bg-red-700 enabled:hover:shadow-[0_8px_18px_rgba(220,38,38,0.32)] enabled:active:border-red-800 enabled:active:bg-red-800",
};

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

export default function Button({
  variant = "default",
  type = "button",
  className = "",
  children,
  ...props
}: ButtonProps) {
  const variantClass = VARIANT_CLASSES[variant] ?? VARIANT_CLASSES.default;

  return (
    <button
      type={type}
      data-variant={variant}
      className={`inline-flex min-w-[156px] cursor-pointer select-none items-center justify-center gap-2 rounded-[10px] border-2 px-[22px] py-[11px] text-[15px] font-semibold leading-[1.2] transition-all duration-200 focus-visible:outline-none enabled:active:translate-y-px enabled:active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-55 disabled:shadow-none ${variantClass} ${className}`.trim()}
      {...props}
    >
      {children ?? BUTTON_VARIANTS[variant].label}
    </button>
  );
}
