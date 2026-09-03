import React from "react";
import { Link } from "react-router-dom";
import { X, Minus, Plus, Trash2 } from "lucide-react";
import { useCart } from "../context/CartContext.jsx";

export default function CartDrawer() {
  const { isCartOpen, closeCart, cartItems, removeFromCart, updateQuantity, cartTotal } = useCart();

  return (
    <>
      {/* Затемнення фону */}
      <div
        className={`fixed inset-0 z-[200] bg-black/30 backdrop-blur-sm transition-opacity duration-300 ${
          isCartOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={closeCart}
      />

      {/* Бокова панель */}
      <div
        className={`fixed right-0 top-0 z-[201] flex h-full w-full max-w-md flex-col bg-white shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isCartOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-gray-100 p-6">
          <h2 className="font-serif text-2xl uppercase tracking-widest text-[#222222]">Кошик</h2>
          <button onClick={closeCart} className="text-gray-400 transition-colors hover:text-[#8b1538]">
            <X size={28} strokeWidth={1.5} />
          </button>
        </div>

        <div className="flex-grow overflow-y-auto p-6">
          {cartItems.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <p className="mb-6 font-serif text-xl italic text-[#666666]">Ваш кошик порожній</p>
              <button
                onClick={closeCart}
                className="group relative overflow-hidden rounded-full border border-[#222222] px-8 py-3 font-serif text-sm uppercase tracking-widest text-[#222222] transition-colors hover:border-[#8b1538] hover:text-white"
              >
                <span className="absolute bottom-0 left-0 z-0 h-0 w-full bg-[#8b1538] transition-all duration-300 ease-out group-hover:h-full"></span>
                <span className="relative z-10">До каталогу</span>
              </button>
            </div>
          ) : (
            <ul className="flex flex-col gap-8">
              {cartItems.map((item) => (
                <li key={item.id} className="flex gap-4">
                  <img src={item.image} alt={item.name} className="h-28 w-20 object-cover" />
                  <div className="flex flex-grow flex-col justify-between">
                    <div className="flex justify-between">
                      <div>
                        <h3 className="font-serif text-lg text-[#222222]">{item.name}</h3>
                        <p className="text-sm text-[#666666]">{item.price} ₴</p>
                      </div>
                      <button onClick={() => removeFromCart(item.id)} className="text-gray-300 hover:text-[#8b1538]">
                        <Trash2 size={18} />
                      </button>
                    </div>
                    
                    <div className="flex w-fit items-center border border-gray-200">
                      <button onClick={() => updateQuantity(item.id, -1)} className="px-3 py-1 text-gray-500 hover:bg-gray-50">
                        <Minus size={14} />
                      </button>
                      <span className="w-8 text-center text-sm">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, 1)} className="px-3 py-1 text-gray-500 hover:bg-gray-50">
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="border-t border-gray-100 p-6 bg-gray-50">
            <div className="mb-6 flex justify-between font-serif text-2xl text-[#222222]">
              <span>Разом:</span>
              <span>{cartTotal.toLocaleString("uk-UA")} ₴</span>
            </div>
            <Link
              to="/checkout"
              onClick={closeCart}
              className="group relative flex w-full justify-center overflow-hidden rounded-full border border-[#222222] px-8 py-4 text-center font-serif text-sm uppercase tracking-widest text-[#222222] transition-colors duration-300 hover:border-[#8b1538] hover:text-white"
            >
              <span className="absolute bottom-0 left-0 z-0 h-0 w-full bg-[#8b1538] transition-all duration-300 ease-out group-hover:h-full"></span>
              <span className="relative z-10">Оформити замовлення</span>
            </Link>
          </div>
        )}
      </div>
    </>
  );
}