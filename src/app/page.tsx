"use client";

import Header from "@/components/Header";

import Image from "next/image";
import Link from "next/link";

import {
  ArrowRight,
  Box,
  CheckCircle2,
  MessageCircle,
  ShieldCheck,
  Truck,
} from "lucide-react";

import { motion } from "motion/react";

import { useCart } from "@/context/CartContext";

/* ================================= */
/* NOVEDADES                         */
/* ================================= */

const featuredProducts = [
  {
    id: 1,
    name: "Chaos Rising ETB",
    slug: "chaos-rising-etb",
    price: 349.9,
    stock: 6,
    image: "/products/chaos-rising-etb.png",
    badge: "NUEVO",
    badgeType: "new",
  },

  {
    id: 2,
    name: "Booster Bundle",
    slug: "booster-bundle",
    price: 119.9,
    stock: 12,
    image: "/products/booster-bundle.png",
    badge: "RESTOCK",
    badgeType: "restock",
  },

  {
    id: 3,
    name: "Dragon Shield Dual Matte",
    slug: "dragon-shield-dual-matte",
    price: 69.9,
    stock: 20,
    image: "/products/dragon-shield.png",
    badge: "DESTACADO",
    badgeType: "featured",
  },

  {
    id: 4,
    name: "Perfect Fit Sleeves",
    slug: "perfect-fit-sleeves",
    price: 18.9,
    stock: 30,
    image: "/products/perfect-fit.png",
    badge: "NUEVO",
    badgeType: "new",
  },
];

/* ================================= */
/* HOME                              */
/* ================================= */

