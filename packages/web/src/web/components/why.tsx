import { Ticker } from "./ticker";

const FEATURES = [
  {
    n: "01",
    title: "Cane sugar, always",
    body: "Pressed cane sugar instead of syrup, so the finish is clean rather than sticky.",
  },
  {
    n: "02",
    title: "Fizz you can hear",
    body: "Carbonated at 4.2 volumes — the loudest crack of any cola on the shelf.",
  },
  {
    n: "03",
    title: "Brewed, not blended",
    body: "Kola nut, vanilla bean and bitter orange steeped for 36 hours before canning.",
  },
];

const STATS = [
  { value: "4.2", label: "Volumes of CO₂" },
  { value: "36h", label: "Slow steeped" },
  { value: "6", label: "Real ingredients" },
];

export function Why() {
  return (
    <section id="why" className="relative overflow-hidden bg-red text-cream">
      <div className="dots-cream pointer-events-none absolute inset-0 opacity-45" />
      <div className="grain pointer-events-none absolute inset-0 opacity-60" />

      <div className="relative z-10 mx-auto max-w-[1240px] px-5 py-16 md:px-8 md:py-24">
        <div className="grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          {/* photo in arch frame */}
          <div className="relative mx-auto w-full max-w-[440px]">
            <div className="overflow-hidden rounded-t-[999px] rounded-b-[28px] border-[4px] border-cream hard-shadow-cream">
              <img
                src="/images/glass.png"
                alt="A tall glass of My Cola over ice, fizzing over"
                className="block aspect-[4/5] w-full object-cover"
              />
            </div>
            <div className="absolute -right-3 -bottom-7 grid h-32 w-32 rotate-[-9deg] place-items-center rounded-full border-[3px] border-maroon bg-yellow text-maroon md:-right-9 md:h-40 md:w-40">
              <span className="font-display text-center text-[0.95rem] leading-[1.05] md:text-[1.2rem]">
                Serve
                <br />
                over
                <br />
                ice
              </span>
            </div>
          </div>

          {/* copy */}
          <div>
            <span className="caps rounded-full border-[2.5px] border-cream px-4 py-1.5 text-[0.64rem]">
              Why it hits harder
            </span>
            <h2 className="font-display mt-6 text-[clamp(2.4rem,6.4vw,4.6rem)]">
              Six ingredients.
              <br />
              <span className="text-yellow">Zero apologies.</span>
            </h2>
            <p className="mt-5 max-w-[520px] text-[1.02rem] leading-relaxed text-cream/85">
              Most cola is engineered in a lab. Ours is still made the way a
              soda fountain would have made it — small kettles, real sugar, and
              far more carbonation than is strictly reasonable.
            </p>

            <div className="mt-10 border-t-[3px] border-cream/35">
              {FEATURES.map((f) => (
                <div
                  key={f.n}
                  className="flex items-start gap-5 border-b-[3px] border-cream/35 py-6 md:gap-8"
                >
                  <span className="font-display outline-type shrink-0 text-[2.2rem] text-cream/80 md:text-[2.8rem]">
                    {f.n}
                  </span>
                  <div>
                    <h3 className="font-display text-[1.15rem] md:text-[1.4rem]">
                      {f.title}
                    </h3>
                    <p className="mt-1.5 max-w-[440px] text-[0.98rem] leading-relaxed text-cream/80">
                      {f.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-9 flex flex-wrap items-end gap-10">
              {STATS.map((s) => (
                <div key={s.label}>
                  <div className="font-display text-yellow text-[2.6rem] md:text-[3.2rem]">
                    {s.value}
                  </div>
                  <div className="caps mt-1 text-[0.6rem] text-cream/70">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-11 flex flex-wrap items-center gap-4">
              <a href="#top" className="btn btn-cream">
                Order a 6-pack
              </a>
              <span className="caps text-[0.62rem] text-cream/70">
                Chilled shipping · 48h
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* footer strip */}
      <div className="relative z-10 border-t-[3px] border-maroon bg-cream text-maroon">
        <div className="border-b-[3px] border-maroon/20 py-4">
          <Ticker
            items={["My Cola", "Ice cold", "Deep fizz", "Cane sugar"]}
            slow
            reverse
            className="opacity-30"
          />
        </div>
        <div className="mx-auto flex max-w-[1240px] flex-col items-center gap-3 px-5 py-6 text-center md:flex-row md:justify-between md:px-8 md:text-left">
          <span className="font-display text-[1.2rem]">
            My<span className="text-red">Cola</span>
          </span>
          <span className="caps text-[0.6rem] text-maroon/55">
            © 1974–2026 My Cola Bottling Co. · Drink it cold
          </span>
        </div>
      </div>
    </section>
  );
}
