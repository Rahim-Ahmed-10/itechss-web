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
import ConsultationModal from "@/components/ConsultationModal";
import Footer from "@/components/Footer";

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
        <Footer onOpenConsultation={() => setModalOpen(true)} />
      <ConsultationModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}