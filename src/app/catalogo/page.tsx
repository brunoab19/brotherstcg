"use client";

import Header from "@/components/Header";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import {
  Search,
  ChevronDown,
  ArrowRight,
} from "lucide-react";

const products = [
  {
    id: 1,
    name: "Chaos Rising ETB",
    slug: "chaos-rising-etb",
    category: "ETB",
    price: 349.9,
    stock: 6,
    image: "/products/chaos-rising-etb.png",
  },
  {
    id: 2,
    name: "Booster Bundle",
    slug: "booster-bundle",
    category: "Booster Bundles",
    price: 119.9,
    stock: 12,
    image: "/products/booster-bundle.png",
  },
  {
    id: 3,
    name: "Dragon Shield Dual Matte",
    slug: "dragon-shield-dual-matte",
    category: "Sleeves",
    price: 69.9,
    stock: 20,
    image: "/products/dragon-shield.png",
  },
  {
    id: 4,
    name: "Perfect Fit Sleeves",
    slug: "perfect-fit-sleeves",
    category: "Sleeves",
    price: 18.9,
    stock: 30,
    image: "/products/perfect-fit.png",
  },
  {
    id: 5,
    name: "Pitch Black Display",
    slug: "pitch-black-display",
    category: "Displays",
    price: 599.9,
    stock: 4,
    image: "/products/pitch-black-display.png",
  },
  {
    id: 6,
    name: "Top Loader 35pt",
    slug: "top-loader-35pt",
    category: "Accesorios",
    price: 9.9,
    stock: 100,
    image: "/products/top-loader.png",
  },
  {
    id: 7,
    name: "Binder 9 Pocket",
    slug: "binder-9-pocket",
    category: "Accesorios",
    price: 89.9,
    stock: 0,
    image: "/products/binder.png",
  },
  {
    id: 8,
    name: "Dragon Shield Black",
    slug: "dragon-shield-black",
    category: "Sleeves",
    price: 69.9,
    stock: 3,
    image: "/products/dragon-shield-black.png",
  },
];

const categories = [
  "Todos",
  "ETB",
  "Booster Bundles",
  "Displays",
  "Sleeves",
  "Accesorios",
];

export default function CatalogoPage() {
  const [search, setSearch] = useState("");

  const [selectedCategory, setSelectedCategory] =
    useState("Todos");

  const [sortBy, setSortBy] =
    useState("recent");

  const [sortOpen, setSortOpen] =
    useState(false);

  const filteredProducts = products
    .filter((product) => {
      const matchesSearch =
        product.name
          .toLowerCase()
          .includes(
            search.toLowerCase()
          );

      const matchesCategory =
        selectedCategory === "Todos" ||
        product.category ===
          selectedCategory;

      return (
        matchesSearch &&
        matchesCategory
      );
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "price-low":
          return a.price - b.price;

        case "price-high":
          return b.price - a.price;

        case "name":
          return a.name.localeCompare(
            b.name
          );

        case "stock":
          return b.stock - a.stock;

        default:
          return b.id - a.id;
      }
    });

  const sortLabel = {
    recent: "Más recientes",
    "price-low":
      "Precio: menor a mayor",
    "price-high":
      "Precio: mayor a menor",
    name: "Nombre A-Z",
    stock: "Mayor stock",
  }[sortBy];

  return (
    <>
      <Header />

      <main className="catalog-page">
        <section className="page-shell catalog-container">
          {/* CABECERA */}

          <div className="catalog-heading">
            <div>
              <p className="catalog-eyebrow">
                BROTHERS TCG
              </p>

              <h1>
                Catálogo
              </h1>

              <p className="catalog-description">
                Explora todos nuestros
                productos disponibles.
              </p>
            </div>

            <div className="catalog-count">
              {
                filteredProducts.length
              }{" "}
              {filteredProducts.length ===
              1
                ? "producto"
                : "productos"}
            </div>
          </div>

          {/* CONTROLES */}

          <div className="catalog-controls">
            {/* BUSCADOR */}

            <div className="catalog-search">
              <Search size={18} />

              <input
                type="text"
                placeholder="Buscar productos..."
                value={search}
                onChange={(e) =>
                  setSearch(
                    e.target.value
                  )
                }
              />
            </div>

            {/* ORDENAMIENTO */}

            <div className="catalog-sort-wrapper">
              <button
                className="catalog-sort"
                onClick={() =>
                  setSortOpen(
                    !sortOpen
                  )
                }
              >
                <span>
                  {sortLabel}
                </span>

                <ChevronDown
                  size={15}
                  className={
                    sortOpen
                      ? "catalog-sort-chevron catalog-sort-chevron-open"
                      : "catalog-sort-chevron"
                  }
                />
              </button>

              {sortOpen && (
                <div className="catalog-sort-menu">
                  <SortOption
                    label="Más recientes"
                    value="recent"
                    current={
                      sortBy
                    }
                    onSelect={(
                      value
                    ) => {
                      setSortBy(
                        value
                      );

                      setSortOpen(
                        false
                      );
                    }}
                  />

                  <SortOption
                    label="Precio: menor a mayor"
                    value="price-low"
                    current={
                      sortBy
                    }
                    onSelect={(
                      value
                    ) => {
                      setSortBy(
                        value
                      );

                      setSortOpen(
                        false
                      );
                    }}
                  />

                  <SortOption
                    label="Precio: mayor a menor"
                    value="price-high"
                    current={
                      sortBy
                    }
                    onSelect={(
                      value
                    ) => {
                      setSortBy(
                        value
                      );

                      setSortOpen(
                        false
                      );
                    }}
                  />

                  <SortOption
                    label="Nombre A-Z"
                    value="name"
                    current={
                      sortBy
                    }
                    onSelect={(
                      value
                    ) => {
                      setSortBy(
                        value
                      );

                      setSortOpen(
                        false
                      );
                    }}
                  />

                  <SortOption
                    label="Mayor stock"
                    value="stock"
                    current={
                      sortBy
                    }
                    onSelect={(
                      value
                    ) => {
                      setSortBy(
                        value
                      );

                      setSortOpen(
                        false
                      );
                    }}
                  />
                </div>
              )}
            </div>
          </div>

          {/* CATEGORÍAS */}

          <div className="catalog-filters">
            {categories.map(
              (category) => (
                <button
                  key={
                    category
                  }
                  onClick={() =>
                    setSelectedCategory(
                      category
                    )
                  }
                  className={
                    selectedCategory ===
                    category
                      ? "catalog-filter catalog-filter-active"
                      : "catalog-filter"
                  }
                >
                  {category}
                </button>
              )
            )}
          </div>

          {/* PRODUCTOS */}

          <div className="catalog-grid">
            {filteredProducts.map(
              (product) => (
                <CatalogProductCard
                  key={
                    product.id
                  }
                  product={
                    product
                  }
                />
              )
            )}
          </div>
        </section>
      </main>
    </>
  );
}

