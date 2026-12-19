import { logoUrl } from "../services/tmdb";

export const REGIONS = [
  { code: "PK", name: "Pakistan" },
  { code: "IN", name: "India" },
  { code: "US", name: "United States" },
  { code: "GB", name: "United Kingdom" },
  { code: "AE", name: "UAE" },
  { code: "SA", name: "Saudi Arabia" },
  { code: "CA", name: "Canada" },
  { code: "AU", name: "Australia" },
];

const SECTIONS = [
  { key: "flatrate", label: "Stream" },
  { key: "free", label: "Free" },
  { key: "ads", label: "Free with ads" },
  { key: "rent", label: "Rent" },
  { key: "buy", label: "Buy" },
];

const hasProviders = (regionData) =>
  !!regionData && SECTIONS.some((s) => regionData[s.key]?.length > 0);

export default function WatchProviders({ providers, region, onRegionChange, loading }) {
  const data = providers[region];
  const available = hasProviders(data);
  const otherRegions = REGIONS.filter(
    (r) => r.code !== region && hasProviders(providers[r.code])
  );

  return (
    <section className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-lg font-bold">📺 Where to watch</h3>
        <select
          value={region}
          onChange={(e) => onRegionChange(e.target.value)}
          className="bg-slate-800 border border-white/20 rounded-lg px-2 py-1 text-sm cursor-pointer"
        >
          {REGIONS.map((r) => (
            <option key={r.code} value={r.code} className="bg-slate-800">
              {r.name}
            </option>
          ))}
        </select>
      </div>

      {loading && <p className="text-white/60 text-sm animate-pulse">Checking platforms...</p>}

      {!loading && available && (
        <div className="flex flex-col gap-4">
          {SECTIONS.filter((s) => data[s.key]?.length > 0).map((section) => (
            <div key={section.key}>
              <p className="text-xs uppercase tracking-wide text-white/60 mb-2">
                {section.label}
              </p>
              <div className="flex flex-wrap gap-3">
                {data[section.key].map((p) => (
                  <div
                    key={p.provider_id}
                    title={p.provider_name}
                    className="flex flex-col items-center w-16 gap-1"
                  >
                    <img
                      src={logoUrl(p.logo_path)}
                      alt={p.provider_name}
                      className="w-12 h-12 rounded-xl"
                    />
                    <span className="text-[10px] text-center leading-tight text-white/70">
                      {p.provider_name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
          {data.link && (
            <a
              href={data.link}
              target="_blank"
              rel="noreferrer"
              className="text-sm text-fuchsia-300 hover:underline"
            >
              See full list ↗
            </a>
          )}
        </div>
      )}

      {!loading && !available && (
        <div className="flex flex-col gap-3">
          <p className="text-white/70 text-sm">
            No streaming info found for this movie in{" "}
            {REGIONS.find((r) => r.code === region)?.name}.
          </p>
          {otherRegions.length > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs text-white/60">Available in:</span>
              {otherRegions.map((r) => (
                <button
                  key={r.code}
                  onClick={() => onRegionChange(r.code)}
                  className="px-3 py-1 rounded-full text-sm bg-white/10 border border-white/20 hover:bg-white/20 cursor-pointer"
                >
                  {r.name}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      <p className="text-xs text-white/40">Streaming availability data provided by JustWatch.</p>
    </section>
  );
}