export default function Home() {
  const {
    getAvailableStock,
    getQuantityInCart,
  } = useCart();

  return (
    <>
      <Header />

      <main>
        {/* ================================= */}
        {/* HERO                              */}
        {/* ================================= */}

        <section className="hero-section">
          <div className="page-shell hero-layout">
            <motion.div
              className="hero-copy"
              initial={{
                opacity: 0,
                x: -25,
              }}
              animate={{
                opacity: 1,
                x: 0,
              }}
              transition={{
                duration: 0.65,
              }}
            >
              <p className="hero-eyebrow">
                BROTHERS TCG
              </p>

              <h1 className="hero-title">
                Tu tienda de

                <span>
                  Trading Card Game
                </span>

                de confianza
              </h1>

              <p className="hero-description">
                Productos originales,
                <br />
                al mejor precio.
              </p>

              <Link
                href="/catalogo"
                className="hero-cta"
              >
                VER CATÁLOGO

                <ArrowRight size={16} />
              </Link>
            </motion.div>

            <div className="hero-art-wrapper">
              <div className="hero-art-glow" />

              <div className="hero-art-frame">
                <Image
                  src="/hero/hero-brothers.png"
                  alt="Brothers TCG"
                  fill
                  priority
                  sizes="54vw"
                  className="hero-art-image"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ================================= */}
        {/* CONFIANZA                         */}
        {/* ================================= */}

        <section className="trust-bar">
          <div className="page-shell trust-grid">
            <div className="trust-item">
              <ShieldCheck
                size={19}
                className="trust-icon"
              />

              <div>
                <p>
                  100% Originales
                </p>

                <span>
                  Productos auténticos
                </span>
              </div>
            </div>

            <div className="trust-item">
              <Box
                size={19}
                className="trust-icon"
              />

              <div>
                <p>
                  Stock actualizado
                </p>

                <span>
                  En tiempo real
                </span>
              </div>
            </div>

            <div className="trust-item">
              <Truck
                size={19}
                className="trust-icon"
              />

              <div>
                <p>
                  Envíos a todo el Perú
                </p>

                <span>
                  Rápido y seguro
                </span>
              </div>
            </div>

            <div className="trust-item">
              <MessageCircle
                size={19}
                className="trust-icon trust-icon-whatsapp"
              />

              <div>
                <p>
                  Atención por WhatsApp
                </p>

                <span>
                  Respondemos rápido
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ================================= */}
        {/* NOVEDADES                         */}
        {/* ================================= */}

        <section
          id="novedades"
          className="featured-section"
        >
          <div className="page-shell">
            <div className="section-head featured-head">
              <div>
                <p className="featured-eyebrow">
                  RECIÉN LLEGADOS
                </p>

                <h2>
                  NOVEDADES
                </h2>

                <p className="featured-description">
                  Descubre los últimos productos,
                  restocks y accesorios disponibles
                  en Brothers TCG.
                </p>
              </div>

              <Link
                href="/catalogo"
                className="featured-see-all"
              >
                VER TODOS

                <ArrowRight
                  size={14}
                />
              </Link>
            </div>

            <div className="product-grid">
              {featuredProducts.map(
                (product, index) => {
                  const availableStock =
                    getAvailableStock(
                      product.id,
                      product.stock
                    );

                  const quantityInCart =
                    getQuantityInCart(
                      product.id
                    );

                  const allInCart =
                    product.stock > 0 &&
                    availableStock === 0;

                  const realOutOfStock =
                    product.stock === 0;

                  const lowStock =
                    availableStock > 0 &&
                    availableStock <= 4;

                  return (
                    <motion.article
                      key={product.id}
                      className="product-card featured-card"
                      initial={{
                        opacity: 0,
                        y: 22,
                      }}
                      whileInView={{
                        opacity: 1,
                        y: 0,
                      }}
                      viewport={{
                        once: true,
                        amount: 0.2,
                      }}
                      transition={{
                        duration: 0.42,
                        delay:
                          index * 0.07,
                      }}
                    >
                      <Link
                        href={`/producto/${product.slug}`}
                        className="featured-card-link"
                      >
                        <div className="product-image-panel featured-image-panel">
                          {/* BADGE */}

                          <span
                            className={`featured-badge featured-badge-${product.badgeType}`}
                          >
                            {product.badge}
                          </span>

                          {/* STOCK BADGE */}

                          {realOutOfStock && (
                            <span className="featured-stock-badge featured-stock-out">
                              AGOTADO
                            </span>
                          )}

                          {allInCart && (
                            <span className="featured-stock-badge featured-stock-cart">
                              EN TU CARRITO
                            </span>
                          )}

                          {!realOutOfStock &&
                            !allInCart &&
                            lowStock && (
                              <span className="featured-stock-badge featured-stock-low">
                                ÚLTIMAS {availableStock}
                              </span>
                            )}

                          <div className="featured-card-glow" />

                          <div className="product-image-inner">
                            <Image
                              src={product.image}
                              alt={product.name}
                              width={220}
                              height={220}
                              className="product-image featured-product-image"
                            />
                          </div>
                        </div>

                        <div className="product-info featured-product-info">
                          <div className="featured-product-top">
                            <h3>
                              {product.name}
                            </h3>

                            <div className="featured-arrow">
                              <ArrowRight
                                size={15}
                              />
                            </div>
                          </div>

                          <div className="featured-product-bottom">
                            <strong>
                              S/{" "}
                              {product.price.toFixed(
                                2
                              )}
                            </strong>

                            <div className="featured-stock-info">
                              {realOutOfStock ? (
                                <span className="featured-stock-text featured-stock-text-out">
                                  Sin stock
                                </span>
                              ) : allInCart ? (
                                <span className="featured-stock-text featured-stock-text-cart">
                                  {quantityInCart}/
                                  {product.stock} en carrito
                                </span>
                              ) : lowStock ? (
                                <span className="featured-stock-text featured-stock-text-low">
                                  Solo {availableStock} disponibles
                                </span>
                              ) : (
                                <span className="featured-stock-text">
                                  Stock: {availableStock}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      </Link>
                    </motion.article>
                  );
                }
              )}
            </div>
          </div>
        </section>

        {/* ================================= */}
        {/* CONTACTO                          */}
        {/* ================================= */}

        <section
          id="contacto"
          className="contact-section"
        >
          <div className="page-shell contact-layout">
            <motion.div
              className="contact-copy"
              initial={{
                opacity: 0,
                x: -20,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.5,
              }}
            >
              <p className="contact-eyebrow">
                BROTHERS TCG
              </p>

              <h2>
                ¿Tienes alguna consulta?
              </h2>

              <p className="contact-description">
                Escríbenos para consultar stock,
                disponibilidad, entregas o cualquier
                duda sobre nuestros productos.
              </p>

              <motion.a
                href="https://wa.me/51958975032"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-whatsapp"
                whileHover={{
                  y: -2,
                  scale: 1.02,
                }}
                whileTap={{
                  scale: 0.97,
                }}
              >
                <MessageCircle
                  size={17}
                />

                HABLAR POR WHATSAPP
              </motion.a>
            </motion.div>

            <motion.div
              className="contact-info-grid"
              initial={{
                opacity: 0,
                x: 20,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.5,
              }}
            >
              <div className="contact-info-card">
                <MessageCircle
                  size={20}
                  className="contact-card-icon"
                />

                <span>
                  WhatsApp
                </span>

                <strong>
                  +51 958 975 032
                </strong>

                <p>
                  Atención directa para consultas
                  y pedidos.
                </p>
              </div>

              <div className="contact-info-card">
                <Truck
                  size={20}
                  className="contact-card-icon"
                />

                <span>
                  Envíos
                </span>

                <strong>
                  Todo el Perú
                </strong>

                <p>
                  Coordinamos el método de entrega
                  directamente por WhatsApp.
                </p>
              </div>

              <div className="contact-info-card">
                <CheckCircle2
                  size={20}
                  className="contact-card-icon"
                />

                <span>
                  Productos
                </span>

                <strong>
                  100% originales
                </strong>

                <p>
                  Productos para jugadores,
                  coleccionistas y amantes del TCG.
                </p>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
    </>
  );
}