import React, { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { useModal } from "../context/ModalContext.jsx";

export const COMPANY_PHONE_DISPLAY = "+380 (67) 123-45-67";
export const COMPANY_PHONE_TEL = "+380671234567";

export default function PhoneModal() {
  const { phoneModalOpen, closePhoneModal } = useModal();
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (phoneModalOpen) {
      closeBtnRef.current?.focus();
      const onKeyDown = (e) => { if (e.key === "Escape") closePhoneModal(); };
      document.addEventListener("keydown", onKeyDown);
      document.body.style.overflow = "hidden";
      return () => {
        document.removeEventListener("keydown", onKeyDown);
        document.body.style.overflow = "";
      };
    }
  }, [phoneModalOpen, closePhoneModal]);

  if (!phoneModalOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/40 backdrop-blur-sm p-5"
      onClick={(e) => { if (e.target === e.currentTarget) closePhoneModal(); }}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        className="relative w-full max-w-md bg-white p-12 text-center shadow-2xl animate-[fadeIn_0.2s_ease]"
      >
        <button
          ref={closeBtnRef}
          onClick={closePhoneModal}
          className="focus-ring absolute right-6 top-6 text-brand-muted hover:text-brand-burgundy transition-colors"
        >
          <X size={28} strokeWidth={1.5} aria-hidden="true" />
        </button>

        <h2 className="mb-4 font-serif text-3xl uppercase tracking-widest text-brand-dark">
          Зателефонуйте нам
        </h2>
        <p className="mb-10 font-serif text-brand-muted italic">
          Наш менеджер проконсультує вас з усіх питань.
        </p>

        <a
          href={`tel:${COMPANY_PHONE_TEL}`}
          className="mb-8 block font-serif text-3xl text-brand-dark hover:text-brand-burgundy transition-colors"
        >
          {COMPANY_PHONE_DISPLAY}
        </a>

        <a
          href={`tel:${COMPANY_PHONE_TEL}`}
          className="focus-ring inline-block rounded-full bg-brand-burgundy px-10 py-4 font-serif text-sm uppercase tracking-widest text-white transition-opacity hover:opacity-90"
        >
          Подзвонити зараз
        </a>
      </div>
    </div>
  );
}