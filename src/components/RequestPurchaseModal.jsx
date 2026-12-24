"use client";

import { useEffect, useState } from "react";
import { AlertTriangle, FileText, X } from "lucide-react";
import { LEAD_ERROR_MESSAGE, buildLeadSubject, submitLead } from "@/lib/leads";

const SITE_CONDITIONS = [
  "Hard Gravel/Concrete",
  "Packed Dirt",
  "Grass/Field",
];

const INITIAL_FORM = {
  name: "",
  company: "",
  email: "",
  phone: "",
  zip: "",
  siteConditions: SITE_CONDITIONS[0],
};

export default function RequestPurchaseModal({ open, onClose, onSuccess, product }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [status, setStatus] = useState("idle");
  const resetKey = open ? (product?.id ?? "") : null;
  const [prevResetKey, setPrevResetKey] = useState(null);

  if (resetKey !== prevResetKey) {
    setPrevResetKey(resetKey);
    if (resetKey !== null) {
      setForm(INITIAL_FORM);
      setStatus("idle");
    }
  }

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape" && status !== "submitting") onClose();
    };
    document.body.style.overflow = "hidden";
    document.body.dataset.purchaseModalOpen = "";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      delete document.body.dataset.purchaseModalOpen;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose, status]);

  if (!open || !product) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === "submitting") return;
    setStatus("submitting");

    const formData = {
      name: form.name.trim(),
      company: form.company.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      zip: form.zip.trim(),
      siteConditions: form.siteConditions,
      productId: product.id,
      productTitle: product.title,
      productPrice: product.priceStr || "",
    };

    const ok = await submitLead({
      lead: { ...formData, formType: "purchase-request" },
      subject: buildLeadSubject("Purchase request", {
        name: formData.name,
        email: formData.email,
        product: formData.productTitle,
      }),
      emailFields: {
        formType: "purchase-request",
        name: formData.name,
        company: formData.company || "—",
        email: formData.email,
        phone: formData.phone,
        deliveryZip: formData.zip,
        siteConditions: formData.siteConditions,
        product: formData.productTitle,
        productId: formData.productId,
        price: formData.productPrice,
      },
    });
    if (!ok) {
      setStatus("error");
      return;
    }
    setForm(INITIAL_FORM);
    setStatus("idle");
    onClose();
    onSuccess?.();
  };

  const inputCls =
    "w-full bg-white border border-line rounded px-4 py-3 text-ink placeholder:text-subtle outline-none focus:border-rust focus:ring-2 focus:ring-rust transition-colors";
  const labelCls = "block text-xs font-bold text-subtle uppercase tracking-wider mb-2";

  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4">
      <button
        type="button"
        aria-label="Close dialog"
        className="absolute inset-0 bg-charcoal/80 backdrop-blur-sm"
        onClick={status === "submitting" ? undefined : onClose}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="purchase-modal-title"
        className="relative w-full sm:max-w-lg max-h-[92vh] overflow-y-auto bg-white text-ink border border-edge rounded-t sm:rounded animate-in fade-in slide-in-from-bottom-4 duration-200"
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-edge bg-white px-6 py-5">
          <div>
            <p className="text-xs font-extrabold text-accent uppercase tracking-widest mb-1">Request Purchase</p>
            <h2 id="purchase-modal-title" className="text-xl font-extrabold text-ink leading-tight">
              {product.title}
            </h2>
            {product.priceStr && (
              <p className="text-sm font-bold text-subtle mt-1">
                <span className="font-display font-extrabold text-accent">{product.priceStr}</span> <span className="text-subtle">+ freight</span>
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={status === "submitting"}
            className="shrink-0 rounded p-2 text-subtle hover:bg-concrete hover:text-ink transition-colors disabled:opacity-50"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-6 py-6">
          <p className="text-sm text-subtle mb-6 leading-relaxed">
            Submit your details and we will quote exact freight to your delivery ZIP before issuing a final invoice.
          </p>

          {status === "error" && (
            <div role="alert" className="mb-5 flex items-start gap-3 rounded border border-red-700 bg-red-50 px-4 py-3 text-sm text-red-800">
              <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
              <span>{LEAD_ERROR_MESSAGE}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="rp-name" className={labelCls}>First &amp; Last Name *</label>
              <input
                id="rp-name"
                name="name"
                required
                type="text"
                autoComplete="name"
                className={inputCls}
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              />
            </div>

            <div>
              <label htmlFor="rp-company" className={labelCls}>Company Name</label>
              <input
                id="rp-company"
                name="organization"
                type="text"
                autoComplete="organization"
                className={inputCls}
                value={form.company}
                onChange={(e) => setForm((f) => ({ ...f, company: e.target.value }))}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="rp-email" className={labelCls}>Email Address *</label>
                <input
                  id="rp-email"
                  name="email"
                  required
                  type="email"
                  autoComplete="email"
                  className={inputCls}
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                />
              </div>
              <div>
                <label htmlFor="rp-phone" className={labelCls}>Phone Number *</label>
                <input
                  id="rp-phone"
                  name="tel"
                  required
                  type="tel"
                  autoComplete="tel"
                  className={inputCls}
                  value={form.phone}
                  onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                />
              </div>
            </div>

            <div>
              <label htmlFor="rp-zip" className={labelCls}>Delivery ZIP Code *</label>
              <input
                id="rp-zip"
                name="postal-code"
                required
                type="text"
                inputMode="numeric"
                autoComplete="postal-code"
                className={inputCls}
                value={form.zip}
                onChange={(e) => setForm((f) => ({ ...f, zip: e.target.value }))}
              />
            </div>

            <div>
              <label htmlFor="rp-site" className={labelCls}>Site Conditions *</label>
              <select
                id="rp-site"
                name="siteConditions"
                required
                className={inputCls}
                value={form.siteConditions}
                onChange={(e) => setForm((f) => ({ ...f, siteConditions: e.target.value }))}
              >
                {SITE_CONDITIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              disabled={status === "submitting"}
              className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-60 py-4 text-base transition-colors"
            >
              <FileText className="w-5 h-5" />
              {status === "submitting" ? "Submitting..." : "Submit Purchase Request"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
