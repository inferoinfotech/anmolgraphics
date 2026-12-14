// Edit ribbon messages here. Stored in normal case; CSS applies uppercase.
const RIBBON_CONFIG = [
  {
    id: "a",
    className: "ag-tilted-ribbon--a",
    messages: [
      "Premium quality assurance",
      "Bulk orders welcome",
      "Custom printing available",
    ],
  },
  {
    id: "b",
    className: "ag-tilted-ribbon--b",
    messages: [
      "All India delivery",
      "GST invoice",
      "Fast dispatch",
    ],
  },
];

// Repeat messages inside each half-track so every copy is wider than a 2560px viewport.
const REPEATS_PER_GROUP = 4;

function RibbonGroup({ messages, isClone }) {
  const repeated = Array.from({ length: REPEATS_PER_GROUP }, (_, repeatIdx) =>
    messages.map((text, msgIdx) => ({
      text,
      isRepeat: repeatIdx > 0,
      isLastUnique: repeatIdx === 0 && msgIdx === messages.length - 1,
      key: `${repeatIdx}-${msgIdx}`,
    }))
  ).flat();

  return (
    <div
      className={`ag-marquee-group${isClone ? " ag-marquee-group--clone" : ""}`}
    >
      {repeated.map((item) => (
        <span
          key={item.key}
          className={`ag-marquee-item${
            item.isRepeat ? " ag-marquee-item--repeat" : ""
          }${item.isLastUnique ? " ag-marquee-item--last-unique" : ""}`}
        >
          <span>{item.text}</span>
          <span className="ag-marquee-dot" />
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
              <RibbonGroup messages={ribbon.messages} isClone={false} />
              <RibbonGroup messages={ribbon.messages} isClone={true} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
