import type { Dict } from "@/lib/i18n";
import type { CaseRecord } from "@/lib/caseData";

export default function CaseCard({
  data,
  dict,
}: {
  data: CaseRecord;
  dict: Dict;
}) {
  const labels = dict.pages.case.labels;
  const stages = dict.pages.case.stages;

  return (
    <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
      <div className="grid grid-cols-1 md:grid-cols-[220px_1fr]">
        <div className="bg-gradient-to-br from-brand-600 to-brand-500 p-6 flex items-center justify-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={data.photo}
            alt={data.name}
            className="w-40 h-40 rounded-full object-cover border-4 border-white shadow-lg"
          />
        </div>

        <div className="p-6">
          <div className="flex flex-wrap items-start justify-between gap-2 mb-4">
            <div>
              <h2 className="text-2xl font-bold text-brand-600 mb-1">
                {data.name}
              </h2>
              <p className="text-slate-500 text-sm">
                {labels.id}: <span className="font-mono text-slate-800">{data.id}</span>
              </p>
            </div>
            <span
              className={`text-xs font-semibold px-3 py-1 rounded-full ${
                data.active
                  ? "bg-green-100 text-green-800"
                  : "bg-slate-200 text-slate-700"
              }`}
            >
              ● {data.active ? labels.active : labels.status}
            </span>
          </div>

          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6 text-sm">
            <div>
              <dt className="text-slate-500">{labels.country}</dt>
              <dd className="font-semibold text-slate-800 m-0">{data.country}</dd>
            </div>
            <div>
              <dt className="text-slate-500">{labels.caseName}</dt>
              <dd className="font-semibold text-slate-800 m-0">
                {data.caseName}
              </dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="border-t border-slate-200 p-6 bg-slate-50">
        <div className="flex justify-between items-baseline mb-2">
          <h3 className="text-base font-semibold text-slate-800">
            {labels.progress}
          </h3>
          <span className="text-2xl font-bold text-brand-600">
            {data.progress}%
          </span>
        </div>

        <div
          className="h-3 bg-slate-200 rounded-full overflow-hidden"
          role="progressbar"
          aria-valuenow={data.progress}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="h-full bg-gradient-to-r from-brand-500 to-accent-500 transition-all"
            style={{ width: `${data.progress}%` }}
          />
        </div>

        <ol className="mt-5 grid grid-cols-5 gap-2 text-xs">
          {stages.map((s, i) => {
            const reached = i <= data.currentStage;
            const current = i === data.currentStage;
            return (
              <li key={i} className="text-center">
                <div
                  className={`mx-auto mb-1 w-7 h-7 rounded-full grid place-items-center font-bold ${
                    current
                      ? "bg-accent-500 text-slate-900 ring-2 ring-accent-500 ring-offset-2"
                      : reached
                      ? "bg-brand-500 text-white"
                      : "bg-slate-300 text-slate-600"
                  }`}
                >
                  {i + 1}
                </div>
                <span
                  className={`block ${
                    reached ? "text-slate-800 font-medium" : "text-slate-500"
                  }`}
                >
                  {s}
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
