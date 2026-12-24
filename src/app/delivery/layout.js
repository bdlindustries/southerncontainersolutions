import { pageOpenGraph } from "@/lib/pageOpenGraph";

export const metadata = {
  title: "Container Office Delivery Quotes | Southern Container Solutions",
  description:
    "Delivery quotes for container offices built in Covington, LA and delivered across the Gulf South and the continental US. Tilt-bed freight, no markups.",
  alternates: {
    canonical: "/delivery",
  },
  openGraph: pageOpenGraph("/delivery"),
};

export default function DeliveryLayout({ children }) {
  return children;
}
