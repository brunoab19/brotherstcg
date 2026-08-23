"use client";

import Header from "@/components/Header";
import { useCart } from "@/context/CartContext";

import Image from "next/image";
import Link from "next/link";

import {
  ArrowLeft,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";

import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";

const WHATSAPP_NUMBER = "51958975032";

export default function CartPage() {
  const {
    items,
    cartCount,
    cartTotal,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  const [showClearModal, setShowClearModal] =
    useState(false);

  const productsText = items
    .map((item) => {
      const subtotal =
        item.price * item.quantity;

      return `${item.quantity}x ${item.name}
Precio unitario: S/ ${item.price.toFixed(2)}
Subtotal: S/ ${subtotal.toFixed(2)}`;
    })
    .join("\n\n");

  const whatsappText = `Hola Brothers TCG,

Quisiera realizar el siguiente pedido:

${productsText}

Total referencial: S/ ${cartTotal.toFixed(2)}

¿Podrían confirmarme disponibilidad y forma de entrega?

Gracias.`;

  const whatsappParams =
    new URLSearchParams({
      text: whatsappText,
    });

  const whatsappUrl =
    `https://wa.me/${WHATSAPP_NUMBER}?${whatsappParams.toString()}`;

  if (items.length === 0) {
    return (
      <>
        <Header />

        <main className="cart-page">
          <section className="page-shell">
            <Link
              href="/catalogo"
              className="cart-back"
            >
              <ArrowLeft size={15} />
              Seguir comprando
            </Link>

            <motion.div
              initial={{
                opacity: 0,
                y: 15,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              className="cart-empty"
            >
              <div className="cart-empty-icon">
                <ShoppingBag size={34} />
              </div>

              <h1>
                Tu carrito está vacío
              </h1>

              <p>
                Todavía no has agregado productos.
              </p>

              <Link
                href="/catalogo"
                className="cart-empty-button"
              >
                VER CATÁLOGO
              </Link>
            </motion.div>
          </section>
        </main>
      </>
    );
  }

  return (
    <>
      <Header />

      <main className="cart-page">
        <section className="page-shell">
          <Link
            href="/catalogo"
            className="cart-back"
          >
            <ArrowLeft size={15} />
            Seguir comprando
          </Link>

          <div className="cart-heading">
            <div>
              <p className="cart-eyebrow">
                BROTHERS TCG
              </p>

              <h1>
                Tu carrito
              </h1>

              <p>
                {cartCount}{" "}
                {cartCount === 1
                  ? "producto"
                  : "productos"}{" "}
                seleccionados
              </p>
            </div>

            <motion.button
              type="button"
              whileHover={{
                y: -2,
                scale: 1.02,
              }}
              whileTap={{
                scale: 0.96,
              }}
              onClick={() =>
                setShowClearModal(true)
              }
              className="cart-clear"
            >
              <Trash2 size={18} />
              VACIAR CARRITO
            </motion.button>
          </div>

          <div className="cart-layout">
            <div className="cart-items">
              {items.map((item, index) => {
                const subtotal =
                  item.price * item.quantity;

                return (
                  <motion.article
                    key={item.id}
                    initial={{
                      opacity: 0,
                      y: 15,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                    }}
                    transition={{
                      delay:
                        index * 0.05,
                    }}
                    className="cart-item"
                  >
                    <Link
                      href={`/producto/${item.slug}`}
                      className="cart-item-image"
                    >
                      <Image
                        src={item.image}
                        alt={item.name}
                        width={120}
                        height={120}
                      />
                    </Link>

                    <div className="cart-item-info">
                      <Link
                        href={`/producto/${item.slug}`}
                      >
                        <h2>
                          {item.name}
                        </h2>
                      </Link>

                      <p>
                        S/{" "}
                        {item.price.toFixed(
                          2
                        )}{" "}
                        c/u
                      </p>

                      <span>
                        Stock: {item.stock}
                      </span>
                    </div>

                    <div className="cart-item-quantity">
                      <p>
                        Cantidad
                      </p>

                      <div className="cart-quantity">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(
                              item.id,
                              item.quantity - 1
                            )
                          }
                          disabled={
                            item.quantity <= 1
                          }
                        >
                          <Minus size={14} />
                        </button>

                        <input
                          type="number"
                          min={1}
                          max={item.stock}
                          value={item.quantity}
                          onChange={(e) => {
                            const value =
                              Number(
                                e.target.value
                              );

                            if (
                              Number.isNaN(value)
                            ) {
                              return;
                            }

                            updateQuantity(
                              item.id,
                              value
                            );
                          }}
                        />

                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(
                              item.id,
                              item.quantity + 1
                            )
                          }
                          disabled={
                            item.quantity >=
                            item.stock
                          }
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                    </div>

                    <div className="cart-item-subtotal">
                      <span>
                        Subtotal
                      </span>

                      <strong>
                        S/{" "}
                        {subtotal.toFixed(
                          2
                        )}
                      </strong>
                    </div>

                    <motion.button
                      type="button"
                      whileHover={{
                        scale: 1.08,
                      }}
                      whileTap={{
                        scale: 0.9,
                      }}
                      onClick={() =>
                        removeFromCart(
                          item.id
                        )
                      }
                      className="cart-remove"
                      aria-label={`Eliminar ${item.name}`}
                    >
                      <Trash2 size={16} />
                    </motion.button>
                  </motion.article>
                );
              })}
            </div>

            <aside className="cart-summary">
              <p className="cart-summary-eyebrow">
                RESUMEN
              </p>

              <h2>
                Resumen del pedido
              </h2>

              <div className="cart-summary-line">
                <span>
                  Unidades
                </span>

                <span>
                  {cartCount}
                </span>
              </div>

              <div className="cart-summary-line">
                <span>
                  Productos distintos
                </span>

                <span>
                  {items.length}
                </span>
              </div>

              <div className="cart-summary-line">
                <span>
                  Subtotal
                </span>

                <span>
                  S/{" "}
                  {cartTotal.toFixed(
                    2
                  )}
                </span>
              </div>

              <div className="cart-summary-line">
                <span>
                  Envío
                </span>

                <span className="cart-shipping">
                  Por coordinar
                </span>
              </div>

              <div className="cart-summary-divider" />

              <div className="cart-summary-total">
                <span>
                  Total referencial
                </span>

                <strong>
                  S/{" "}
                  {cartTotal.toFixed(
                    2
                  )}
                </strong>
              </div>

              <motion.a
                whileHover={{
                  y: -2,
                  scale: 1.01,
                }}
                whileTap={{
                  scale: 0.97,
                }}
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cart-whatsapp"
              >
                <MessageCircle size={18} />
                PEDIR POR WHATSAPP
              </motion.a>

              <p className="cart-summary-note">
                El pedido no descuenta stock
                automáticamente. La disponibilidad
                final y el envío se confirman por
                WhatsApp.
              </p>
            </aside>
          </div>
        </section>
      </main>

      {/* MODAL VACIAR CARRITO */}

      <AnimatePresence>
        {showClearModal && (
          <motion.div
            className="cart-modal-overlay"
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            exit={{
              opacity: 0,
            }}
            onClick={() =>
              setShowClearModal(false)
            }
          >
            <motion.div
              className="cart-modal"
              initial={{
                opacity: 0,
                y: 15,
                scale: 0.96,
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                y: 10,
                scale: 0.96,
              }}
              transition={{
                duration: 0.2,
              }}
              onClick={(e) =>
                e.stopPropagation()
              }
            >
              <button
                type="button"
                className="cart-modal-close"
                onClick={() =>
                  setShowClearModal(false)
                }
              >
                <X size={17} />
              </button>

              <div className="cart-modal-icon">
                <Trash2 size={24} />
              </div>

              <p className="cart-modal-eyebrow">
                BROTHERS TCG
              </p>

              <h2>
                ¿Vaciar todo el carrito?
              </h2>

              <p className="cart-modal-description">
                Se eliminarán los{" "}
                <strong>
                  {cartCount}
                </strong>{" "}
                productos seleccionados.
                Esta acción no se puede
                deshacer.
              </p>

              <div className="cart-modal-actions">
                <button
                  type="button"
                  className="cart-modal-cancel"
                  onClick={() =>
                    setShowClearModal(false)
                  }
                >
                  CANCELAR
                </button>

                <button
                  type="button"
                  className="cart-modal-confirm"
                  onClick={() => {
                    clearCart();
                    setShowClearModal(false);
                  }}
                >
                  <Trash2 size={15} />
                  SÍ, VACIAR CARRITO
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}