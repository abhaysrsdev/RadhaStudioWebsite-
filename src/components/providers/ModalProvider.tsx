"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";
import dynamic from "next/dynamic";

// Dynamic imports for performance: These large components will only load when first requested
const CatalogModal = dynamic(() => import("../modals/CatalogModal"), { ssr: false });
const ProductGlanceModal = dynamic(() => import("../modals/ProductGlanceModal"), { ssr: false });
const SocialPresenceModal = dynamic(() => import("../modals/SocialPresenceModal"), { ssr: false });

interface ModalContextType {
  openCatalog: () => void;
  openGlance: (product: any) => void;
  openSocials: () => void;
}

const ModalContext = createContext<ModalContextType | undefined>(undefined);

export function ModalProvider({ children }: { children: ReactNode }) {
  const [isCatalogOpen, setCatalogOpen] = useState(false);
  const [glanceProduct, setGlanceProduct] = useState<any>(null);
  const [isSocialsOpen, setSocialsOpen] = useState(false);

  const openCatalog = () => setCatalogOpen(true);
  const openGlance = (product: any) => setGlanceProduct(product);
  const openSocials = () => setSocialsOpen(true);

  return (
    <ModalContext.Provider value={{ openCatalog, openGlance, openSocials }}>
      {children}
      
      {/* Modals are only rendered/loaded if active */}
      {isCatalogOpen && (
        <CatalogModal isOpen={isCatalogOpen} onClose={() => setCatalogOpen(false)} />
      )}
      
      {glanceProduct && (
        <ProductGlanceModal 
          isOpen={!!glanceProduct} 
          onClose={() => setGlanceProduct(null)} 
          product={glanceProduct}
        />
      )}

      {isSocialsOpen && (
        <SocialPresenceModal 
          isOpen={isSocialsOpen} 
          onClose={() => setSocialsOpen(false)} 
        />
      )}
    </ModalContext.Provider>
  );
}

export function useModals() {
  const context = useContext(ModalContext);
  if (context === undefined) {
    throw new Error("useModals must be used within a ModalProvider");
  }
  return context;
}
