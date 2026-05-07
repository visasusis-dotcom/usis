import Link from "next/link";

export default function TopicCard({
  href,
  image,
  title,
  description,
}: {
  href: string;
  image: string;
  title: string;
  description: string;
}) {
  return (
    <Link
      href={href}
      className="group block bg-white border border-slate-200 rounded-xl overflow-hidden no-underline text-inherit transition hover:-translate-y-1 hover:shadow-lg hover:border-brand-500"
    >
      <div className="aspect-[16/9] overflow-hidden bg-slate-100">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image}
          alt=""
          className="w-full h-full object-cover transition-transform group-hover:scale-105"
        />
      </div>
      <div className="p-5">
        <h3 className="text-brand-600 text-lg font-semibold mb-1">{title}</h3>
        <p className="text-slate-600 text-sm m-0">{description}</p>
      </div>
    </Link>
  );
}
