import type { CaseRecord } from "@/lib/casesStore";

function formatDate(iso?: string) {
  if (!iso) return "—";
  try {
    const d = new Date(iso);
    if (isNaN(d.getTime())) return iso;
    const dd = String(d.getDate()).padStart(2, "0");
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const yy = String(d.getFullYear()).slice(2);
    return `${dd}/${mm}/${yy}`;
  } catch {
    return iso;
  }
}

export default function UserProfileCard({ data }: { data: CaseRecord }) {
  const date = formatDate(data.caseDate || new Date(data.createdAt).toISOString().slice(0, 10));
  const birth = formatDate(data.birthDate);

  return (
    <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden max-w-md mx-auto">
      <div className="px-6 pt-6 pb-2 text-center">
        <h2 className="text-xl font-bold text-slate-900 m-0">
          Perfil de Usuario
        </h2>
      </div>

      <div className="px-6 pt-4 pb-2">
        <div className="bg-slate-100 border border-slate-200 rounded-md overflow-hidden aspect-[3/4] max-w-[260px] mx-auto">
          {data.photo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={data.photo}
              alt={data.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full grid place-items-center text-slate-400 text-sm">
              Sin foto
            </div>
          )}
        </div>
      </div>

      <div className="px-6 py-4 space-y-1.5 text-sm">
        <Row label="DATE" value={date} />
        <Row label="NAME" value={data.name.toUpperCase()} />
        <Row label="NATIONALITY" value={data.country.toUpperCase()} />
        <Row label="CASE" value={data.caseName} />
        <Row label="BIRTH" value={data.birthDate || "—"} />
        <Row
          label="ID NUMBER"
          value={<span className="font-mono">{data.identification}</span>}
        />
        <div className="flex gap-2 items-center">
          <span className="font-bold text-slate-900 text-xs uppercase tracking-wider">
            STATUS:
          </span>
          <span className="text-slate-800">
            {data.active ? "Active" : "Inactive"}
          </span>
          <span
            className={`inline-block w-3 h-3 rounded-full ${
              data.active ? "bg-green-500" : "bg-red-500"
            }`}
            aria-hidden="true"
          />
        </div>
      </div>

      <div className="border-t border-slate-200 px-6 py-3">
        <div className="flex justify-between text-xs text-slate-500 mb-1">
          <span>Avance</span>
          <span className="font-bold text-brand-600">{data.progress}%</span>
        </div>
        <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-brand-500 to-accent-500"
            style={{ width: `${data.progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}

function Row({
  label,
  value,
}: {
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div className="flex gap-2">
      <span className="font-bold text-slate-900 text-xs uppercase tracking-wider whitespace-nowrap">
        {label}:
      </span>
      <span className="text-slate-800 break-words">{value}</span>
    </div>
  );
}
