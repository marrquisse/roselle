import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

export default function CheckoutPage() {
  const { cartItems, cartTotal } = useCart();
  const [isLogin, setIsLogin] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("card"); // "card" | "apple_pay" | "cash"
  const [errors, setErrors] = useState({});

  const [form, setForm] = useState({
    name: "", phone: "", email: "", password: "", city: "", address: ""
  });

  const validate = () => {
    const nextErrors = {};
    if (form.name.trim().length < 2) nextErrors.name = "Введіть ім'я";
    if (form.phone.trim().length < 10) nextErrors.phone = "Некоректний номер";
    if (!form.email.includes("@")) nextErrors.email = "Некоректний email";
    if (isLogin && form.password.length < 6) nextErrors.password = "Мінімум 6 символів";
    if (form.city.trim() === "") nextErrors.city = "Вкажіть місто";
    if (form.address.trim() === "") nextErrors.address = "Вкажіть адресу";
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleCheckout = (e) => {
    e.preventDefault();
    if (validate()) {
      alert("Замовлення успішно оформлено! Інтеграція з бекендом у процесі...");
      // Тут буде виклик API оплати
    }
  };

  if (cartItems.length === 0) {
    return (
      <section className="flex min-h-[70vh] flex-col items-center justify-center px-5 pt-32 text-center">
        <h1 className="mb-6 font-serif text-4xl uppercase tracking-widest text-[#222222]">Оформлення замовлення</h1>
        <p className="mb-10 text-lg text-[#666666]">Ваш кошик порожній.</p>
        <Link to="/collection" className="group relative inline-flex overflow-hidden rounded-full border border-[#222222] px-10 py-4 font-serif text-sm uppercase tracking-widest text-[#222222] transition-colors hover:border-[#8b1538] hover:text-white">
          <span className="absolute bottom-0 left-0 z-0 h-0 w-full bg-[#8b1538] transition-all duration-300 ease-out group-hover:h-full"></span>
          <span className="relative z-10">До каталогу</span>
        </Link>
      </section>
    );
  }

  const inputClass = (error) => 
    `w-full border-b bg-transparent py-3 text-lg outline-none transition-colors ${error ? "border-red-500" : "border-gray-300 focus:border-[#8b1538]"}`;

  return (
    <section className="min-h-screen bg-white px-5 py-32">
      <div className="mx-auto max-w-6xl">
        <h1 className="mb-16 font-serif text-4xl uppercase tracking-widest text-[#222222]">Оформлення замовлення</h1>
        
        <div className="flex flex-col-reverse gap-16 lg:flex-row">
          
          {/* Ліва колонка: Форма */}
          <div className="w-full lg:w-2/3">
            <form onSubmit={handleCheckout} className="flex flex-col gap-16">
              
              {/* Блок 1: Контактні дані */}
              <div>
                <div className="mb-8 flex items-center justify-between border-b border-gray-200 pb-4">
                  <h2 className="font-serif text-2xl uppercase tracking-widest text-[#222222]">1. Контактні дані</h2>
                  <div className="flex gap-4 font-serif text-sm uppercase tracking-widest">
                    <button type="button" onClick={() => setIsLogin(false)} className={!isLogin ? "text-[#8b1538]" : "text-gray-400"}>Новий клієнт</button>
                    <span className="text-gray-300">|</span>
                    <button type="button" onClick={() => setIsLogin(true)} className={isLogin ? "text-[#8b1538]" : "text-gray-400"}>Я маю акаунт</button>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                  {!isLogin && (
                    <div>
                      <input type="text" placeholder="Ім'я та Прізвище" value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} className={inputClass(errors.name)} />
                      {errors.name && <span className="text-xs text-red-500">{errors.name}</span>}
                    </div>
                  )}
                  <div>
                    <input type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({...form, email: e.target.value})} className={inputClass(errors.email)} />
                    {errors.email && <span className="text-xs text-red-500">{errors.email}</span>}
                  </div>
                  {!isLogin && (
                    <div>
                      <input type="tel" placeholder="Телефон" value={form.phone} onChange={(e) => setForm({...form, phone: e.target.value})} className={inputClass(errors.phone)} />
                      {errors.phone && <span className="text-xs text-red-500">{errors.phone}</span>}
                    </div>
                  )}
                  {isLogin && (
                    <div>
                      <input type="password" placeholder="Пароль" value={form.password} onChange={(e) => setForm({...form, password: e.target.value})} className={inputClass(errors.password)} />
                      {errors.password && <span className="text-xs text-red-500">{errors.password}</span>}
                    </div>
                  )}
                </div>
              </div>

              {/* Блок 2: Доставка */}
              {!isLogin && (
                <div>
                  <h2 className="mb-8 border-b border-gray-200 pb-4 font-serif text-2xl uppercase tracking-widest text-[#222222]">2. Доставка</h2>
                  <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                    <div>
                      <input type="text" placeholder="Місто" value={form.city} onChange={(e) => setForm({...form, city: e.target.value})} className={inputClass(errors.city)} />
                      {errors.city && <span className="text-xs text-red-500">{errors.city}</span>}
                    </div>
                    <div>
                      <input type="text" placeholder="Вулиця, будинок, квартира" value={form.address} onChange={(e) => setForm({...form, address: e.target.value})} className={inputClass(errors.address)} />
                      {errors.address && <span className="text-xs text-red-500">{errors.address}</span>}
                    </div>
                  </div>
                </div>
              )}

              {/* Блок 3: Оплата */}
              <div>
                <h2 className="mb-8 border-b border-gray-200 pb-4 font-serif text-2xl uppercase tracking-widest text-[#222222]">3. Оплата</h2>
                <div className="flex flex-col gap-4 sm:flex-row">
                  <button type="button" onClick={() => setPaymentMethod("card")} className={`flex-1 border p-4 font-serif tracking-widest uppercase transition-colors ${paymentMethod === "card" ? "border-[#8b1538] text-[#8b1538]" : "border-gray-200 text-[#666666]"}`}>
                    Карткою онлайн
                  </button>
                  <button type="button" onClick={() => setPaymentMethod("apple_pay")} className={`flex-1 border p-4 font-serif tracking-widest uppercase transition-colors ${paymentMethod === "apple_pay" ? "border-black text-black" : "border-gray-200 text-[#666666]"}`}>
                    Apple Pay
                  </button>
                  <button type="button" onClick={() => setPaymentMethod("cash")} className={`flex-1 border p-4 font-serif tracking-widest uppercase transition-colors ${paymentMethod === "cash" ? "border-[#8b1538] text-[#8b1538]" : "border-gray-200 text-[#666666]"}`}>
                    При отриманні
                  </button>
                </div>
              </div>

              {/* Фінальна кнопка (змінюється залежно від методу) */}
              {paymentMethod === "apple_pay" ? (
                <button type="button" onClick={handleCheckout} className="flex w-full items-center justify-center gap-2 rounded-full bg-black py-4 font-sans text-xl text-white transition-opacity hover:opacity-90">
                  <svg viewBox="0 0 384 384" className="h-6 w-6 fill-current"><path d="M192 0c106 0 192 86 192 192S298 384 192 384 0 298 0 192 86 0 192 0zm19.6 153.6c-4.4-1.2-8.5-3.3-12.2-6.2-7.5-6.1-12.8-15.1-14.7-25.1-1.3-6.5-1-13.3.9-19.6 1.7-5.5 4.3-10.6 7.6-15 4-5.3 8.7-9.8 14.1-13.3 6-4 12.8-6.9 19.8-8.6 6.1-1.5 12.4-1.9 18.7-1.1 5.9.7 11.6 2.4 16.9 5 5 2.5 9.6 5.8 13.6 9.8 4 3.9 7.4 8.5 10 13.5 2.7 5.2 4.6 10.9 5.5 16.7 1 6.5.9 13.2-.4 19.6-1.5 6.4-4.2 12.4-8 17.6-3.8 5.4-8.6 10-14 13.7-5.8 4-12.4 6.9-19.4 8.4-6.3 1.4-12.9 1.6-19.4.5-6.2-.9-12.2-3-17.6-6-4.6-2.5-8.8-5.7-12.4-9.5-3.6-3.8-6.5-8.2-8.7-13zm52.7 34.6c11.7-7.9 20.3-20.1 23.9-33.8 2-7.7 2.1-15.7.5-23.4-1.9-8.4-5.5-16.2-10.6-23-4.8-6.3-10.7-11.7-17.3-16.1-8-5.2-17.1-8.7-26.6-10.1-8.5-1.2-17.3-.8-25.8 1.1-7.8 1.8-15.2 4.9-22 9.2-6 3.7-11.4 8.3-16.1 13.5-5 5.5-9.1 11.7-12.3 18.4-3.5 7.4-5.6 15.3-6 23.4-.4 8.7.6 17.5 3 25.9 2.5 8.3 6.6 16 12 22.8 5.6 7 12.4 12.9 20 17.4 8 4.8 16.8 8.1 26.1 9.6 8.5 1.4 17.3 1.2 25.8-.4 8-1.5 15.7-4.4 22.7-8.5 6.4-3.8 12.2-8.6 17.2-14.1 4.7-5.1 8.7-10.8 11.7-17.1 3.5-7.5 5.7-15.6 6.3-23.9.5-8.5-.2-17.2-2.3-25.5-2.2-8.4-6.1-16.3-11.2-23.4-5-6.8-11.1-12.7-18-17.3zm-79.3 124.9c-8.9.2-17.8-1-26.4-3.5-9.2-2.7-17.9-6.9-25.8-12.5-7.4-5.2-13.8-11.6-18.9-18.9-5-7.3-8.8-15.4-11-24-2.5-9.3-3.2-19-2-28.5 1-8.6 3.4-17 7-24.8 3.9-8.4 9.1-16 15.4-22.6 6-6.1 12.9-11.2 20.4-15.2 8-4.2 16.5-7.1 25.4-8.5 8.7-1.3 17.6-1.2 26.3.3 9.3 1.6 18.3 4.7 26.6 9.2 7.7 4.1 14.7 9.4 20.7 15.6 5.8 5.9 10.7 12.8 14.4 20.3 3.9 8.1 6.5 16.8 7.5 25.7 1 8.6.6 17.4-1.2 25.9-1.9 9-5.4 17.6-10 25.5-4.8 8-10.8 15.1-17.7 21.2-6.5 5.7-13.8 10.4-21.7 13.9-8.5 3.7-17.7 6-27.1 6.6-8.9.5-17.9-.1-26.6-1.7zm134.3-125.6c0-44.2-35.8-80-80-80s-80 35.8-80 80 35.8 80 80 80 80-35.8 80-80z"/></svg>
                  Pay
                </button>
              ) : (
                <button type="submit" className="group relative overflow-hidden rounded-full border border-[#222222] bg-white px-10 py-4 font-serif text-sm uppercase tracking-widest text-[#222222] transition-colors hover:border-[#8b1538] hover:text-white">
                  <span className="absolute bottom-0 left-0 z-0 h-0 w-full bg-[#8b1538] transition-all duration-300 ease-out group-hover:h-full"></span>
                  <span className="relative z-10">Оформити замовлення</span>
                </button>
              )}
            </form>
          </div>

          {/* Права колонка: Ваше замовлення */}
          <div className="w-full lg:w-1/3">
            <div className="sticky top-32 rounded-2xl bg-gray-50 p-8 shadow-sm">
              <h2 className="mb-6 font-serif text-2xl uppercase tracking-widest text-[#222222]">Ваше замовлення</h2>
              <ul className="mb-6 flex flex-col gap-4 border-b border-gray-200 pb-6">
                {cartItems.map(item => (
                  <li key={item.id} className="flex justify-between text-sm text-[#666666]">
                    <span>{item.name} <span className="text-xs">x{item.quantity}</span></span>
                    <span>{item.price * item.quantity} ₴</span>
                  </li>
                ))}
              </ul>
              <div className="flex justify-between font-serif text-2xl text-[#222222]">
                <span>Разом:</span>
                <span>{cartTotal.toLocaleString("uk-UA")} ₴</span>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}