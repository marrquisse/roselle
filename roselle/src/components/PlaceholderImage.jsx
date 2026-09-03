import React from "react";

// Приглушені, складні кольори для імітації студійних фонів
const COLORS = [
  "#d5d7d8", // світло-сірий
  "#8a9286", // оливковий
  "#6b838c", // попелясто-блакитний
  "#b0a9a3", // теплий сіро-бежевий
  "#948b8b", // темний пудровий
];

export default function PlaceholderImage({
  label = "Rosélle",
  seed = 0,
  className = "",
  showIcon = false, // Вимкнув іконку за замовчуванням для більшого мінімалізму
}) {
  const bg = COLORS[Math.abs(seed) % COLORS.length];

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden select-none ${className}`}
      style={{ backgroundColor: bg }}
      role="img"
      aria-label={label}
    >
      {showIcon && (
        <span className="font-serif text-white/50 text-sm tracking-widest uppercase">Photo</span>
      )}
      <span className="sr-only">{label}</span>
    </div>
  );
}