"use client";

import Header from "@/components/Header";
import Image from "next/image";
import Link from "next/link";

import {
  ArrowLeft,
  Check,
  MessageCircle,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingCart,
  Truck,
  TriangleAlert,
} from "lucide-react";

import { motion } from "motion/react";
import { useParams } from "next/navigation";
import { useState } from "react";

import { useCart } from "@/context/CartContext";

const WHATSAPP_NUMBER = "51958975032";

const products = [
  {
    id: 1,
    name: "Chaos Rising ETB",
    slug: "chaos-rising-etb",
    category: "ETB",
    price: 349.9,
    stock: 6,
    image: "/products/chaos-rising-etb.png",
    description:
      "Elite Trainer Box ideal para coleccionistas y jugadores. Producto sellado y disponible según stock.",
  },
  {
    id: 2,
    name: "Booster Bundle",
    slug: "booster-bundle",
    category: "Booster Bundles",
    price: 119.9,
    stock: 12,
    image: "/products/booster-bundle.png",
    description:
      "Booster Bundle sellado con sobres para ampliar tu colección.",
  },
  {
    id: 3,
    name: "Dragon Shield Dual Matte",
    slug: "dragon-shield-dual-matte",
    category: "Sleeves",
    price: 69.9,
    stock: 20,
    image: "/products/dragon-shield.png",
    description:
      "Sleeves Dragon Shield Dual Matte para proteger tus cartas durante partidas y almacenamiento.",
  },
  {
    id: 4,
    name: "Perfect Fit Sleeves",
    slug: "perfect-fit-sleeves",
    category: "Sleeves",
    price: 18.9,
    stock: 30,
    image: "/products/perfect-fit.png",
    description:
      "Sleeves ajustados para una primera capa de protección en tus cartas.",
  },
  {
    id: 5,
    name: "Pitch Black Display",
    slug: "pitch-black-display",
    category: "Displays",
    price: 599.9,
    stock: 4,
    image: "/products/pitch-black-display.png",
    description:
      "Display sellado ideal para aperturas, colección y jugadores TCG.",
  },
  {
    id: 6,
    name: "Top Loader 35pt",
    slug: "top-loader-35pt",
    category: "Accesorios",
    price: 9.9,
    stock: 100,
    image: "/products/top-loader.png",
    description:
      "Top loaders rígidos para proteger cartas importantes de tu colección.",
  },
  {
    id: 7,
    name: "Binder 9 Pocket",
    slug: "binder-9-pocket",
    category: "Accesorios",
    price: 89.9,
    stock: 0,
    image: "/products/binder.png",
    description:
      "Binder de nueve bolsillos para organizar y proteger tu colección.",
  },
  {
    id: 8,
    name: "Dragon Shield Black",
    slug: "dragon-shield-black",
    category: "Sleeves",
    price: 69.9,
    stock: 3,
    image: "/products/dragon-shield-black.png",
    description:
      "Sleeves Dragon Shield para protección premium durante tus partidas.",
  },
];

