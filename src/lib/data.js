import { BUILD_TO_ORDER_BADGE, normalizeAvailability } from "./siteMessages";

export const SEED_INVENTORY = [
  {
    id: "scs-20-office",
    slug: "scs-20-office",
    title: "20' Office Container",
    price: 19900,
    priceStr: "$19,900",
    stripeLink: "https://buy.stripe.com/test_placeholder",
    description:
      "Compact, climate controlled one trip office container. Ideal for jobsites, remote offices, and temporary workspaces when space and budget matter.",
    listingDescription:
      "Our 20 foot office container is a compact, climate controlled workspace built from a one trip shipping container. Designed for durability, efficiency, and comfort, it's ideal for jobsites, remote offices, or temporary workspace needs where space and budget matter.\n\nBest for jobsite offices, small business offices, temporary workspaces, and remote locations where space is limited.",
    features: [
      "2\" Closed Cell Spray Foam Insulation",
      "12,000 BTU LG Mini Split (AC & Heat)",
      "Moisture Resistant PVC Wall & Ceiling Panels",
      "LED Interior + Exterior Photocell Lighting",
      "10 Interior Outlets + 1x 20A Exterior Outlet",
      "42\" Sliding Window w/ Security Bars",
      "36\" Man Door with Deadbolt + Operational Cargo Doors",
    ],
    listingFeatures: [
      `Insulation\n2" closed cell spray foam insulation for excellent temperature control and sound reduction.`,
      "Climate Control\n12,000 BTU LG Mini Split Heat Pump (AC & Heat) with dedicated surge protection.",
      "Interior Finish\nSmooth, moisture resistant PVC wall and ceiling panels. Easy to clean, chemical resistant, and durable for long term use.",
      "Lighting\nTwo interior LED ceiling lights plus one exterior photocell light above the door for automatic operation.",
      "Electrical\nTen interior outlets throughout the space and one 20 amp exterior outlet.",
      'Windows\nOne 42" x 30" sliding window with steel security bars.',
      'Door Access\nOne 36" man door with deadbolt.\nFully operational cargo doors for loading equipment or furniture.',
    ],
    deliveryBlurb:
      "Delivery is arranged through a trusted third party carrier. Visit the Delivery page for logistics details and to request a shipping quote.",
    customizationBlurb:
      "Interested in bathrooms, additional windows, layout changes, or other upgrades? Visit our Custom Builds page to learn more.",
    availability: "Out of Stock",
    height: "standard",
    images: [],
    order: 0,
  },
  {
    id: "scs-40-office",
    slug: "scs-40-office",
    title: "40' Office Container",
    price: 27900,
    priceStr: "$27,900",
    stripeLink: "https://buy.stripe.com/test_placeholder",
    description:
      "Fully finished, climate controlled one trip office container. Ideal for job sites, commercial operations, and growing businesses that need a professional workspace fast.",
    listingDescription:
      "Our 40 foot office container is a fully finished, climate controlled workspace built from a one trip shipping container. Designed for durability, comfort, and long term use, it's ideal for job sites, remote offices, commercial operations, or temporary workspace needs.\n\nBest for: Construction sites, industrial yards, temporary offices, remote operations, and growing businesses that need a professional workspace fast.",
    features: [
      "2\" Closed Cell Spray Foam Insulation",
      "12,000 BTU LG Mini Split (AC & Heat)",
      "Moisture Resistant PVC Wall & Ceiling Panels",
      "4 LED Interior + Exterior Photocell Lighting",
      "18 Interior Outlets + 1x 20A Exterior Outlet",
      "2x 42\" Sliding Windows w/ Security Bars",
      "36\" Steel Man Door with Deadbolt + Operational Cargo Doors",
    ],
    listingFeatures: [
      `Insulation\n2" closed cell spray foam insulation for excellent temperature control, moisture resistance, and sound reduction.`,
      "Climate Control\n12,000 BTU LG mini split heat pump (AC & Heat) with dedicated surge protection.",
      "Interior Finish\nSmooth, moisture resistant PVC wall and ceiling panels. Durable, easy to clean, and resistant to mold and moisture.",
      "Lighting\nFour interior LED ceiling lights.\nOne exterior photocell light above the entry door for automatic nighttime operation.",
      "Electrical\nEighteen standard interior outlets.\nOne 20 amp exterior outlet.",
      'Windows\nTwo 42" × 30" sliding windows with steel security bars.',
      'Door Access\nOne 36" steel man door with deadbolt.\nFully operational cargo doors for loading larger items, furniture, or equipment.',
    ],
    deliveryBlurb:
      "Delivery is arranged through a trusted third party carrier. Visit the Delivery page for logistics details and to request a shipping quote.",
    customizationBlurb:
      "Interested in bathrooms, additional windows, layout changes, or other upgrades? Visit our Custom Builds page to learn more.",
    availability: "1 In Stock, Ready to Ship",
    height: "high cube",
    images: [],
    order: 1,
  },
  {
    id: "scs-40-combo",
    slug: "scs-40-combo",
    title: "40' Office / Storage Combo",
    price: 22000,
    priceStr: "$22,000",
    stripeLink: "https://buy.stripe.com/test_placeholder",
    description:
      "40' one trip unit with a full 20' office build (same spec as our 20' office) plus a dedicated 20' storage bay. Includes a partition wall with interior man door, and storage lighting and power.",
    listingDescription:
      "Our 40 foot office / storage combo starts with the same office specification as our 20' office container: insulation, climate control, PVC finish, lighting, and electrical, built into half of a 40' one trip container. The other half is strictly for storage: secure, unfinished bay space for tools, materials, and equipment. A wood studded, insulated partition wall separates the two sides, with an interior man door in that wall so you can walk from the office into storage without going outside.\n\nBest for: Job sites, contractors, and operations that need a professional office and lockable dry storage in one delivered unit.",
    features: [
      "Split 20' Office / 20' Storage (40' Shell)",
      "Office Side: Same Build Spec as 20' Office Container",
      "Insulated Wood Stud Partition + Interior Man Door to Storage",
      "Storage: 2x 4' LED Overheads + 2× 4plex Outlets",
      "2\" Spray Foam, 12k BTU Mini Split, PVC Office Finish",
      "42\" Office Window, Man Door with Deadbolt, Cargo Doors",
    ],
    listingFeatures: [
      `Layout & floorplan\nBuilt from a 40' one trip shipping container: one half is a fully finished office matching our 20' office container specification; the other half is dedicated strictly to storage, a secure, raw bay for gear and inventory (not a second finished office).`,
      `Partition & interior access\nWood studded, insulated partition wall between office and storage. An interior man door in the partition lets you access the storage room directly from the climate controlled office.`,
      `Insulation\n2" closed cell spray foam insulation for excellent temperature control and sound reduction, same approach as our 20' office build, applied for the office side and shell as specified for this model.`,
      `Climate control\n12,000 BTU LG Mini Split Heat Pump (AC & Heat) with dedicated surge protection, serving the office side.`,
      `Office interior finish\nSmooth, moisture resistant PVC wall and ceiling panels. Easy to clean, chemical resistant, and durable for long term use.`,
      `Office lighting\nTwo interior LED ceiling lights plus one exterior photocell light above the door for automatic operation.`,
      `Office electrical\nTen interior outlets throughout the office space and one 20 amp exterior outlet.`,
      `Windows (office)\nOne 42" x 30" sliding window with steel security bars.`,
      `Exterior & cargo access\nOne 36" man door with deadbolt. Fully operational cargo doors for loading the storage bay and oversized items.`,
      `Storage bay lighting & power\nTwo 4' LED overhead lights. Two 4plex outlets for power in the storage room (ideal for tools and equipment).`,
    ],
    deliveryBlurb:
      "Delivery is arranged through a trusted third party carrier. Visit the Delivery page for logistics details and to request a shipping quote.",
    customizationBlurb:
      "Interested in bathrooms, additional windows, layout changes, or other upgrades? Visit our Custom Builds page to learn more.",
    availability: BUILD_TO_ORDER_BADGE,
    height: "high cube",
    images: [],
    order: 2,
  },
  {
    id: "scs-20-climate-storage",
    slug: "scs-20-climate-storage",
    title: "20' Climate Controlled Storage Container",
    price: 11900,
    priceStr: "$11,900",
    description:
      "Insulated, climate-controlled 20 foot storage container for inventory, tools, and records that need stable humidity control.",
    availability: BUILD_TO_ORDER_BADGE,
    height: "standard",
    imageGalleryNote:
      "Photo shows the 40' unit. The 20' is half the length and standard height.",
    features: [
      '2" closed-cell spray foam insulation',
      "12,000 BTU LG mini split (AC & heat)",
      "Jobsite breaker panel",
      "1 interior outlet",
      "1 exterior GFCI outlet",
      "1 interior LED light",
      "Operational cargo doors",
    ],
    images: [],
    order: 3,
  },
  {
    id: "scs-40-climate-storage",
    slug: "scs-40-climate-storage",
    title: "40' Climate Controlled Storage Container",
    price: 15900,
    priceStr: "$15,900",
    description:
      "High cube climate-controlled storage container with spray foam insulation and LG mini-split conditioning for Gulf South jobsites.",
    availability: BUILD_TO_ORDER_BADGE,
    height: "high cube",
    features: [
      '2" closed-cell spray foam throughout',
      "12,000 BTU LG mini-split with dedicated surge protection",
      "Electrical panel with 8 breakers (4 open)",
      "1 interior outlet",
      "1 interior LED overhead light",
      "Operational cargo doors",
    ],
    images: [],
    order: 4,
  },
];

