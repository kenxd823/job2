"use client";

import { useRef, useState } from "react";
import type { FormEvent, KeyboardEvent } from "react";

const ALLOWED_KEYS = [
  "Backspace",
  "Delete",
  "Tab",
  "Escape",
  "Enter",
  "ArrowLeft",
  "ArrowRight",
  "Home",
  "End",
];

// อนุญาตเฉพาะตัวอักษรภาษาไทย (ก-ฮ, สระ, วรรณยุกต์) ภาษาอังกฤษ และเว้นวรรค
const LETTER_CHAR_PATTERN = /^[a-zA-Z\u0E01-\u0E3A\u0E40-\u0E4E ]$/;
const NON_LETTER_PATTERN = /[^a-zA-Z\u0E01-\u0E3A\u0E40-\u0E4E ]/g;
const VALID_NAME_PATTERN = /^[a-zA-Z\u0E01-\u0E3A\u0E40-\u0E4E ]+$/;

const INPUT_CLASS =
  "w-full rounded-[10px] border-[1.5px] border-slate-300 bg-slate-50 px-3.5 py-[11px] text-[15px] text-slate-900 outline-none transition-all duration-200 placeholder:text-slate-400 hover:border-slate-400 focus:border-blue-600 focus:bg-white focus:shadow-[0_0_0_4px_rgba(37,99,235,0.15)]";

export function ContactForm() {
  const [name, setName] = useState("");
  const [lastname, setLastname] = useState("");
  const [age, setAge] = useState("");

  const isComposingRef = useRef(false);
  const nameRef = useRef<HTMLInputElement>(null);
  const lastnameRef = useRef<HTMLInputElement>(null);
  const ageRef = useRef<HTMLInputElement>(null);

  function handleLetterKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (
      ALLOWED_KEYS.includes(event.key) ||
      event.ctrlKey ||
      event.metaKey ||
      event.nativeEvent.isComposing ||
      event.key === "Process" ||
      event.key === "Unidentified"
    ) {
      return;
    }

    if (!LETTER_CHAR_PATTERN.test(event.key)) {
      event.preventDefault();
    }
  }

  function sanitizeLetters(value: string) {
    return value.replace(NON_LETTER_PATTERN, "");
  }

  function handleAgeKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (ALLOWED_KEYS.includes(event.key) || event.ctrlKey || event.metaKey) {
      return;
    }

    if (!/^[0-9]$/.test(event.key)) {
      event.preventDefault();
      return;
    }

    const input = event.currentTarget;
    const hasSelection = input.selectionStart !== input.selectionEnd;
    if (input.value.length >= 3 && !hasSelection) {
      event.preventDefault();
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedName = name.trim();
    const trimmedLastname = lastname.trim();
    const trimmedAge = age.trim();
    const numericAge = Number(trimmedAge);

    if (!trimmedName || !VALID_NAME_PATTERN.test(trimmedName)) {
      alert("กรุณากรอกชื่อเป็นตัวอักษรเท่านั้น");
      nameRef.current?.focus();
      return;
    }

    if (!trimmedLastname || !VALID_NAME_PATTERN.test(trimmedLastname)) {
      alert("กรุณากรอกนามสกุลเป็นตัวอักษรเท่านั้น");
      lastnameRef.current?.focus();
      return;
    }

    if (!/^\d{1,3}$/.test(trimmedAge) || numericAge < 0 || numericAge > 150) {
      alert("กรุณากรอกอายุเป็นตัวเลข 0 - 150 (ไม่เกิน 3 หลัก)");
      ageRef.current?.focus();
      return;
    }

    alert(
      `ข้อมูลที่กรอก\nชื่อ: ${trimmedName}\nนามสกุล: ${trimmedLastname}\nอายุ: ${numericAge} ปี`
    );
  }

  return (
    <form id="userForm" onSubmit={handleSubmit}>
      <div className="mb-[18px]">
        <label
          htmlFor="name"
          className="mb-1.5 block text-[14px] font-semibold text-slate-700"
        >
          ชื่อ:
        </label>
        <input
          ref={nameRef}
          type="text"
          id="name"
          name="name"
          className={INPUT_CLASS}
          placeholder="กรอกชื่อ"
          value={name}
          onKeyDown={handleLetterKeyDown}
          onCompositionStart={() => {
            isComposingRef.current = true;
          }}
          onCompositionEnd={(e) => {
            isComposingRef.current = false;
            setName(sanitizeLetters(e.currentTarget.value));
          }}
          onChange={(e) => {
            const val = e.target.value;
            setName(isComposingRef.current ? val : sanitizeLetters(val));
          }}
          required
        />
      </div>

      <div className="mb-[18px]">
        <label
          htmlFor="lastname"
          className="mb-1.5 block text-[14px] font-semibold text-slate-700"
        >
          นามสกุล:
        </label>
        <input
          ref={lastnameRef}
          type="text"
          id="lastname"
          name="lastname"
          className={INPUT_CLASS}
          placeholder="กรอกนามสกุล"
          value={lastname}
          onKeyDown={handleLetterKeyDown}
          onCompositionStart={() => {
            isComposingRef.current = true;
          }}
          onCompositionEnd={(e) => {
            isComposingRef.current = false;
            setLastname(sanitizeLetters(e.currentTarget.value));
          }}
          onChange={(e) => {
            const val = e.target.value;
            setLastname(isComposingRef.current ? val : sanitizeLetters(val));
          }}
          required
        />
      </div>

      <div className="mb-[18px]">
        <label
          htmlFor="age"
          className="mb-1.5 block text-[14px] font-semibold text-slate-700"
        >
          อายุ:
        </label>
        <input
          ref={ageRef}
          type="text"
          id="age"
          name="age"
          className={INPUT_CLASS}
          inputMode="numeric"
          maxLength={3}
          pattern="[0-9]{1,3}"
          placeholder="กรอกอายุ"
          value={age}
          onKeyDown={handleAgeKeyDown}
          onChange={(e) => {
            setAge(e.target.value.replace(/\D/g, "").slice(0, 3));
          }}
          required
        />
      </div>

      <button
        type="submit"
        className="mt-1.5 w-full cursor-pointer rounded-[10px] border-none bg-[linear-gradient(135deg,#2563eb_0%,#1d4ed8_100%)] p-3 text-[16px] font-semibold text-white shadow-[0_6px_14px_rgba(37,99,235,0.28)] transition-all duration-200 hover:-translate-y-px hover:brightness-106 hover:shadow-[0_10px_18px_rgba(37,99,235,0.34)] active:translate-y-0 active:shadow-[0_4px_10px_rgba(37,99,235,0.25)]"
      >
        ส่งข้อมูล
      </button>
    </form>
  );
}
