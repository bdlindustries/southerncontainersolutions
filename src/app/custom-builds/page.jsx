"use client";
import { useState } from "react";
import Link from "next/link";
import { AlertTriangle, CheckCircle2, BookOpen, ArrowRight } from "lucide-react";
import { LEAD_ERROR_MESSAGE, LEAD_SUCCESS_MESSAGE, buildLeadSubject, submitLead } from "@/lib/leads";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/phone";
import ScsImage from "@/components/ScsImage";

const SIZE_SUBJECT_LABELS = { "20ft": "20' Container", "40ft": "40' Container" };

export default function CustomBuildsPage() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', details: '', size: '20ft' });
  const [status, setStatus] = useState('idle');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === 'submitting') return;
    setStatus('submitting');
    const ok = await submitLead({
      lead: { ...formData, formType: 'custom-build-quote' },
      subject: buildLeadSubject('Custom build', {
        name: formData.name,
        email: formData.email,
        product: SIZE_SUBJECT_LABELS[formData.size],
      }),
      emailFields: {
        formType: 'custom-build-quote',
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        size: formData.size,
        details: formData.details.trim(),
      },
    });
    setStatus(ok ? 'success' : 'error');
  };

  return (
    <div className="bg-bone min-h-screen py-20 text-ink animate-in fade-in duration-300">
      <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6">Custom Shipping Container Builds</h1>
          <p className="text-subtle text-lg mb-10 leading-relaxed">
            Need an extra window, custom door placement, a half bath, or an electrical upgrade? We handle straightforward modifications to our standard units to fit your exact needs.             Describe your project, and we&apos;ll provide a firm quote.
          </p>
          <figure className="mb-10">
            <div className="relative aspect-[16/10] rounded overflow-hidden border border-edge bg-concrete">
              <ScsImage
                src="/deliveries/cameron-cp2/delivery-4.webp"
                alt="Open cargo doors showing the closed-cell spray foam interior of a climate-controlled container"
                fill
                sizes="(min-width: 1280px) 600px, (min-width: 1024px) 45vw, 100vw"
                priority
                className="object-cover object-[center_45%]"
              />
            </div>
            <figcaption className="text-xs text-subtle font-bold uppercase tracking-widest mt-3">
              Closed-cell spray foam inside a climate-controlled build
            </figcaption>
          </figure>
          <div className="space-y-8">
            <div className="flex">
              <div className="w-12 h-12 bg-concrete rounded-full flex items-center justify-center flex-shrink-0 mr-4 border border-edge"><span className="font-extrabold text-accent">1</span></div>
              <div><h4 className="text-xl font-bold mb-2">Submit Your Needs</h4><p className="text-subtle">Tell us what you need added or changed from our standard layouts. We review requests daily.</p></div>
            </div>
            <div className="flex">
              <div className="w-12 h-12 bg-concrete rounded-full flex items-center justify-center flex-shrink-0 mr-4 border border-edge"><span className="font-extrabold text-accent">2</span></div>
              <div><h4 className="text-xl font-bold mb-2">Quote & Timeline</h4><p className="text-subtle">We provide a straightforward, firm price quote and a realistic timeline for your build.</p></div>
            </div>
            <div className="flex">
              <div className="w-12 h-12 bg-concrete rounded-full flex items-center justify-center flex-shrink-0 mr-4 border border-edge"><span className="font-extrabold text-accent">3</span></div>
              <div><h4 className="text-xl font-bold mb-2">Fabrication</h4><p className="text-subtle">Your unit is modified at our Covington facility, inspected, and shipped directly to your site.</p></div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded p-8 md:p-10 border border-edge relative">
          {status === 'success' ? (
            <div className="text-center py-12" role="status">
              <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-4" />
              <h3 className="text-3xl font-extrabold mb-2">Request Received</h3>
              <p className="text-subtle">{LEAD_SUCCESS_MESSAGE}</p>
              <p className="text-subtle mt-4">
                Need it sooner? Call{" "}
                <a href={PHONE_TEL} className="font-bold text-accent hover:underline">{PHONE_DISPLAY}</a>.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <h3 className="text-2xl font-extrabold mb-6 border-b border-edge pb-4">Request a Quote</h3>
              {status === 'error' && (
                <div role="alert" className="flex items-start gap-3 rounded border border-red-700 bg-red-50 px-4 py-3 text-sm text-red-800">
                  <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden />
                  <span>{LEAD_ERROR_MESSAGE}</span>
                </div>
              )}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="cb-name" className="block text-xs font-bold text-subtle uppercase tracking-wider mb-2">Full Name</label>
                  <input id="cb-name" name="name" autoComplete="name" required type="text" className="w-full bg-white border border-line rounded p-4 text-ink outline-none focus:border-rust focus:ring-2 focus:ring-rust" onChange={e => setFormData({...formData, name: e.target.value})} />
                </div>
                <div>
                  <label htmlFor="cb-phone" className="block text-xs font-bold text-subtle uppercase tracking-wider mb-2">Phone</label>
                  <input id="cb-phone" name="phone" autoComplete="tel" required type="tel" className="w-full bg-white border border-line rounded p-4 text-ink outline-none focus:border-rust focus:ring-2 focus:ring-rust" onChange={e => setFormData({...formData, phone: e.target.value})} />
                </div>
              </div>
              <div>
                <label htmlFor="cb-email" className="block text-xs font-bold text-subtle uppercase tracking-wider mb-2">Email</label>
                <input id="cb-email" name="email" autoComplete="email" required type="email" className="w-full bg-white border border-line rounded p-4 text-ink outline-none focus:border-rust focus:ring-2 focus:ring-rust" onChange={e => setFormData({...formData, email: e.target.value})} />
              </div>
              <div>
                <label htmlFor="cb-size" className="block text-xs font-bold text-subtle uppercase tracking-wider mb-2">Container Size</label>
                <select id="cb-size" name="size" className="w-full bg-white border border-line rounded p-4 text-ink outline-none focus:border-rust focus:ring-2 focus:ring-rust" onChange={e => setFormData({...formData, size: e.target.value})}>
                  <option value="20ft">20-Foot Container</option>
                  <option value="40ft">40-Foot Container</option>
                  <option value="unsure">Not Sure Yet</option>
                </select>
              </div>
              <div>
                <label htmlFor="cb-details" className="block text-xs font-bold text-subtle uppercase tracking-wider mb-2">Project Details</label>
                <textarea id="cb-details" name="details" required rows={4} className="w-full bg-white border border-line rounded p-4 text-ink outline-none focus:border-rust focus:ring-2 focus:ring-rust" onChange={e => setFormData({...formData, details: e.target.value})}></textarea>
              </div>
              <button disabled={status === 'submitting'} className="btn-primary w-full py-4 text-lg transition-colors flex justify-center items-center">
                {status === 'submitting' ? 'Submitting...' : 'Submit Specs'}
              </button>
            </form>
          )}
        </div>

        <section className="mt-20 pt-16 border-t border-edge col-span-full">
          <h3 className="text-xs font-extrabold text-subtle uppercase tracking-widest mb-6">Related Expert Guides</h3>
          <Link
            href="/resources/container-condensation"
            className="group flex items-center justify-between bg-white border border-edge rounded p-6 md:p-8 hover:border-accent/40 transition-all"
          >
            <div className="flex items-center gap-4 min-w-0">
              <div className="w-12 h-12 bg-rust rounded flex items-center justify-center shrink-0 group-hover:bg-rust-hover transition-colors">
                <BookOpen className="w-6 h-6 text-bone" />
              </div>
              <span className="text-lg md:text-xl font-extrabold text-ink group-hover:text-accent transition-colors">
                How We Permanently Stop Container Condensation
              </span>
            </div>
            <ArrowRight className="w-5 h-5 text-subtle group-hover:text-accent group-hover:translate-x-1 transition-all shrink-0 ml-4" />
          </Link>
        </section>
      </div>
    </div>
  );
}
