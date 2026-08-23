"use client";

import Image from "next/image";
import Link from "next/link";

import {
  Menu,
  MessageCircle,
  Search,
  ShoppingCart,
  X,
} from "lucide-react";

import { AnimatePresence, motion } from "motion/react";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { useCart } from "@/context/CartContext";

export default function Header() {
  const pathname = usePathname();

  const { cartCount } = useCart();

  const [mobileMenuOpen, setMobileMenuOpen] =
    useState(false);

  const isHome =
    pathname === "/";

  const isCatalog =
    pathname.startsWith("/catalogo") ||
    pathname.startsWith("/producto");

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header className="site-header">
        <div className="page-shell header-inner">
          {/* LOGO */}

          <Link
            href="/"
            className="brand"
            onClick={closeMobileMenu}
          >
            <Image
              src="/branding/brothers-logo.png"
              alt="Brothers TCG"
              width={92}
              height={52}
              className="brand-logo"
              priority
            />
          </Link>

          {/* DESKTOP NAV */}

          <nav className="main-nav">
            <Link
              href="/"
              className={
                isHome
                  ? "nav-link nav-link-active"
                  : "nav-link"
              }
            >
              Inicio
            </Link>

            <Link
              href="/catalogo"
              className={
                isCatalog
                  ? "nav-link nav-link-active"
                  : "nav-link"
              }
            >
              Catálogo
            </Link>

            <Link
              href="/#novedades"
              className="nav-link"
            >
              Novedades
            </Link>

            <Link
              href="/#contacto"
              className="nav-link"
            >
              Contacto
            </Link>
          </nav>

          {/* ACCIONES */}

          <div className="header-actions">
            <motion.button
              type="button"
              whileHover={{
                scale: 1.08,
              }}
              whileTap={{
                scale: 0.92,
              }}
              className="icon-button header-search-button"
              aria-label="Buscar"
            >
              <Search size={19} />
            </motion.button>

            <Link
              href="/carrito"
              aria-label="Carrito"
            >
              <motion.div
                whileHover={{
                  scale: 1.08,
                }}
                whileTap={{
                  scale: 0.92,
                }}
                className="icon-button cart-icon"
              >
                <ShoppingCart size={19} />

                <motion.span
                  key={cartCount}
                  initial={{
                    scale: 1.4,
                  }}
                  animate={{
                    scale: 1,
                  }}
                  className="cart-count"
                >
                  {cartCount}
                </motion.span>
              </motion.div>
            </Link>

            <motion.a
              whileHover={{
                scale: 1.08,
              }}
              whileTap={{
                scale: 0.92,
              }}
              href="https://wa.me/51958975032"
              target="_blank"
              rel="noopener noreferrer"
              className="icon-button whatsapp-icon header-whatsapp-button"
              aria-label="WhatsApp"
            >
              <MessageCircle size={19} />
            </motion.a>

            {/* HAMBURGUESA */}

            <button
              type="button"
              className="mobile-menu-button"
              onClick={() =>
                setMobileMenuOpen(
                  !mobileMenuOpen
                )
              }
              aria-label="Abrir menú"
            >
              {mobileMenuOpen ? (
                <X size={22} />
              ) : (
                <Menu size={22} />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE MENU */}

      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              className="mobile-menu-overlay"
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              exit={{
                opacity: 0,
              }}
              onClick={
                closeMobileMenu
              }
            />

            <motion.nav
              className="mobile-menu"
              initial={{
                opacity: 0,
                y: -12,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                y: -12,
              }}
              transition={{
                duration: 0.2,
              }}
            >
              <Link
                href="/"
                onClick={closeMobileMenu}
                className={
                  isHome
                    ? "mobile-nav-link mobile-nav-link-active"
                    : "mobile-nav-link"
                }
              >
                Inicio
              </Link>

              <Link
                href="/catalogo"
                onClick={closeMobileMenu}
                className={
                  isCatalog
                    ? "mobile-nav-link mobile-nav-link-active"
                    : "mobile-nav-link"
                }
              >
                Catálogo
              </Link>

              <Link
                href="/#novedades"
                onClick={closeMobileMenu}
                className="mobile-nav-link"
              >
                Novedades
              </Link>

              <Link
                href="/#contacto"
                onClick={closeMobileMenu}
                className="mobile-nav-link"
              >
                Contacto
              </Link>

              <div className="mobile-menu-divider" />

              <Link
                href="/carrito"
                onClick={closeMobileMenu}
                className="mobile-menu-action"
              >
                <ShoppingCart size={17} />

                <span>
                  Carrito
                </span>

                <strong>
                  {cartCount}
                </strong>
              </Link>

              <a
                href="https://wa.me/51958975032"
                target="_blank"
                rel="noopener noreferrer"
                className="mobile-menu-action mobile-menu-whatsapp"
                onClick={closeMobileMenu}
              >
                <MessageCircle size={17} />
                WhatsApp
              </a>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}