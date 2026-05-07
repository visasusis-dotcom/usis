export default function TableOfContents({
  title,
  items,
}: {
  title: string;
  items: { id: string; label: string }[];
}) {
  return (
    <aside className="lg:sticky lg:top-24 self-start bg-slate-50 border border-slate-200 rounded-xl p-5 text-sm">
      <h4 className="text-brand-600 text-sm font-semibold mb-2">{title}</h4>
      <ul className="space-y-2">
        {items.map((i) => (
          <li key={i.id}>
            <a href={`#${i.id}`} className="text-slate-700 hover:text-brand-600 no-underline">
              {i.label}
            </a>
          </li>
        ))}
      </ul>
    </aside>
  );
}
