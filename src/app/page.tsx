"use client";

import { useState } from "react";
import MobileDrawer from "@/components/MobileDrawer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Pillars, { ServiceTabKey } from "@/components/Pillars";
import ServicesTabs from "@/components/ServicesTabs";
import ProductsGrid from "@/components/ProductsGrid";
import SocialProof from "@/components/SocialProof";
import ImpactGallery from "@/components/ImpactGallery";

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<ServiceTabKey>("skill-up");

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar
        onOpenConsultation={() => setModalOpen(true)}
        onToggleMobileMenu={() => setMobileMenuOpen(true)}
      />

      <MobileDrawer
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        onOpenConsultation={() => setModalOpen(true)}
      />

      <main className="flex-1">
        <Hero onOpenConsultation={() => setModalOpen(true)} />
        <Pillars onSelectPillar={(tab) => setActiveTab(tab)} />
          <ServicesTabs
          activeTab={activeTab}
          onTabChange={(tab) => setActiveTab(tab)}
          onOpenConsultation={() => setModalOpen(true)}
        />
        <ProductsGrid onOpenConsultation={() => setModalOpen(true)} />
          <SocialProof />
          <ImpactGallery onOpenConsultation={() => setModalOpen(true)} />
      </main>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <h2 className="text-lg font-bold text-slate-900">
              Book a Consultation
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Share your requirement and our team will connect with you.
            </p>
            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}