import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, MessageCircle, X } from 'lucide-react';
import {
  WHATSAPP_DISPLAY,
  buildCatalogUrl,
  buildWhatsAppOrderUrl,
} from '../data/catalog';

interface HeaderProps {
  isCatalogPage?: boolean;
}

export function Header({ isCatalogPage = false }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  const navLinks = isCatalogPage
    ? [
        { label: 'Inicio', href: './' },
        { label: 'Colección', href: './#coleccion' },
        { label: 'Contacto', href: '#contacto' },
      ]
    : [
        { label: 'Inicio', href: '#inicio' },
        { label: 'Colección', href: '#coleccion' },
        { label: 'Ver catálogo', href: buildCatalogUrl() },
        { label: 'Contacto', href: '#contacto' },
      ];

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0A0A0B]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8 lg:px-8">
        {/* Zona 1: Logo circular limpio + Wordmark */}
        <a
          href={isCatalogPage ? './' : '#inicio'}
          className="flex shrink-0 items-center gap-3 whitespace-nowrap transition-transform duration-150 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8A24A]"
        >
          <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-[#C8A24A]/50 bg-black">
            {!logoError ? (
              <img
                src="/assets/aistudio/logo_355f8365.jpeg"
                alt="Logo RB Studio"
                referrerPolicy="no-referrer"
                onError={() => setLogoError(true)}
                className="h-full w-full scale-[1.14] object-cover"
              />
            ) : (
              <span className="flex h-full w-full items-center justify-center font-display text-sm font-bold text-[#F5F2EB]">
                RB
              </span>
            )}
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-[#F5F2EB]">
            RB Studio
          </span>
        </a>

        {/* Zona 2: Enlaces de navegación en escritorio */}
        <nav aria-label="Navegación principal" className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="shrink-0 whitespace-nowrap text-sm font-medium text-[#B8B3A8] transition-colors duration-150 hover:text-[#F5F2EB] hover:underline hover:underline-offset-8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8A24A]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zona 3: Acción principal visible + botón menú móvil */}
        <div className="flex shrink-0 items-center gap-2">
          <a
            href={buildWhatsAppOrderUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[#C8A24A] px-4 py-2 text-xs font-semibold text-[#0A0A0B] transition-all duration-150 hover:bg-[#D7B45F] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5F2EB]"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Pedir {WHATSAPP_DISPLAY}</span>
          </a>

          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 text-[#F5F2EB] transition-colors duration-150 hover:border-[#C8A24A]/60 hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A24A] md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </motion.button>
        </div>
      </div>

      {/* Menú desplegable animado y accesible en móvil */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Navegación móvil"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="border-t border-white/10 bg-[#0F0F11] px-4 py-4 md:hidden"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((link, index) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  onClick={handleLinkClick}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.16,
                    delay: index * 0.03,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  whileTap={{ scale: 0.98 }}
                  className="flex min-h-[44px] items-center rounded-md px-3 text-sm font-medium text-[#E5E0D5] transition-colors hover:bg-white/5 hover:text-[#C8A24A] active:bg-white/10"
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.a
                href={buildWhatsAppOrderUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleLinkClick}
                whileTap={{ scale: 0.97 }}
                className="mt-2 flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#C8A24A] px-4 py-2.5 text-sm font-semibold text-[#0A0A0B]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Pedir por WhatsApp {WHATSAPP_DISPLAY}</span>
              </motion.a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
