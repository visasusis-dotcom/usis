import type { Dict } from "@/lib/i18n";

export default function DisclaimerBar({ dict }: { dict: Dict }) {
  return (
    <div
      role="alert"
      className="bg-yellow-100 text-yellow-900 border-b border-yellow-300 text-sm px-4 py-2 text-center"
    >
      <strong>{dict.disclaimer}</strong>{" "}
      <a
        href="https://www.uscis.gov/es"
        target="_blank"
        rel="noopener noreferrer"
        className="font-semibold underline text-yellow-900"
      >
        {dict.disclaimerLink}
      </a>
      .
    </div>
  );
}
