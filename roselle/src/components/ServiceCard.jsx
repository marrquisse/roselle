import React from "react";
import PlaceholderImage from "./PlaceholderImage.jsx";

export default function ServiceCard({ seed, title, text, buttonLabel, to }) {
  return (
    <article className="relative flex flex-col rounded-xl2 bg-white p-7 pt-[120px] text-center shadow-soft sm:pt-[130px]">
      <div className="absolute left-0 right-0 top-[-100px] mx-auto sm:top-[-110px]">
        <PlaceholderImage
          seed={seed}
          label={title}
          className="mx-auto h-[200px] w-[200px] rounded-full shadow-lg sm:h-[220px] sm:w-[220px]"
        />
      </div>

      <h3 className="text-xl text-brown-400">{title}</h3>
      <p className="mb-6 flex-grow text-brown-700">{text}</p>

      <a
        href={to}
        className="focus-ring mt-auto inline-block self-center rounded-full bg-gradient-to-r from-rose to-rose-light px-8 py-3 font-bold uppercase text-white shadow-lg shadow-rose/30 transition-transform hover:-translate-y-0.5 hover:shadow-xl"
      >
        {buttonLabel}
      </a>
    </article>
  );
}