export default function ProductPage() {
  const params = useParams();
  const slug = params.slug as string;

  const product = products.find(
    (item) => item.slug === slug
  );

  const {
    addToCart,
    getQuantityInCart,
    getAvailableStock,
  } = useCart();

  const [quantity, setQuantity] = useState(1);

  const [feedback, setFeedback] =
    useState("");

  const [feedbackType, setFeedbackType] =
    useState<
      "success" | "warning" | ""
    >("");

  if (!product) {
    return (
      <>
        <Header />

        <main className="product-not-found">
          <h1>
            Producto no encontrado
          </h1>

          <Link href="/catalogo">
            Volver al catálogo
          </Link>
        </main>
      </>
    );
  }

  /* ============================= */
  /* STOCK                         */
  /* ============================= */

  const quantityInCart =
    getQuantityInCart(
      product.id
    );

  const availableStock =
    getAvailableStock(
      product.id,
      product.stock
    );

  const isRealOutOfStock =
    product.stock === 0;

  const isCartStockFull =
    product.stock > 0 &&
    availableStock === 0;

  const isLowStock =
    availableStock > 0 &&
    availableStock <= 4;

  /* ============================= */
  /* CANTIDAD                      */
  /* ============================= */

  const increaseQuantity = () => {
    if (
      quantity <
      availableStock
    ) {
      setQuantity(
        quantity + 1
      );
    }
  };

  const decreaseQuantity = () => {
    if (
      quantity > 1
    ) {
      setQuantity(
        quantity - 1
      );
    }
  };

  const handleQuantityChange = (
    value: string
  ) => {
    const number =
      Number(value);

    if (
      Number.isNaN(number)
    ) {
      return;
    }

    const integerValue =
      Math.floor(number);

    if (
      integerValue < 1
    ) {
      setQuantity(1);
      return;
    }

    if (
      availableStock > 0 &&
      integerValue >
        availableStock
    ) {
      setQuantity(
        availableStock
      );

      return;
    }

    setQuantity(
      integerValue
    );
  };

  /* ============================= */
  /* TOTAL                         */
  /* ============================= */

  const safeQuantity =
    Math.max(
      1,
      Math.floor(quantity)
    );

  const total =
    product.price *
    safeQuantity;

  /* ============================= */
  /* WHATSAPP                      */
  /* ============================= */

  const whatsappText =
`Hola Brothers TCG,

Estoy interesado en el siguiente producto:

${safeQuantity}x ${product.name}

Precio unitario: S/ ${product.price.toFixed(2)}
Total referencial: S/ ${total.toFixed(2)}

¿Podrían confirmarme disponibilidad y forma de entrega?

Gracias.`;

  const whatsappParams =
    new URLSearchParams({
      text:
        whatsappText,
    });

  const whatsappUrl =
    `https://wa.me/${WHATSAPP_NUMBER}?${whatsappParams.toString()}`;

  /* ============================= */
  /* FEEDBACK                      */
  /* ============================= */

  const showFeedback = (
    message: string,
    type:
      | "success"
      | "warning"
  ) => {
    setFeedback(
      message
    );

    setFeedbackType(
      type
    );

    window.setTimeout(
      () => {
        setFeedback("");
        setFeedbackType("");
      },
      2200
    );
  };

  /* ============================= */
  /* AGREGAR AL CARRITO            */
  /* ============================= */

  const handleAddToCart =
    () => {
      const requestedQuantity =
        Math.max(
          1,
          Math.floor(
            quantity
          )
        );

      if (
        isRealOutOfStock
      ) {
        showFeedback(
          "Este producto está agotado.",
          "warning"
        );

        return;
      }

      if (
        availableStock === 0
      ) {
        showFeedback(
          `Ya tienes las ${product.stock} unidades disponibles en tu carrito.`,
          "warning"
        );

        return;
      }

      if (
        requestedQuantity >
        availableStock
      ) {
        showFeedback(
          `Solo puedes agregar ${availableStock} ${
            availableStock ===
            1
              ? "unidad"
              : "unidades"
          } más.`,
          "warning"
        );

        return;
      }

      addToCart(
        {
          id:
            product.id,

          name:
            product.name,

          slug:
            product.slug,

          price:
            product.price,

          image:
            product.image,

          stock:
            product.stock,
        },
        requestedQuantity
      );

      showFeedback(
        `${requestedQuantity} ${
          requestedQuantity ===
          1
            ? "unidad agregada"
            : "unidades agregadas"
        } al carrito.`,
        "success"
      );

      setQuantity(1);
    };

  return (
    <>
      <Header />

      <main className="product-page">
        <section className="page-shell">
          {/* VOLVER */}

          <Link
            href="/catalogo"
            className="product-back"
          >
            <ArrowLeft
              size={15}
            />

            Volver al catálogo
          </Link>

          <div className="product-detail">
            {/* ============================= */}
            {/* IMAGEN                        */}
            {/* ============================= */}

            <motion.div
              initial={{
                opacity: 0,
                x: -25,
              }}
              animate={{
                opacity: 1,
                x: 0,
              }}
              transition={{
                duration: 0.55,
              }}
              className="product-detail-image"
            >
              <div className="product-image-glow" />

              <motion.div
                whileHover={{
                  scale: 1.04,
                  rotate: 0.5,
                }}
                transition={{
                  type:
                    "spring",

                  stiffness:
                    180,

                  damping:
                    18,
                }}
              >
                <Image
                  src={
                    product.image
                  }
                  alt={
                    product.name
                  }
                  width={
                    500
                  }
                  height={
                    500
                  }
                  priority
                />
              </motion.div>
            </motion.div>

            {/* ============================= */}
            {/* INFORMACIÓN                   */}
            {/* ============================= */}

            <motion.div
              initial={{
                opacity: 0,
                x: 25,
              }}
              animate={{
                opacity: 1,
                x: 0,
              }}
              transition={{
                duration: 0.55,
              }}
              className="product-detail-info"
            >
              <p className="product-detail-category">
                {
                  product.category
                }
              </p>

              <h1>
                {
                  product.name
                }
              </h1>

              <p className="product-detail-price">
                S/{" "}
                {product.price.toFixed(
                  2
                )}
              </p>

              {/* ============================= */}
              {/* STOCK                         */}
              {/* ============================= */}

              <div
                className={
                  isRealOutOfStock
                    ? "product-stock-status product-stock-out"
                    : isCartStockFull
                    ? "product-stock-status product-stock-low"
                    : isLowStock
                    ? "product-stock-status product-stock-low"
                    : "product-stock-status"
                }
              >
                <span />

                {isRealOutOfStock
                  ? "Producto agotado"
                  : isCartStockFull
                  ? `Todo el stock está en tu carrito (${quantityInCart}/${product.stock})`
                  : isLowStock
                  ? `Últimas ${availableStock} ${
                      availableStock ===
                      1
                        ? "unidad disponible"
                        : "unidades disponibles"
                    }`
                  : `Stock disponible: ${availableStock} unidades`}
              </div>

              {/* DESCRIPCIÓN */}

              <p className="product-detail-description">
                {
                  product.description
                }
              </p>

              <div className="product-divider" />

              {/* ============================= */}
              {/* FEEDBACK                      */}
              {/* ============================= */}

              {feedback && (
                <div
                  className={
                    feedbackType ===
                    "success"
                      ? "product-feedback product-feedback-success"
                      : "product-feedback product-feedback-warning"
                  }
                >
                  {feedbackType ===
                  "success" ? (
                    <Check
                      size={16}
                    />
                  ) : (
                    <TriangleAlert
                      size={16}
                    />
                  )}

                  <span>
                    {feedback}
                  </span>
                </div>
              )}

              {/* ============================= */}
              {/* CANTIDAD                      */}
              {/* ============================= */}

              {!isRealOutOfStock &&
                !isCartStockFull && (
                  <>
                    <p className="product-quantity-label">
                      Cantidad
                    </p>

                    <div className="product-quantity">
                      <button
                        type="button"
                        onClick={
                          decreaseQuantity
                        }
                        disabled={
                          quantity <=
                          1
                        }
                        aria-label="Disminuir cantidad"
                      >
                        <Minus
                          size={
                            16
                          }
                        />
                      </button>

                      <input
                        type="number"
                        min={1}
                        step={1}
                        max={
                          availableStock
                        }
                        value={
                          quantity
                        }
                        onChange={(
                          e
                        ) =>
                          handleQuantityChange(
                            e
                              .target
                              .value
                          )
                        }
                        className="product-quantity-input"
                      />

                      <button
                        type="button"
                        onClick={
                          increaseQuantity
                        }
                        disabled={
                          quantity >=
                          availableStock
                        }
                        aria-label="Aumentar cantidad"
                      >
                        <Plus
                          size={
                            16
                          }
                        />
                      </button>
                    </div>

                    <p className="product-total">
                      Total referencial

                      <strong>
                        S/{" "}
                        {total.toFixed(
                          2
                        )}
                      </strong>
                    </p>
                  </>
                )}

              {/* ============================= */}
              {/* ACCIONES                      */}
              {/* ============================= */}

              <div className="product-actions">
                <button
                  type="button"
                  onClick={
                    handleAddToCart
                  }
                  disabled={
                    isRealOutOfStock
                  }
                  className={
                    isCartStockFull
                      ? "product-add-cart product-add-cart-full"
                      : "product-add-cart"
                  }
                >
                  {isRealOutOfStock ? (
                    <>
                      <ShoppingCart
                        size={
                          18
                        }
                      />

                      AGOTADO
                    </>
                  ) : isCartStockFull ? (
                    <>
                      <Check
                        size={
                          18
                        }
                      />

                      TODO EL STOCK ESTÁ EN TU CARRITO
                    </>
                  ) : (
                    <>
                      <ShoppingCart
                        size={
                          18
                        }
                      />

                      AGREGAR AL CARRITO
                    </>
                  )}
                </button>

                {!isRealOutOfStock && (
                  <a
                    href={
                      whatsappUrl
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="product-whatsapp"
                  >
                    <MessageCircle
                      size={
                        18
                      }
                    />

                    CONSULTAR POR WHATSAPP
                  </a>
                )}
              </div>

              {/* ============================= */}
              {/* BENEFICIOS                    */}
              {/* ============================= */}

              <div className="product-benefits">
                <div>
                  <ShieldCheck
                    size={
                      18
                    }
                  />

                  <span>
                    Producto original
                  </span>
                </div>

                <div>
                  <Truck
                    size={
                      18
                    }
                  />

                  <span>
                    Envíos a todo el Perú
                  </span>
                </div>

                <div>
                  <Check
                    size={
                      18
                    }
                  />

                  <span>
                    Stock actualizado
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
    </>
  );
}