import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer id="location" className="border-t border-line bg-espresso">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-2">
        <div>
          <div className="font-serif text-xl text-cream">
            코어무브 <span className="text-brass">필라테스</span>
          </div>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-fog">{site.tagline}</p>
          <a
            href={site.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-block text-sm text-brass hover:underline"
          >
            네이버 지도에서 길찾기 →
          </a>
        </div>
        <div className="text-sm text-fog md:text-right">
          <p className="text-cream">{site.address}</p>
          <p className="mt-1">{site.addressShort}</p>
          <a href={site.phoneHref} className="mt-3 block text-cream transition-colors hover:text-brass">
            {site.phone}
          </a>
          <dl className="mt-4 space-y-1">
            {site.hours.map((h) => (
              <div key={h.day} className="flex gap-2 md:justify-end">
                <dt className="text-fog-dim">{h.day}</dt>
                <dd>{h.time}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto max-w-6xl px-6 py-5 text-xs text-fog-dim">
          © {new Date().getFullYear()} {site.brand}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
