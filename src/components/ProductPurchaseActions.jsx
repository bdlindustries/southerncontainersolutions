"use client";

import { useState } from "react";
import { CheckCircle2, FileText } from "lucide-react";
import RequestPurchaseModal from "./RequestPurchaseModal";
import { LEAD_SUCCESS_MESSAGE } from "@/lib/leads";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/phone";

export default function ProductPurchaseActions({ product }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSuccess = () => {
    setShowSuccess(true);
  };

  return (
    <div className="space-y-4">
      {showSuccess && (
        <div role="status" className="rounded border border-green-200 bg-green-50 p-5 flex gap-3">
          <CheckCircle2 className="w-6 h-6 text-green-600 shrink-0 mt-0.5" />
          <div className="text-ink leading-relaxed">
            <p>{LEAD_SUCCESS_MESSAGE}</p>
            <p className="mt-2">
              Need it sooner? Call{" "}
              <a href={PHONE_TEL} className="font-bold text-accent hover:underline">{PHONE_DISPLAY}</a>.
            </p>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setModalOpen(true)}
        className="btn-primary w-full py-4 text-lg transition-all text-center flex items-center justify-center gap-2"
      >
        Request Purchase <FileText className="w-5 h-5" />
      </button>

      <RequestPurchaseModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSuccess={handleSuccess}
        product={product}
      />
    </div>
  );
}
