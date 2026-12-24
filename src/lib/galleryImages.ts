export type GalleryImage = {
  src: string;
  alt: string;
  caption?: string;
  projectSlug?: string;
  width?: number;
  height?: number;
};

/** Verified delivery and build photos from public/deliveries. */
export const GALLERY_IMAGES: GalleryImage[] = [
  {
    src: "/deliveries/belle-chasse/belle-chasse-industrial-container-tilt-bed-delivery.webp",
    alt: "Tilt-bed truck delivering a finished container office to Belle Chasse, LA",
    caption: "Tilt-bed delivery — Belle Chasse industrial yard",
    projectSlug: "belle-chasse-container-office",
    width: 768,
    height: 1024,
  },
  {
    src: "/deliveries/belle-chasse/belle-chasse-40ft-container-office-yard-delivery.webp",
    alt: "40-foot container office set on a commercial jobsite in Belle Chasse, LA",
    caption: "40′ office on site — Belle Chasse",
    projectSlug: "belle-chasse-container-office",
    width: 768,
    height: 1024,
  },
  {
    src: "/deliveries/cameron-cp2/delivery-1.webp",
    alt: "Climate-controlled container storage unit staged for delivery",
    caption: "Climate storage build — Cameron Parish",
    projectSlug: "cameron-parish-climate-storage",
    width: 768,
    height: 1024,
  },
  {
    src: "/deliveries/cameron-cp2/delivery-2.webp",
    alt: "Container unit loaded on tilt-bed trailer",
    caption: "Loaded for transport",
    projectSlug: "cameron-parish-climate-storage",
    width: 768,
    height: 1024,
  },
  {
    src: "/deliveries/cameron-cp2/delivery-3.webp",
    alt: "Container set on prepared pad at customer site",
    caption: "Ground-level placement",
    projectSlug: "cameron-parish-climate-storage",
    width: 1024,
    height: 768,
  },
  {
    src: "/deliveries/cameron-cp2/delivery-4.webp",
    alt: "Open cargo doors showing the closed-cell spray foam interior of a climate-controlled container",
    caption: "Spray-foamed interior",
    projectSlug: "cameron-parish-climate-storage",
    width: 768,
    height: 1024,
  },
  {
    src: "/deliveries/cameron-cp2/delivery-5.webp",
    alt: "Delivery crew positioning container on site",
    caption: "On-site positioning",
    projectSlug: "cameron-parish-climate-storage",
    width: 1024,
    height: 768,
  },
  {
    src: "/deliveries/plaquemines-lng/plaquemines-lng-container-office-loading.webp",
    alt: "Container office being loaded for LNG project site delivery",
    caption: "LNG project mobilization — Plaquemines Parish",
    projectSlug: "port-sulphur-lng-project-office",
    width: 768,
    height: 1024,
  },
  {
    src: "/deliveries/plaquemines-lng/custom-remote-office-port-sulphur-la.webp",
    alt: "Custom remote container office near Port Sulphur, Louisiana",
    caption: "Remote office — Port Sulphur area",
    projectSlug: "port-sulphur-lng-project-office",
    width: 1024,
    height: 768,
  },
  {
    src: "/City-Pages-Pics/Houma-Delivery-1.webp",
    alt: "Custom shipping container office delivered in Houma, LA",
    caption: "Houma maritime staging delivery",
    projectSlug: "houma-container-office",
    width: 768,
    height: 1024,
  },
  {
    src: "/City-Pages-Pics/Houma-Delivery-2.webp",
    alt: "Container office exterior on Houma jobsite",
    caption: "Houma jobsite placement",
    projectSlug: "houma-container-office",
    width: 1024,
    height: 768,
  },
  {
    src: "/City-Pages-Pics/Houma-Delivery-3.webp",
    alt: "Finished container office details on Houma delivery",
    caption: "Houma delivery detail",
    projectSlug: "houma-container-office",
    width: 768,
    height: 1024,
  },
];