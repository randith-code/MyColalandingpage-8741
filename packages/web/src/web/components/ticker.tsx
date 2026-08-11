type TickerProps = {
  items: string[];
  className?: string;
  slow?: boolean;
  reverse?: boolean;
};

export function Ticker({ items, className = "", slow, reverse }: TickerProps) {
  const loop = [...items, ...items, ...items, ...items];

  return (
    <div className={`overflow-hidden ${className}`}>
      <div
        className={`marquee-track ${slow ? "marquee-track-slow" : ""} ${
          reverse ? "marquee-reverse" : ""
        }`}
      >
        {loop.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="font-display flex shrink-0 items-center gap-6 pr-6 text-[1.1rem] md:text-[1.55rem]"
          >
            {item}
            <span className="text-[0.7em] opacity-70">★</span>
          </span>
        ))}
      </div>
    </div>
  );
}
