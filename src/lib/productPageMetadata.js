import { formatCatalogUsd } from "@/lib/officeProducts";
import { getProductPathSlug } from "@/lib/data";
import { PHONE_DISPLAY as PHONE_META } from "@/lib/phone";


function parsePrice(product) {
  if (typeof product?.price === "number" && !Number.isNaN(product.price)) {
    return product.price;
  }
  const normalized = String(product?.priceStr || "").replace(/[^\d.]/g, "");
  const value = parseFloat(normalized);
  return Number.isFinite(value) ? value : null;
}

function priceDisplay(product) {
  if (product?.priceStr) return product.priceStr;
  const n = parsePrice(product);
  return n != null ? formatCatalogUsd(n) : null;
}

function firstSentence(text) {
  const flat = String(text || "")
    .replace(/\s+/g, " ")
    .trim();
  if (!flat) return "";
  const match = flat.match(/^[^.!?]+[.!?]?/);
  return (match ? match[0] : flat.slice(0, 100)).trim();
}

function truncateMeta(text, max = 160) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > 80 ? cut.slice(0, lastSpace) : cut).trim()}.`;
}

const TITLE_BY_ID = {
  "scs-20-office": (p) => `20' Shipping Container Office for Sale | ${priceDisplay(p)}`,
  "scs-40-office": (p) =>
    `40' High Cube Shipping Container Office for Sale | ${priceDisplay(p)}`,
  "scs-40-combo": (p) =>
    `40' Container Office & Storage Combo for Sale | ${priceDisplay(p)}`,
  "scs-20-climate-storage": (p) =>
    `20' Climate-Controlled Storage Container for Sale | ${priceDisplay(p)}`,
  "scs-40-climate-storage": (p) =>
    `40' High Cube Climate-Controlled Storage Container | ${priceDisplay(p)}`,
  T9zMYdawbuAyL4Lh9Mq1: (p) =>
    `20' Climate-Controlled Storage Container for Sale | ${priceDisplay(p)}`,
  C2k0uxNu5N8fNWRdGaTC: (p) =>
    `40' High Cube Climate-Controlled Storage Container | ${priceDisplay(p)}`,
};

export function buildProductPageTitle(product) {
  const builder = TITLE_BY_ID[product?.id];
  let title = builder
    ? builder(product)
    : `${product?.title || "Product"} for Sale | ${priceDisplay(product) || "Call"}`;

  if (title.length > 65 && title.includes("High Cube ")) {
    title = title.replace("High Cube ", "");
  }
  if (title.length > 65 && title.includes("High cube ")) {
    title = title.replace("High cube ", "");
  }

  return title;
}

export function buildProductPageDescription(product) {
  const price = priceDisplay(product) || "Call for price";
  const lead = firstSentence(
    product?.description || product?.listingDescription || product?.title,
  );
  const base = `${lead} ${price} + freight. Built in Covington, LA. ${PHONE_META}.`;
  return truncateMeta(base.replace(/\s+/g, " ").trim());
}

export function buildProductCanonicalPath(product) {
  return `/shop/${getProductPathSlug(product)}`;
}