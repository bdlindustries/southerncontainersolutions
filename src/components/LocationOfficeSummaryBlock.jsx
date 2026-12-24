import Link from "next/link";

export default function LocationOfficeSummaryBlock({ summary }) {
  if (!summary?.price20 && !summary?.price40) return null;

  return (
    <section className="bg-white rounded border border-edge p-8 md:p-10">
      <h2 className="text-xl font-extrabold text-ink mb-4">Standard finished offices</h2>
      <p className="text-ink text-lg leading-relaxed">
        Standard finished offices:{" "}
        {summary.price20 ? (
          <>
            <Link href={summary.path20} className="font-bold text-accent underline">
              20&apos; office (standard height) {summary.price20}
            </Link>
          </>
        ) : (
          <Link href={summary.path20} className="font-bold text-accent underline">
            20&apos; office
          </Link>
        )}{" "}
        and{" "}
        {summary.price40 ? (
          <>
            <Link href={summary.path40} className="font-bold text-accent underline">
              40&apos; high cube office {summary.price40}
            </Link>
          </>
        ) : (
          <Link href={summary.path40} className="font-bold text-accent underline">
            40&apos; high cube office
          </Link>
        )}
        , plus freight.{" "}
        <Link href="/container-offices" className="font-bold text-accent underline">
          See full specs
        </Link>
        .
      </p>
    </section>
  );
}