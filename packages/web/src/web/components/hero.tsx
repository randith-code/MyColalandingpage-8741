import { Ticker } from "./ticker";

const NAV = [
  { label: "The Cola", href: "#why" },
  { label: "Ingredients", href: "#why" },
  { label: "Stockists", href: "#why" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-cream">
      {/* top bar */}
      <header className="relative z-30 border-b-[3px] border-maroon bg-red">
        <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-4 px-5 py-3.5 md:px-8">
          <a
            href="#top"
            className="font-display text-cream text-[1.35rem] md:text-[1.6rem]"
          >
            My<span className="text-yellow">Cola</span>
          </a>
          <nav className="hidden items-center gap-9 md:flex">
            {NAV.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="caps text-cream/85 text-[0.72rem] transition-colors hover:text-yellow"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <a
            href="#why"
            className="caps rounded-full border-[2.5px] border-cream bg-cream px-4 py-2 text-[0.68rem] text-maroon transition-colors hover:border-yellow hover:bg-yellow"
          >
            Grab a 6-pack
          </a>
        </div>
      </header>

      {/* textures */}
      <div className="sunburst pointer-events-none absolute top-[-8%] left-[76%] z-0 h-[1050px] w-[1050px] -translate-x-1/2 opacity-90" />
      <div className="dots-red pointer-events-none absolute inset-x-0 bottom-[54px] z-0 h-44 opacity-20" />
      <div className="grain pointer-events-none absolute inset-0 z-[15]" />

      <div className="relative z-20 mx-auto max-w-[1240px] px-5 pt-12 pb-14 md:px-8 md:pt-16 md:pb-20">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-6">
          {/* left: words */}
          <div className="text-center lg:text-left">
            <div
              className="reveal flex flex-wrap items-center justify-center gap-3 lg:justify-start"
              style={{ animationDelay: "40ms" }}
            >
              <span className="caps rounded-full border-[2.5px] border-maroon bg-yellow px-4 py-1.5 text-[0.64rem]">
                Est. 1974
              </span>
              <span className="caps text-[0.64rem] text-maroon/70">
                Real cane sugar · No corn syrup
              </span>
            </div>

            <h1 className="mt-6 md:mt-7">
              <span
                className="reveal font-display block text-[clamp(3.2rem,9.5vw,7.3rem)] text-maroon"
                style={{ animationDelay: "150ms" }}
              >
                Fizz that
              </span>
              <span
                className="reveal font-display block text-[clamp(3.2rem,9.5vw,7.3rem)] text-red"
                style={{ animationDelay: "260ms" }}
              >
                hits
              </span>
              <span
                className="reveal font-display relative inline-block text-[clamp(3.2rem,9.5vw,7.3rem)] text-red"
                style={{ animationDelay: "360ms" }}
              >
                different
                <svg
                  className="absolute -bottom-2 left-0 h-[0.22em] w-full text-yellow md:-bottom-3"
                  viewBox="0 0 300 12"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M2 8 C 60 1, 120 11, 180 5 S 280 2, 298 7"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="7"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <p
              className="reveal mx-auto mt-9 max-w-[500px] text-[1.05rem] leading-relaxed text-maroon/85 md:text-[1.15rem] lg:mx-0"
              style={{ animationDelay: "470ms" }}
            >
              A loud, old-fashioned cola. Cane sugar, roasted kola nut, a snap
              of citrus and enough carbonation to make your eyes water — brewed
              the slow way, canned ice-cold.
            </p>

            <div
              className="reveal mt-9 flex flex-wrap items-center justify-center gap-4 lg:justify-start"
              style={{ animationDelay: "560ms" }}
            >
              <a href="#why" className="btn btn-primary">
                Grab a 6-pack — $11
              </a>
              <a href="#why" className="btn btn-ghost">
                Find a fridge
              </a>
            </div>
            <span
              className="reveal caps mt-5 block text-[0.6rem] text-maroon/55"
              style={{ animationDelay: "640ms" }}
            >
              Free delivery over $25 · Ships in 48h
            </span>
          </div>

          {/* right: the can */}
          <div
            className="reveal relative mx-auto w-full max-w-[400px] lg:max-w-none"
            style={{ animationDelay: "300ms" }}
          >
            <div className="relative mx-auto w-[74%] max-w-[340px] lg:w-[86%]">
              <div className="bob">
                <img
                  src="/images/can.png"
                  alt="A chilled 330ml can of My Cola"
                  className="w-full drop-shadow-[16px_26px_30px_rgba(58,10,12,0.3)]"
                />
              </div>

              {/* badges around the can */}
              <span className="caps absolute -top-1 -left-[8%] rotate-[-12deg] rounded-full border-[3px] border-maroon bg-cream px-3.5 py-2 text-[0.58rem] hard-shadow sm:px-4 sm:text-[0.62rem]">
                100% fizz
              </span>
              <span className="caps absolute top-[38%] -right-[8%] rotate-[9deg] rounded-full border-[3px] border-maroon bg-yellow px-3.5 py-2 text-[0.58rem] hard-shadow sm:px-4 sm:text-[0.62rem]">
                Small batch
              </span>
              <span className="font-display absolute -bottom-4 -left-[6%] grid h-24 w-24 rotate-[-8deg] place-items-center rounded-full border-[3px] border-maroon bg-red text-center text-[0.8rem] leading-[1.05] text-cream hard-shadow sm:h-28 sm:w-28 sm:text-[0.95rem]">
                330
                <br />
                ml
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ticker */}
      <div className="relative z-20 border-y-[3px] border-maroon bg-yellow py-2.5 text-maroon">
        <Ticker
          items={[
            "Ice cold",
            "Real cane sugar",
            "Deep fizz",
            "No corn syrup",
            "Since 1974",
            "My Cola",
          ]}
        />
      </div>
    </section>
  );
}
