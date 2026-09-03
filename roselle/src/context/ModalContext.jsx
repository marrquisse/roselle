import React, { createContext, useContext, useState, useCallback } from "react";

const ModalContext = createContext(null);

export function ModalProvider({ children }) {
  const [phoneModalOpen, setPhoneModalOpen] = useState(false);
  const [planModal, setPlanModal] = useState({ open: false, planName: "" });

  const openPhoneModal = useCallback(() => setPhoneModalOpen(true), []);
  const closePhoneModal = useCallback(() => setPhoneModalOpen(false), []);

  const openPlanModal = useCallback((planName) => {
    setPlanModal({ open: true, planName });
  }, []);
  const closePlanModal = useCallback(() => {
    setPlanModal((prev) => ({ ...prev, open: false }));
  }, []);

  const value = {
    phoneModalOpen,
    openPhoneModal,
    closePhoneModal,
    planModal,
    openPlanModal,
    closePlanModal,
  };

  return <ModalContext.Provider value={value}>{children}</ModalContext.Provider>;
}

export function useModal() {
  const ctx = useContext(ModalContext);
  if (!ctx) {
    throw new Error("useModal має використовуватись всередині <ModalProvider>");
  }
  return ctx;
}