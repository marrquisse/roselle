import React from "react";
import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center px-5 text-center">
      <h1 className="mb-6 font-serif text-[8rem] leading-none text-brand-dark">404</h1>
      <p className="mb-12 font-serif text-xl text-brand-muted italic">
        Здається, ця сторінка зникла. Повернімось до каталогу.
      </p>
      <Link
        to="/collection"
        className="focus-ring rounded-full bg-brand-burgundy px-10 py-4 font-serif text-sm uppercase tracking-widest text-white transition-opacity hover:opacity-90"
      >
        Дивитись колекцію
      </Link>
    </section>
  );
}