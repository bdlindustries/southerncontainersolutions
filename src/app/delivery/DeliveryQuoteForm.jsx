"use client";

import { useState } from "react";
import { AlertTriangle, CheckCircle2 } from "lucide-react";
import { LEAD_ERROR_MESSAGE, LEAD_SUCCESS_MESSAGE, buildLeadSubject, submitLead } from "@/lib/leads";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/phone";
import { SHOP_PRODUCT_FORM_OPTIONS } from "@/lib/productSpecs";

export default function DeliveryQuoteForm() {
  const [formData, setFormData] = useState({ name: '', phone: '', company: '', email: '', product: '', address: '', type: 'Commercial', message: '' });
  const [status, setStatus] = useState('idle');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === 'submitting') return;
    setStatus('submitting');
    const ok = await submitLead({
      lead: {
        ...formData,
        name: formData.name.trim(),
        phone: formData.phone.trim(),
        company: formData.company.trim(),
        formType: 'delivery-quote',
      },
      subject: buildLeadSubject('Delivery quote', {
        name: formData.name,
        email: formData.email,
        product: SHOP_PRODUCT_FORM_OPTIONS.find((opt) => opt.value === formData.product)?.label,
      }),
      emailFields: {
        formType: 'delivery-quote',
        name: formData.name.trim(),
        phone: formData.phone.trim(),
        company: formData.company.trim(),
        email: formData.email.trim(),
        product: formData.product.trim(),
        address: formData.address.trim(),
        type: formData.type,
        message: formData.message.trim(),
      },
    });
    setStatus(ok ? 'success' : 'error');
  };

  if (status === 'success') {
    return (
      <div className="text-center py-12" role="status">
        <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-4" />
        <h3 className="text-2xl font-bold mb-2">Request Sent</h3>
        <p className="text-subtle">{LEAD_SUCCESS_MESSAGE}</p>
        <p className="text-subtle mt-4">
          Need it sooner? Call{" "}
          <a href={PHONE_TEL} className="font-bold text-accent hover:underline">{PHONE_DISPLAY}</a>.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <h3 className="text-xl font-extrabold mb-4">Request a Delivery Quote</h3>
      {status === 'error' && (
        <div role="alert" className="flex items-start gap-3 rounded border border-red-700 bg-red-50 px-4 py-3 text-sm text-red-800">
          <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden />
          <span>{LEAD_ERROR_MESSAGE}</span>
        </div>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="dq-email" className="block text-xs font-bold text-subtle uppercase mb-2">Email (Required)</label>
          <input id="dq-email" name="email" required type="email" autoComplete="email" className="w-full bg-white border border-edge rounded p-3 focus:border-rust focus:ring-2 focus:ring-rust outline-none" onChange={e => setFormData({...formData, email: e.target.value})} />
        </div>
        <div>
          <label htmlFor="dq-phone" className="block text-xs font-bold text-subtle uppercase mb-2">Phone</label>
          <input id="dq-phone" name="phone" type="tel" autoComplete="tel" aria-describedby="dq-phone-hint" className="w-full bg-white border border-edge rounded p-3 focus:border-rust focus:ring-2 focus:ring-rust outline-none" onChange={e => setFormData({...formData, phone: e.target.value})} />
          <p id="dq-phone-hint" className="text-xs text-subtle mt-1.5">Optional. Fastest way to get a freight quote.</p>
        </div>
        <div>
          <label htmlFor="dq-name" className="block text-xs font-bold text-subtle uppercase mb-2">Name <span className="normal-case font-medium">(optional)</span></label>
          <input id="dq-name" name="name" type="text" autoComplete="name" className="w-full bg-white border border-edge rounded p-3 focus:border-rust focus:ring-2 focus:ring-rust outline-none" onChange={e => setFormData({...formData, name: e.target.value})} />
        </div>
        <div>
          <label htmlFor="dq-company" className="block text-xs font-bold text-subtle uppercase mb-2">Company <span className="normal-case font-medium">(optional)</span></label>
          <input id="dq-company" name="company" type="text" autoComplete="organization" className="w-full bg-white border border-edge rounded p-3 focus:border-rust focus:ring-2 focus:ring-rust outline-none" onChange={e => setFormData({...formData, company: e.target.value})} />
        </div>
        <div className="md:col-span-2">
          <label className="block text-xs font-bold text-subtle uppercase mb-2">Product Interested In</label>
          <select
            required
            className="w-full bg-white border border-edge rounded p-3 focus:border-rust focus:ring-2 focus:ring-rust outline-none"
            defaultValue=""
            onChange={(e) => setFormData({ ...formData, product: e.target.value })}
          >
            <option value="" disabled>
              Select a product
            </option>
            {SHOP_PRODUCT_FORM_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div>
        <label className="block text-xs font-bold text-subtle uppercase mb-2">Delivery Address / Zip Code</label>
        <input required type="text" className="w-full bg-white border border-edge rounded p-3 focus:border-rust focus:ring-2 focus:ring-rust outline-none" onChange={e => setFormData({...formData, address: e.target.value})} />
      </div>
      <div className="flex items-center space-x-6">
        <label className="flex items-center space-x-2 cursor-pointer">
          <input type="radio" name="locType" value="Commercial" defaultChecked className="accent-rust" onChange={e => setFormData({...formData, type: e.target.value})} />
          <span className="font-bold text-sm">Commercial Address</span>
        </label>
        <label className="flex items-center space-x-2 cursor-pointer">
          <input type="radio" name="locType" value="Residential" className="accent-rust" onChange={e => setFormData({...formData, type: e.target.value})} />
          <span className="font-bold text-sm">Residential Address</span>
        </label>
      </div>
      <div>
        <label className="block text-xs font-bold text-subtle uppercase mb-2">Message / Site Details</label>
        <textarea rows={3} className="w-full bg-white border border-edge rounded p-3 focus:border-rust focus:ring-2 focus:ring-rust outline-none" onChange={e => setFormData({...formData, message: e.target.value})}></textarea>
      </div>
      <button type="submit" disabled={status === 'submitting'} className="btn-primary disabled:opacity-60 px-8 py-4 transition-colors">
        {status === 'submitting' ? 'Submitting...' : 'Send Delivery Info'}
      </button>
    </form>
  );
}