/* ============================= */
/* PRODUCT CARD                  */
/* ============================= */

function CatalogProductCard({
  product,
}: {
  product: {
    id: number;
    name: string;
    slug: string;
    category: string;
    price: number;
    stock: number;
    image: string;
  };
}) {
  const isOutOfStock =
    product.stock === 0;

  const isLowStock =
    product.stock > 0 &&
    product.stock <= 4;

  return (
    <article className="catalog-card">
      <Link
        href={`/producto/${product.slug}`}
        className="catalog-card-link"
      >
        <div className="catalog-card-image">
          <Image
            src={
              product.image
            }
            alt={
              product.name
            }
            width={240}
            height={240}
          />

          {isOutOfStock && (
            <span className="catalog-badge catalog-badge-out">
              Agotado
            </span>
          )}

          {isLowStock && (
            <span className="catalog-badge catalog-badge-low">
              Últimas unidades
            </span>
          )}
        </div>

        <div className="catalog-card-content">
          <p className="catalog-card-category">
            {
              product.category
            }
          </p>

          <h2>
            {product.name}
          </h2>

          <div className="catalog-card-bottom">
            <div>
              <strong>
                S/{" "}
                {product.price.toFixed(
                  2
                )}
              </strong>

              <span
                className={
                  isOutOfStock
                    ? "catalog-stock catalog-stock-out"
                    : isLowStock
                    ? "catalog-stock catalog-stock-low"
                    : "catalog-stock"
                }
              >
                {isOutOfStock
                  ? "Sin stock"
                  : `Stock: ${product.stock}`}
              </span>
            </div>

            <div className="catalog-card-arrow">
              <ArrowRight
                size={17}
              />
            </div>
          </div>
        </div>
      </Link>
    </article>
  );
}

/* ============================= */
/* SORT OPTION                   */
/* ============================= */

function SortOption({
  label,
  value,
  current,
  onSelect,
}: {
  label: string;
  value: string;
  current: string;
  onSelect: (
    value: string
  ) => void;
}) {
  return (
    <button
      className={
        current === value
          ? "catalog-sort-option catalog-sort-option-active"
          : "catalog-sort-option"
      }
      onClick={() =>
        onSelect(value)
      }
    >
      {label}
    </button>
  );
}