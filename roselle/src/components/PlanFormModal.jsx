import React, { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { useModal } from "../context/ModalContext.jsx";

const initialForm = { name: "", phone: "", comment: "" };

export default function PlanFormModal() {
  const { planModal, closePlanModal } = useModal();
  const { open, planName } = planModal;

  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (open) {
      closeBtnRef.current?.focus();
      const onKeyDown = (e) => { if (e.key === "Escape") closePlanModal(); };
      document.addEventListener("keydown", onKeyDown);
      document.body.style.overflow = "hidden";
      return () => {
        document.removeEventListener("keydown", onKeyDown);
        document.body.style.overflow = "";
      };
    } else {
      const t = setTimeout(() => { setForm(initialForm); setSubmitted(false); }, 250);
      return () => clearTimeout(t);
    }
  }, [open, closePlanModal]);

  if (!open) return null;

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div
      className="fixed inset-0 z-[1001] flex items-center justify-center bg-black/40 backdrop-blur-sm p-5"
      onClick={(e) => { if (e.target === e.currentTarget) closePlanModal(); }}
      role="presentation"
    >
      <div role="dialog" aria-modal="true" className="relative w-full max-w-lg bg-white p-10 sm:p-14 shadow-2xl">
        <button
          ref={closeBtnRef}
          onClick={closePlanModal}
          className="focus-ring absolute right-6 top-6 text-brand-muted hover:text-brand-burgundy transition-colors"
        >
          <X size={28} strokeWidth={1.5} aria-hidden="true" />
        </button>

        {submitted ? (
          <div className="py-10 text-center">
            <h2 className="mb-4 font-serif text-3xl uppercase tracking-widest text-brand-dark">Дякуємо!</h2>
            <p className="mb-10 font-serif text-brand-dark italic">
              Заявку на план «{planName}» отримано. Ми зв'яжемось з вами найближчим часом.
            </p>
            <button
              onClick={closePlanModal}
              className="focus-ring rounded-full bg-brand-burgundy px-10 py-4 font-serif text-sm uppercase tracking-widest text-white transition-opacity hover:opacity-90"
            >
              Закрити
            </button>
          </div>
        ) : (
          <>
            <h2 className="mb-2 font-serif text-2xl uppercase tracking-widest text-brand-dark">
              Оформлення
            </h2>
            <p className="mb-10 font-serif text-brand-muted italic">
              План: {planName}
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col gap-8">
              <div>
                <input
                  type="text"
                  required
                  placeholder="Ваше ім'я"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="focus-ring w-full border-b border-gray-300 bg-transparent py-3 font-serif text-lg text-brand-dark placeholder:text-gray-400 placeholder:italic outline-none transition-colors focus:border-brand-burgundy"
                />
              </div>
              <div>
                <input
                  type="tel"
                  required
                  placeholder="Номер телефону"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="focus-ring w-full border-b border-gray-300 bg-transparent py-3 font-serif text-lg text-brand-dark placeholder:text-gray-400 placeholder:italic outline-none transition-colors focus:border-brand-burgundy"
                />
              </div>
              <div>
                <textarea
                  rows={2}
                  placeholder="Коментар (необов'язково)"
                  value={form.comment}
                  onChange={(e) => setForm({ ...form, comment: e.target.value })}
                  className="focus-ring w-full resize-none border-b border-gray-300 bg-transparent py-3 font-serif text-lg text-brand-dark placeholder:text-gray-400 placeholder:italic outline-none transition-colors focus:border-brand-burgundy"
                />
              </div>

              <button
                type="submit"
                className="focus-ring mt-4 w-full rounded-full bg-brand-burgundy px-10 py-4 font-serif text-sm uppercase tracking-widest text-white transition-opacity hover:opacity-90"
              >
                Надіслати заявку
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}