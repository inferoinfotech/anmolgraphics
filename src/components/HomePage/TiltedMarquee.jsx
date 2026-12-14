const LOGO_SRC = "/assets/images/icon.png";

// Edit ribbon messages here. Stored in normal case; CSS applies uppercase.
const RIBBON_CONFIG = [
  {
    id: "a",
    className: "ag-tilted-ribbon--a",
    type: "text",
    messages: [
      "Premium quality assurance",
      "Bulk orders welcome",
      "Custom printing available",
      "All India delivery",
      "GST invoice",
      "Fast dispatch",
    ],
  },
  {
    id: "b",
    className: "ag-tilted-ribbon--b",
    type: "brand",
    messages: ["Anmol Graphics"],
  },
];

// Repeat items inside each half-track so every copy is wider than a 2560px viewport.
const TEXT_REPEATS_PER_GROUP = 4;
const BRAND_REPEATS_PER_GROUP = 10;

function BrandStarSeparator() {
  return (
    <svg
      className="ag-marquee-brand-star"
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M20 0 C21.8 13.2 26.8 18.2 40 20 C26.8 21.8 21.8 26.8 20 40 C18.2 26.8 13.2 21.8 0 20 C13.2 18.2 18.2 13.2 20 0 Z"
        fill="var(--ag-blue)"
      />
    </svg>
  );
}

function BrandStripeSeparator() {
  return (
    <svg
      className="ag-marquee-brand-stripe"
      viewBox="0 0 128 72"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="agGeoBlue" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0E3A56" />
          <stop offset="100%" stopColor="#1B6E9C" />
        </linearGradient>
        <linearGradient id="agGeoSky" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1B6E9C" />
          <stop offset="100%" stopColor="#46A6D8" />
        </linearGradient>
        <linearGradient id="agGeoAmber" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F0B552" />
          <stop offset="100%" stopColor="#D6922B" />
        </linearGradient>
      </defs>

      {/* Left subtle chevron */}
      <polygon points="4,0 24,0 44,36 24,72 4,72 24,36" fill="#E6F1F7" />

      {/* Main layered geometric facets */}
      <polygon points="24,0 56,0 76,36 56,72 24,72 44,36" fill="url(#agGeoBlue)" />
      <polygon points="44,36 64,0 88,0 68,36" fill="url(#agGeoSky)" opacity="0.92" />
      <polygon points="44,36 68,36 88,72 64,72" fill="#0E3A56" opacity="0.95" />

      {/* Center crisp diamond highlight */}
      <polygon points="68,14 90,36 68,58 46,36" fill="url(#agGeoSky)" />
      <polygon points="68,14 90,36 68,36" fill="#FFFFFF" opacity="0.22" />
      <polygon points="68,58 90,36 68,36" fill="#0E3A56" opacity="0.25" />

      {/* Right amber accent chevron */}
      <polygon points="88,0 104,0 124,36 104,72 88,72 108,36" fill="url(#agGeoAmber)" />
    </svg>
  );
}

function RibbonGroup({ ribbon, isClone }) {
  const repeatCount =
    ribbon.type === "brand" ? BRAND_REPEATS_PER_GROUP : TEXT_REPEATS_PER_GROUP;

  const repeated = Array.from({ length: repeatCount }, (_, repeatIdx) =>
    ribbon.messages.map((text, msgIdx) => ({
      text,
      isRepeat: repeatIdx > 0,
      isLastUnique: repeatIdx === 0 && msgIdx === ribbon.messages.length - 1,
      key: `${repeatIdx}-${msgIdx}`,
    }))
  ).flat();

  return (
    <div
      className={`ag-marquee-group${isClone ? " ag-marquee-group--clone" : ""}`}
    >
      {repeated.map((item, idx) => (
        <span
          key={item.key}
          className={`ag-marquee-item${
            item.isRepeat ? " ag-marquee-item--repeat" : ""
          }${item.isLastUnique ? " ag-marquee-item--last-unique" : ""}`}
        >
          {ribbon.type === "brand" && (
            <img
              src={LOGO_SRC}
              alt=""
              className="ag-marquee-brand-logo"
              draggable={false}
            />
          )}
          <span>{item.text}</span>
          {ribbon.type === "text" ? (
            <span className="ag-marquee-diamond" aria-hidden="true" />
          ) : idx % 2 === 1 ? (
            <BrandStripeSeparator />
          ) : (
            <BrandStarSeparator />
          )}
        </span>
      ))}
    </div>
  );
}

export default function TiltedMarquee() {
  const allMessages = RIBBON_CONFIG.flatMap((ribbon) => ribbon.messages);

  return (
    <section className="ag-tilted-marquee" aria-label="Service highlights">
      <ul className="sr-only">
        {allMessages.map((msg) => (
          <li key={msg}>{msg}</li>
        ))}
      </ul>

      <div className="ag-tilted-marquee-stage" aria-hidden="true">
        {RIBBON_CONFIG.map((ribbon) => (
          <div
            key={ribbon.id}
            className={`ag-tilted-ribbon ${ribbon.className}`}
          >
            <div className="ag-marquee-track">
              <RibbonGroup ribbon={ribbon} isClone={false} />
              <RibbonGroup ribbon={ribbon} isClone={true} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
