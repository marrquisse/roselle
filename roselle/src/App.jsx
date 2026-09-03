import React from "react";
import { Routes, Route } from "react-router-dom";
import { ModalProvider } from "./context/ModalContext.jsx";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import PhoneModal from "./components/PhoneModal.jsx";
import PlanFormModal from "./components/PlanFormModal.jsx";
import CartDrawer from "./components/CartDrawer.jsx"; // <-- Додано імпорт кошика

import Home from "./pages/Home.jsx";
import CollectionPage from "./pages/CollectionPage.jsx";
import EventsPage from "./pages/EventsPage.jsx";
import PlansPage from "./pages/PlansPage.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import ContactPage from "./pages/ContactPage.jsx";
import PrivacyPage from "./pages/PrivacyPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import ScrollToTop from "./components/ScrollToTop.jsx";
import CreateBouquetPage from "./pages/CreateBouquetPage.jsx";
import CheckoutPage from "./pages/CheckoutPage.jsx"; // <-- Додано імпорт сторінки оформлення

export default function App() {
  return (
    <ModalProvider>
      <ScrollToTop />
      
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[2000] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:shadow-lg"
      >
        Перейти до основного контенту
      </a>

      <Header />
      
      {/* Бокова панель кошика, яка буде з'являтися поверх сайту */}
      <CartDrawer />

      <main id="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/collection" element={<CollectionPage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/plans" element={<PlansPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/create-bouquet" element={<CreateBouquetPage />} />
          
          {/* Новий маршрут для сторінки оформлення замовлення */}
          <Route path="/checkout" element={<CheckoutPage />} />
          
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <Footer />

      <PhoneModal />
      <PlanFormModal />
    </ModalProvider>
  );
}