const SEED_BY_ID = new Map(SEED_INVENTORY.map((row) => [row.id, row]));

export function enrichInventoryFromSeed(rawItem) {
  const item = rawItem?.availability
    ? { ...rawItem, availability: normalizeAvailability(rawItem.availability) }
    : rawItem;
  const seed = SEED_BY_ID.get(item.id);
  if (!seed) return item;
  const listingFeatures =
    Array.isArray(item.listingFeatures) && item.listingFeatures.length > 0
      ? item.listingFeatures
      : seed.listingFeatures;
  return {
    ...item,
    listingDescription: item.listingDescription || seed.listingDescription,
    listingFeatures,
    features: Array.isArray(item.features) && item.features.length > 0 ? item.features : seed.features,
    deliveryBlurb: item.deliveryBlurb || seed.deliveryBlurb,
    customizationBlurb: item.customizationBlurb || seed.customizationBlurb,
    stripeLink: item.stripeLink || seed.stripeLink,
    priceStr: item.priceStr || seed.priceStr,
    height: item.height || seed.height,
    imageGalleryNote: item.imageGalleryNote || seed.imageGalleryNote,
  };
}

export function coerceImageList(raw) {
  if (raw == null) return [];
  if (Array.isArray(raw)) {
    return raw
      .map((s) => (s == null ? '' : String(s).trim()))
      .filter((s) => s.length > 0);
  }
  if (typeof raw === 'string') {
    const t = raw.trim();
    if (!t) return [];
    if (t.startsWith('[')) {
      try {
        return coerceImageList(JSON.parse(t));
      } catch {
        return t.length > 0 ? [t] : [];
      }
    }
    if (/\n/.test(t)) {
      return t
        .split(/\n/)
        .map((line) => line.trim())
        .filter((line) => line.length > 0);
    }
    if (t.includes(',')) {
      const parts = t.split(',').map((s) => s.trim()).filter((s) => s.length > 0);
      if (parts.length > 1) return parts;
    }
    return [t];
  }
  if (typeof raw === 'object') {
    return Object.values(raw)
      .flatMap((v) => coerceImageList(v))
      .filter((u, i, a) => a.indexOf(u) === i);
  }
  return [];
}

export function normalizeInventoryItemFromFirestore(id, data) {
  const fromImages = coerceImageList(data?.images);
  const fromImageField = coerceImageList(data?.image);
  const images = fromImages.length ? fromImages : fromImageField;
  const image = images[0] || (typeof data?.image === 'string' ? data.image.trim() : '') || '';
  return { ...data, images, image, id };
}

export function getProductPathSlug(product) {
  const slug = typeof product?.slug === 'string' ? product.slug.trim() : '';
  return slug || product?.id || '';
}

export function listingImageUrls(item) {
  if (!item) return [];
  const fromArr = coerceImageList(item.images);
  if (fromArr.length) return fromArr;
  return coerceImageList(item.image);
}
