import { PHONE_DISPLAY } from "./phone";

export const DELIVERY_STATEMENT =
  "Built in Covington, LA. Delivered across the Gulf South and the continental US.";

export const LOCATION_LINE = "Covington, LA · Viewings by appointment";

export const BUILD_TO_ORDER_BADGE = "Build to Order · 4–6 Weeks";

export const BUILD_TO_ORDER_LEAD_TIME = `Typically 4–6 weeks, often sooner. Call ${PHONE_DISPLAY} for current timing.`;

export const LEAD_TIME_ANSWER = `In-stock units are ready to ship. Custom and build-to-order units are typically 4–6 weeks, often sooner. Call ${PHONE_DISPLAY} for current timing.`;

export function isBuildToOrder(availability) {
  return /build[\s-]*to[\s-]*order/i.test(String(availability || ""));
}

export function isOutOfStock(availability) {
  return /out[\s-]*of[\s-]*stock|sold[\s-]*out/i.test(String(availability || ""));
}

/** Text for a stock badge. Empty for no value or build-to-order, so no banner is shown. */
export function availabilityBadgeText(availability) {
  const text = String(availability || "").trim();
  return !text || isBuildToOrder(text) ? "" : text;
}

/** Text for comparison tables and lists, where a cell should never be blank. */
export function availabilityTableText(availability) {
  return availabilityBadgeText(availability) || "Call for availability";
}

/** Admin-entered build-to-order badges ("3 Week Lead Time", "Quick turn around", …) all display one way. */
export function normalizeAvailability(availability) {
  return isBuildToOrder(availability) ? BUILD_TO_ORDER_BADGE : availability;
}
