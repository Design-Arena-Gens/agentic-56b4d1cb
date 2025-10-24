const menuItems = [
  {
    name: "Bondi Baja",
    description:
      "Beer-battered barramundi tucked into a handmade corn tortilla with lime crema, charred pineapple, and coriander chimichurri.",
    price: "$13",
    tags: ["Signature", "Seafood", "Aussie"],
  },
  {
    name: "Kanga Quesa",
    description:
      "Slow-braised kangaroo birria melted with Oaxaca cheese, jalapeño-pickled veg, and smoky jus for dipping.",
    price: "$14",
    tags: ["Hearty", "Birria"],
  },
  {
    name: "Sunset Veg",
    description:
      "Charred sweet potato, Aussie macadamia dukkah, avo smash, and hibiscus-habanero drizzle.",
    price: "$11",
    tags: ["Vegan", "Fresh"],
  },
  {
    name: "Brekkie Chorizo Roll",
    description:
      "Chorizo scramble with Vegemite onion jam, fried egg, and grilled queso on a toasted bolillo.",
    price: "$12",
    tags: ["Breakfast", "Spicy"],
  },
];

const schedule = [
  {
    day: "Wed",
    location: "Leimert Park Night Market",
    hours: "5p - 10p",
    vibe: "Live DJs, neon lights, freestyle battles",
  },
  {
    day: "Thu",
    location: "USC Exposition Park",
    hours: "11a - 3p",
    vibe: "Campus lunch rush, cold Jarritos, shaded picnic setup",
  },
  {
    day: "Fri",
    location: "Slauson & Vermont Lot",
    hours: "6p - 12a",
    vibe: "Block party energy, local artists pop-up",
  },
  {
    day: "Sat",
    location: "Melrose Trading Post Pop-Up",
    hours: "10a - 6p",
    vibe: "Daytime surfers, vintage finds, acoustic sets",
  },
];

const events = [
  {
    title: "Beach n' Barrio Sunrise",
    date: "Last Sunday monthly",
    blurb:
      "Early-morning brekkie tacos served with flat whites and eucalyptus cold brew at Dockweiler State Beach.",
  },
  {
    title: "Footy Finals Fiesta",
    date: "September 27",
    blurb:
      "Screening AFL finals on the side of the truck with LA hip-hop sets in between quarters.",
  },
  {
    title: "Lowriders x Longboards",
    date: "Every other Friday",
    blurb:
      "Cruise-out from South Central to Venice featuring vinyl DJs and a collaborative merch drop.",
  },
];

