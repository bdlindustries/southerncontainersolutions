import Link from "next/link";

/** Contextual internal link to the container offices money page (one per resource article). */
export default function ResourceOfficeCrossLink() {
  return (
    <div className="mt-12 rounded border border-edge bg-concrete p-6">
      <p className="text-ink text-lg leading-relaxed">
        Compare finished models, standard features, and published pricing on our{" "}
        <Link
          href="/container-offices"
          className="font-bold text-accent underline hover:text-accent"
        >
          shipping container offices for sale
        </Link>{" "}
        page.
      </p>
    </div>
  );
}