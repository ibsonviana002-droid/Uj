import React, { useEffect, useRef, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AutonomousPizza3D } from './components/AutonomousPizza3D';
import { NossaMassa } from './components/NossaMassa';
import { Menu, CartAddPayload } from './components/Menu';
import { Rodizio } from './components/Rodizio';
import { GalleryAndHours } from './components/GalleryAndHours';
import { Reservas } from './components/Reservas';
import { Delivery } from './components/Delivery';
import { Contato } from './components/Contato';
import { Footer } from './components/Footer';
import { CartDrawer, CartEntry } from './components/CartDrawer';
import { FlyToCartOverlay, FlyingParticle } from './components/FlyToCartOverlay';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { ArtisanMarquee, WaveDivider } from './components/Ornaments';

const SECTION_IDS = ['inicio', 'cardapio', 'rodizio', 'reservas', 'delivery', 'contato'];

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('inicio');
  const [cartItems, setCartItems] = useState<CartEntry[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [flyingParticles, setFlyingParticles] = useState<FlyingParticle[]>([]);
  const [bagBounceKey, setBagBounceKey] = useState(0);
  const bagButtonRef = useRef<HTMLButtonElement | null>(null);
  const particleIdRef = useRef(0);

  // Atualiza seção ativa conforme o usuário rola a página
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const handleAddToCart = ({ item, sizeLabel, unitPrice, sourceRect }: CartAddPayload) => {
    const key = sizeLabel ? `${item.id}::${sizeLabel}` : item.id;
    setCartItems((prev) => {
      const existing = prev.find((entry) => entry.key === key);
      if (existing) {
        return prev.map((entry) =>
          entry.key === key ? { ...entry, quantity: entry.quantity + 1 } : entry
        );
      }
      return [
        ...prev,
        {
          key,
          name: item.name,
          sizeLabel,
          unitPrice,
          quantity: 1,
        },
      ];
    });

    // Dispara animação de voo do botão clicado até a sacola no topo
    const targetRect = bagButtonRef.current?.getBoundingClientRect();
    if (sourceRect && targetRect) {
      const nextId = ++particleIdRef.current;
      setFlyingParticles((prev) => [
        ...prev,
        {
          id: nextId,
          startX: sourceRect.left + sourceRect.width / 2,
          startY: sourceRect.top + sourceRect.height / 2,
          endX: targetRect.left + targetRect.width / 2,
          endY: targetRect.top + targetRect.height / 2,
          image: item.image,
          label: item.name,
        },
      ]);
    } else {
      setBagBounceKey((k) => k + 1);
    }
  };

  const handleParticleComplete = (id: number) => {
    setFlyingParticles((prev) => prev.filter((p) => p.id !== id));
    setBagBounceKey((k) => k + 1);
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((entry) =>
          entry.key === key ? { ...entry, quantity: entry.quantity + delta } : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  };

  const cartCount = cartItems.reduce((sum, entry) => sum + entry.quantity, 0);

  return (
    <div className="min-h-screen bg-[#140507] text-[#FBF7F0]">
      <Navbar
        activeSection={activeSection}
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
        bagButtonRef={bagButtonRef}
        bagBounceKey={bagBounceKey}
      />

      <main>
        <Hero />
        <ArtisanMarquee />
        <AutonomousPizza3D />
        <WaveDivider topColor="#140507" bottomColor="#FBF7F0" />
        <NossaMassa />
        <Menu onAddToCart={handleAddToCart} />
        <WaveDivider topColor="#FBF7F0" bottomColor="#50040F" flip />
        <Rodizio />
        <WaveDivider topColor="#50040F" bottomColor="#140507" />
        <GalleryAndHours />
        <WaveDivider topColor="#140507" bottomColor="#FBF7F0" flip />
        <Reservas />
        <WaveDivider topColor="#FBF7F0" bottomColor="#6B0F1A" />
        <Delivery />
        <WaveDivider topColor="#140507" bottomColor="#FBF7F0" flip />
        <Contato />
      </main>

      <Footer />

      <FloatingWhatsApp />

      <FlyToCartOverlay
        particles={flyingParticles}
        onComplete={handleParticleComplete}
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onClear={() => setCartItems([])}
      />
    </div>
  );
}
