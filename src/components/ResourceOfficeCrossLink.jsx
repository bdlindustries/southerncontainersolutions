import Link from "next/link";

/** Contextual internal link to the container offices money page (one per resource article). */
export default function ResourceOfficeCrossLink() {
  return (
    <div className="mt-12 rounded-xl border border-amber-200 bg-amber-50 p-6">
      <p className="text-slate-800 text-lg leading-relaxed">
        Compare finished models, standard features, and published pricing on our{" "}
        <Link
          href="/container-offices"
          className="font-bold text-amber-800 underline hover:text-amber-900"
        >
          shipping container offices for sale
        </Link>{" "}
        page.
      </p>
    </div>
  );
}