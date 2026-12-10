"use client";

import { useState, useSyncExternalStore } from "react";
import { CatalogNavbar } from "@/components/CatalogNavbar";
import { CatalogHero } from "@/components/CatalogHero";
import { SpotlightDealSection } from "@/components/SpotlightDealSection";
import { CatalogGridSection } from "@/components/CatalogGridSection";
import { MerchandisingColumnsSection } from "@/components/MerchandisingColumnsSection";
import { ProductDetailDrawer } from "@/components/ProductDetailDrawer";
import { BagDrawer, type BagLineItem } from "@/components/BagDrawer";
import { HowItWorksAndFooter } from "@/components/HowItWorksAndFooter";
import {
  ALL_SIZES,
  CATEGORIES,
  PRODUCTS,
  type CatalogProduct,
  type ProductCategory,
  type SizeOption,
} from "@/data/catalog";

const FILTER_EVENT = "casatrama:filter-change";

function subscribeToUrl(callback: () => void) {
  window.addEventListener("popstate", callback);
  window.addEventListener(FILTER_EVENT, callback);
  return () => {
    window.removeEventListener("popstate", callback);
    window.removeEventListener(FILTER_EVENT, callback);
  };
}

function getQuerySnapshot(): string {
  return window.location.search;
}

function getServerQuerySnapshot(): string {
  return "";
}

export default function CatalogPage() {
  const searchString = useSyncExternalStore(
    subscribeToUrl,
    getQuerySnapshot,
    getServerQuerySnapshot
  );

  const [inspected, setInspected] = useState<{
    product: CatalogProduct;
    colorIndex: number;
  } | null>(null);
  const [bagOpen, setBagOpen] = useState(false);
  const [bagItems, setBagItems] = useState<BagLineItem[]>([]);

  const params = new URLSearchParams(searchString);
  const rawCategory = params.get("categoria");
  const activeCategory: "Tudo" | ProductCategory =
    rawCategory && CATEGORIES.includes(rawCategory as "Tudo" | ProductCategory)
      ? (rawCategory as "Tudo" | ProductCategory)
      : "Tudo";

  const rawSize = params.get("tamanho");
  const activeSize: SizeOption | null =
    rawSize && ALL_SIZES.includes(rawSize as SizeOption)
      ? (rawSize as SizeOption)
      : null;

  const searchQuery = params.get("busca") ?? "";

  const updateUrlParam = (key: string, value: string | null) => {
    const url = new URL(window.location.href);
    if (!value || value === "Tudo") {
      url.searchParams.delete(key);
    } else {
      url.searchParams.set(key, value);
    }
    window.history.replaceState({}, "", url.toString());
    window.dispatchEvent(new Event(FILTER_EVENT));
  };

  const clearAllFilters = () => {
    const url = new URL(window.location.href);
    url.searchParams.delete("categoria");
    url.searchParams.delete("tamanho");
    url.searchParams.delete("busca");
    window.history.replaceState({}, "", url.toString());
    window.dispatchEvent(new Event(FILTER_EVENT));
  };

  const addToBag = ({
    product,
    colorIndex,
    size,
    quantity,
  }: {
    product: CatalogProduct;
    colorIndex: number;
    size: SizeOption;
    quantity: number;
  }) => {
    const key = `${product.id}::${colorIndex}::${size}`;
    setBagItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { key, product, colorIndex, size, quantity }];
    });
  };

  const handleQuickAdd = (product: CatalogProduct, colorIndex: number) => {
    const defaultSize: SizeOption = product.sizes.includes("M")
      ? "M"
      : product.sizes[0];
    addToBag({ product, colorIndex, size: defaultSize, quantity: 1 });
  };

  const handleUpdateQuantity = (key: string, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((item) =>
          item.key === key
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setBagItems((prev) => prev.filter((item) => item.key !== key));
  };

  const totalBagCount = bagItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      <CatalogNavbar
        bagCount={totalBagCount}
        searchQuery={searchQuery}
        activeCategory={activeCategory}
        onSearchChange={(val) => updateUrlParam("busca", val)}
        onSelectCategory={(cat) => updateUrlParam("categoria", cat)}
        onOpenBag={() => setBagOpen(true)}
      />

      <main className="flex-1">
        <CatalogHero
          onSelectCategory={(cat) => updateUrlParam("categoria", cat)}
        />

        <SpotlightDealSection
          product={PRODUCTS[0]}
          onInspectProduct={(product, colorIndex = 0) =>
            setInspected({ product, colorIndex })
          }
          onQuickAddBag={handleQuickAdd}
        />

        <CatalogGridSection
          products={PRODUCTS}
          activeCategory={activeCategory}
          activeSize={activeSize}
          searchQuery={searchQuery}
          onSelectCategory={(cat) => updateUrlParam("categoria", cat)}
          onSelectSize={(size) => updateUrlParam("tamanho", size)}
          onClearFilters={clearAllFilters}
          onInspectProduct={(product, colorIndex = 0) =>
            setInspected({ product, colorIndex })
          }
          onQuickAddBag={handleQuickAdd}
        />

        <MerchandisingColumnsSection
          products={PRODUCTS}
          onInspectProduct={(product, colorIndex = 0) =>
            setInspected({ product, colorIndex })
          }
          onQuickAddBag={handleQuickAdd}
        />

        <HowItWorksAndFooter />
      </main>

      <ProductDetailDrawer
        key={
          inspected ? `${inspected.product.id}-${inspected.colorIndex}` : "closed"
        }
        product={inspected?.product ?? null}
        initialColorIndex={inspected?.colorIndex ?? 0}
        onClose={() => setInspected(null)}
        onAddToBag={addToBag}
        onOpenBag={() => setBagOpen(true)}
      />

      <BagDrawer
        isOpen={bagOpen}
        items={bagItems}
        onClose={() => setBagOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearBag={() => setBagItems([])}
      />
    </>
  );
}