const shoutouts = [
  {
    quote:
      "The Kanga Quesa tastes like a barrio slow jam and a Bondi sunrise all in one bite. Absolute fire.",
    name: "Mia 'DJ Nightjar' Torres",
    detail: "Sunset FM residency host",
  },
  {
    quote:
      "Best truck to book post-wrap for late-night shoots. Their crew always brings extra brekkie rolls.",
    name: "Andre Johnson",
    detail: "Producer, Crenshaw Studios",
  },
  {
    quote:
      "Surf-wax citrus salsa? Didn't know I needed it till now. Legit the freshest vibe on wheels.",
    name: "Tahlia 'Grom' Reed",
    detail: "Bondi transplant & Venice skate coach",
  },
];

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(26,160,201,0.4),transparent_50%)]" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(255,91,46,0.22),transparent_55%)]" />
        <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 py-20 sm:px-10 sm:py-28 lg:flex-row lg:items-center">
          <div className="max-w-xl space-y-6">
            <p className="inline-flex items-center rounded-full bg-white/70 px-4 py-2 text-sm font-semibold uppercase tracking-[0.2em] text-surf shadow-sm">
              G&apos;day, South Central
            </p>
            <h1 className="text-4xl font-semibold leading-tight text-foreground sm:text-5xl lg:text-6xl">
              Taco Surf brings the block party heat with a fresh Aussie twist.
            </h1>
            <p className="text-lg text-foreground/75 sm:text-xl">
              We roll through South Central LA slinging mesquite-grilled tacos, golden brekkie rolls, and coastal sips inspired by Bondi dawn patrols. Pull up for cumbia blends, boom-bap beats, and waves of flavor.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href="#menu"
                className="inline-flex items-center justify-center rounded-full bg-chilli px-6 py-3 text-base font-semibold text-white shadow-lg shadow-chilli/30 transition hover:scale-[1.02] hover:bg-chilli/90"
              >
                View Signature Menu
              </a>
              <a
                href="#route"
                className="inline-flex items-center justify-center rounded-full border border-foreground/15 px-6 py-3 text-base font-semibold text-foreground transition hover:border-foreground/30 hover:bg-white/70"
              >
                Catch The Truck
              </a>
            </div>
          </div>
          <div className="relative w-full flex-1">
            <div className="relative mx-auto flex h-[320px] w-full max-w-lg items-center justify-center rounded-[2.5rem] border border-white/50 bg-white/80 p-6 shadow-xl backdrop-blur-sm sm:h-[360px]">
              <div className="absolute inset-0 -z-10 rounded-[2.5rem] bg-gradient-to-br from-surf/25 via-transparent to-chilli/25" />
              <div className="flex h-full w-full flex-col justify-between rounded-3xl bg-white/95 p-6 text-foreground shadow-[0_20px_55px_-35px_rgba(0,0,0,0.8)]">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-semibold">Service Board</h2>
                  <span className="rounded-full bg-wattle/40 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-foreground">Wave Ready</span>
                </div>
                <ul className="space-y-4 text-sm">
                  <li className="flex justify-between border-b border-foreground/10 pb-3">
                    <span>Salsa Surf Wax</span>
                    <span className="font-medium">Fresh batch 4pm</span>
                  </li>
                  <li className="flex justify-between border-b border-foreground/10 pb-3">
                    <span>Brekkie Roll Drop</span>
                    <span className="font-medium">Sat & Sun only</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Playlist</span>
                    <span className="font-medium">DJ Nightjar + Crew</span>
                  </li>
                </ul>
                <p className="text-xs uppercase tracking-[0.3em] text-foreground/60">
                  Follow @tacosurf.sc for surprise lineups
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-col gap-24 px-6 pb-24 sm:px-10">
        <section id="menu" className="space-y-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-3xl font-semibold text-foreground sm:text-4xl">Signature Fusions</h2>
              <p className="mt-2 max-w-xl text-base text-foreground/70">
                Mexican street cred meets Aussie beach swagger—every taco is grilled over ironbark charcoal and served with house surf wax salsa.
              </p>
            </div>
            <a
              className="inline-flex items-center justify-center rounded-full border border-foreground/15 px-5 py-2 text-sm font-semibold uppercase tracking-wide text-foreground/80 transition hover:border-chilli/60 hover:text-chilli"
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
            >
              Daily Specials
            </a>
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            {menuItems.map((item) => (
              <article
                key={item.name}
                className="flex flex-col gap-4 rounded-3xl border border-foreground/10 bg-white/90 p-6 shadow-sm transition hover:-translate-y-1 hover:border-chilli/40 hover:shadow-lg"
              >
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="text-2xl font-semibold text-foreground">{item.name}</h3>
                  <div className="flex gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-surf/15 px-3 py-1 text-xs font-medium uppercase tracking-wide text-surf"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="ml-auto text-lg font-semibold text-chilli">{item.price}</span>
                </div>
                <p className="text-base text-foreground/75">{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="route" className="space-y-10">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-3xl font-semibold text-foreground sm:text-4xl">Weekly Route</h2>
              <p className="mt-1 max-w-2xl text-base text-foreground/70">
                We plot our course around South Central, chasing sunset hues and late-night cyphers. Track the truck and slide through.
              </p>
            </div>
            <div className="rounded-full bg-wattle/60 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-foreground/80">
              Text SURF to 323-555-0108 for alerts
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {schedule.map((stop) => (
              <div
                key={`${stop.day}-${stop.location}`}
                className="flex flex-col gap-4 rounded-3xl border border-foreground/10 bg-white/85 p-6 shadow-sm backdrop-blur-sm transition hover:border-surf/40 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold uppercase tracking-[0.25em] text-foreground/60">
                    {stop.day}
                  </span>
                  <span className="rounded-full bg-surf/15 px-3 py-1 text-xs font-medium text-surf">
                    {stop.hours}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-foreground">{stop.location}</h3>
                <p className="text-sm text-foreground/70">{stop.vibe}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-10">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-3xl font-semibold text-foreground sm:text-4xl">Pop-Up Sessions</h2>
              <p className="mt-1 max-w-2xl text-base text-foreground/70">
                Limited-run collabs with local creatives and Aussie mates. RSVP to secure the homie hookup.
              </p>
            </div>
            <a
              href="mailto:bookings@tacosurf.sc"
              className="inline-flex items-center justify-center rounded-full bg-surf px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white shadow-sm transition hover:bg-surf/90"
            >
              Book The Truck
            </a>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {events.map((event) => (
              <article
                key={event.title}
                className="flex h-full flex-col justify-between rounded-3xl border border-foreground/10 bg-white/90 p-6 shadow-sm transition hover:border-wattle/50 hover:shadow-lg"
              >
                <div className="space-y-4">
                  <span className="inline-flex items-center rounded-full bg-wattle/40 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-foreground/80">
                    {event.date}
                  </span>
                  <h3 className="text-xl font-semibold text-foreground">{event.title}</h3>
                  <p className="text-sm text-foreground/75">{event.blurb}</p>
                </div>
                <button className="mt-6 inline-flex items-center justify-start text-sm font-semibold text-chilli transition hover:text-chilli/80">
                  RSVP &rarr;
                </button>
              </article>
            ))}
          </div>
        </section>

        <section className="space-y-10">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-3xl font-semibold text-foreground sm:text-4xl">Crew Love</h2>
              <p className="mt-1 max-w-2xl text-base text-foreground/70">
                From Crenshaw to Coogee, our people keep the wheels spinning and the vibes dialed in.
              </p>
            </div>
            <div className="rounded-3xl border border-foreground/10 bg-white/70 px-4 py-3 text-sm font-medium text-foreground/70 shadow-sm">
              Catering, film shoots, festivals — we bring the full sound setup.
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {shoutouts.map((shout) => (
              <figure
                key={shout.name}
                className="flex h-full flex-col justify-between gap-4 rounded-3xl border border-foreground/10 bg-white/85 p-6 shadow-sm transition hover:border-foreground/30"
              >
                <blockquote className="text-sm text-foreground/80">
                  &ldquo;{shout.quote}&rdquo;
                </blockquote>
                <figcaption className="text-sm font-semibold text-foreground">
                  {shout.name}
                  <span className="block text-xs font-medium text-foreground/60">
                    {shout.detail}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-foreground/10 bg-white/90 p-8 shadow-lg sm:p-12">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl space-y-4">
              <h2 className="text-3xl font-semibold text-foreground sm:text-4xl">Let&apos;s spark something legendary.</h2>
              <p className="text-base text-foreground/75">
                Corporate lunch with coastal swagger? Sunrise surf club feed? Midnight video shoot fuel-up? Drop us a line and the crew will tailor a set list, menu, and merch drop.
              </p>
            </div>
            <div className="flex flex-col gap-4 text-sm text-foreground/80">
              <a className="font-semibold text-foreground" href="tel:+13235550109">
                323-555-0109
              </a>
              <a className="font-semibold text-foreground" href="mailto:hello@tacosurf.sc">
                hello@tacosurf.sc
              </a>
              <span>@tacosurf.sc</span>
            </div>
            <a
              href="https://cal.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-chilli px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white shadow-lg shadow-chilli/40 transition hover:bg-chilli/90"
            >
              Schedule A Collab
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-foreground/10 bg-white/70 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-6 py-8 text-sm text-foreground/70 sm:flex-row sm:items-center sm:justify-between sm:px-10">
          <p>© {new Date().getFullYear()} Taco Surf South Central. All rights reserved.</p>
          <div className="flex gap-4">
            <a className="transition hover:text-surf" href="https://www.instagram.com" target="_blank" rel="noreferrer">
              Instagram
            </a>
            <a className="transition hover:text-surf" href="https://www.tiktok.com" target="_blank" rel="noreferrer">
              TikTok
            </a>
            <a className="transition hover:text-surf" href="https://www.spotify.com" target="_blank" rel="noreferrer">
              Spotify Mixes
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
