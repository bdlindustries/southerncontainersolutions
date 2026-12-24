export type LocationPhotoKind = "delivery" | "build";

export type DeliveryPlace = "houma" | "belle-chasse" | "port-sulphur" | "cameron";

export type LocationPhoto = {
  src: string;
  alt: string;
  kind: LocationPhotoKind;
  deliveryPlace?: DeliveryPlace;
  width: number;
  height: number;
};

const buildAlt =
  "Finished container office built by Southern Container Solutions";

export const LOCATION_BUILD_PHOTOS: LocationPhoto[] = [
  {
    src: "/City-Pages-Pics/IMG_1042.webp",
    alt: buildAlt,
    kind: "build",
    width: 1600,
    height: 1200,
  },
  {
    src: "/City-Pages-Pics/IMG_1047.webp",
    alt: buildAlt,
    kind: "build",
    width: 1536,
    height: 2048,
  },
  {
    src: "/City-Pages-Pics/IMG_1048.webp",
    alt: buildAlt,
    kind: "build",
    width: 1536,
    height: 2048,
  },
  {
    src: "/City-Pages-Pics/IMG_8362 (2).webp",
    alt: buildAlt,
    kind: "build",
    width: 1536,
    height: 2048,
  },
  {
    src: "/City-Pages-Pics/IMG_8368 (1).webp",
    alt: buildAlt,
    kind: "build",
    width: 1536,
    height: 2048,
  },
  {
    src: "/City-Pages-Pics/IMG_8620.webp",
    alt: buildAlt,
    kind: "build",
    width: 1536,
    height: 2048,
  },
  {
    src: "/City-Pages-Pics/IMG_8624 (1).webp",
    alt: buildAlt,
    kind: "build",
    width: 1536,
    height: 2048,
  },
  {
    src: "/City-Pages-Pics/IMG_8627.webp",
    alt: buildAlt,
    kind: "build",
    width: 1536,
    height: 2048,
  },
  {
    src: "/City-Pages-Pics/IMG_8628 (1).webp",
    alt: buildAlt,
    kind: "build",
    width: 1536,
    height: 2048,
  },
  {
    src: "/City-Pages-Pics/IMG_8629.webp",
    alt: buildAlt,
    kind: "build",
    width: 1536,
    height: 2048,
  },
  {
    src: "/City-Pages-Pics/IMG_8630 (2).webp",
    alt: buildAlt,
    kind: "build",
    width: 1600,
    height: 1200,
  },
  {
    src: "/City-Pages-Pics/IMG_8631.webp",
    alt: buildAlt,
    kind: "build",
    width: 1536,
    height: 2048,
  },
  {
    src: "/City-Pages-Pics/IMG_8950.webp",
    alt: buildAlt,
    kind: "build",
    width: 1536,
    height: 2048,
  },
  {
    src: "/City-Pages-Pics/IMG_8952.webp",
    alt: buildAlt,
    kind: "build",
    width: 1536,
    height: 2048,
  },
  {
    src: "/City-Pages-Pics/IMG_8955.webp",
    alt: buildAlt,
    kind: "build",
    width: 1536,
    height: 2048,
  },
  {
    src: "/City-Pages-Pics/IMG_8956.webp",
    alt: buildAlt,
    kind: "build",
    width: 1536,
    height: 2048,
  },
  {
    src: "/City-Pages-Pics/IMG_8958.webp",
    alt: buildAlt,
    kind: "build",
    width: 1536,
    height: 2048,
  },
];

export const HOUMA_DELIVERY_PHOTOS: LocationPhoto[] = [
  {
    src: "/City-Pages-Pics/Houma-Delivery-1.webp",
    alt: "Climate-controlled container office delivered on a Houma, LA maritime staging yard",
    kind: "delivery",
    deliveryPlace: "houma",
    width: 768,
    height: 1024,
  },
  {
    src: "/City-Pages-Pics/Houma-Delivery-2.webp",
    alt: "Ground-level container office placement at a Houma, LA offshore supply base",
    kind: "delivery",
    deliveryPlace: "houma",
    width: 1024,
    height: 768,
  },
  {
    src: "/City-Pages-Pics/Houma-Delivery-3.webp",
    alt: "Tilt-bed delivery of a finished container office in Houma, LA",
    kind: "delivery",
    deliveryPlace: "houma",
    width: 768,
    height: 1024,
  },
];

export const CAMERON_DELIVERY_PHOTOS: LocationPhoto[] = [
  {
    src: "/deliveries/cameron-cp2/delivery-1.webp",
    alt: "Climate-controlled storage container delivered to a Cameron Parish LNG project site",
    kind: "delivery",
    deliveryPlace: "cameron",
    width: 768,
    height: 1024,
  },
  {
    src: "/deliveries/cameron-cp2/delivery-2.webp",
    alt: "Ground-level container unit on an industrial pad in Cameron Parish, Louisiana",
    kind: "delivery",
    deliveryPlace: "cameron",
    width: 768,
    height: 1024,
  },
  {
    src: "/deliveries/cameron-cp2/delivery-3.webp",
    alt: "Finished container build staged at a Cameron Parish jobsite",
    kind: "delivery",
    deliveryPlace: "cameron",
    width: 1024,
    height: 768,
  },
  {
    src: "/deliveries/cameron-cp2/delivery-4.webp",
    alt: "Spray foam insulated climate-controlled container delivered in Cameron Parish, Louisiana",
    kind: "delivery",
    deliveryPlace: "cameron",
    width: 768,
    height: 1024,
  },
  {
    src: "/deliveries/cameron-cp2/delivery-5.webp",
    alt: "Southern Container Solutions unit placed at a Cameron Parish LNG project",
    kind: "delivery",
    deliveryPlace: "cameron",
    width: 1024,
    height: 768,
  },
];

/** Confirmed deliveries not tied to a city page gallery (gallery / future project pages). */
export const OTHER_CONFIRMED_DELIVERY_PHOTOS: LocationPhoto[] = [
  {
    src: "/deliveries/belle-chasse/belle-chasse-40ft-container-office-yard-delivery.webp",
    alt: "40 ft container office yard delivery in Belle Chasse, Louisiana",
    kind: "delivery",
    deliveryPlace: "belle-chasse",
    width: 768,
    height: 1024,
  },
  {
    src: "/deliveries/belle-chasse/belle-chasse-industrial-container-tilt-bed-delivery.webp",
    alt: "Tilt-bed delivery of a finished container office in Belle Chasse, Louisiana",
    kind: "delivery",
    deliveryPlace: "belle-chasse",
    width: 768,
    height: 1024,
  },
  {
    src: "/deliveries/plaquemines-lng/plaquemines-lng-container-office-loading.webp",
    alt: "Container office loading for Plaquemines Parish LNG project near Port Sulphur, Louisiana",
    kind: "delivery",
    deliveryPlace: "port-sulphur",
    width: 768,
    height: 1024,
  },
  {
    src: "/deliveries/plaquemines-lng/custom-remote-office-port-sulphur-la.webp",
    alt: "Remote container office build for Port Sulphur area LNG work in Plaquemines Parish",
    kind: "delivery",
    deliveryPlace: "port-sulphur",
    width: 1024,
    height: 768,
  },
];