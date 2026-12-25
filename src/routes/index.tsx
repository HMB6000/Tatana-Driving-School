import { createFileRoute } from "@tanstack/react-router";
import {
  Phone,
  MessageCircle,
  MapPin,
  Wallet,
  CalendarDays,
  Truck,
  Car,
  CheckCircle2,
} from "lucide-react";
import drivingHero from "@/assets/driving_hero.jpg";

const siteUrl = (import.meta.env.VITE_SITE_URL ?? "").replace(/\/+$/, "");
const ogImageUrl = `${siteUrl}/og-image.jpg`;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Tatana Driving School — Code 8 & Code 10 in Tembisa" },
      {
        name: "description",
        content:
          "Code 8 and Code 10 lessons in Tembisa, next to Phumulani Mall. December to January special from R5500, R2600 deposit.",
      },
      { property: "og:title", content: "Tatana Driving School — Drive Your Future" },
      {
        property: "og:description",
        content: "Code 8 and Code 10 driving lessons in Tembisa. December to January special.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: ogImageUrl },
      { property: "og:image:type", content: "image/jpeg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      {
        property: "og:image:alt",
        content: "Tatana Driving School — Code 8 and Code 10 driving lessons in Tembisa",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: ogImageUrl },
    ],
  }),
  component: Index,
});

const WHATSAPP_NUMBER = "082 402 8550";
const WHATSAPP_MESSAGE = "Hi Tatana Driving School, I'd like to enquire about driving lessons.";
const WHATSAPP_URL = `https://wa.me/27824028550?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
const callPhones = ["082 599 7482", "074 363 1115", "076 822 0106"];
const tel = (p: string) => `tel:${p.replace(/\s/g, "")}`;

const packages = [
  { name: "Code 8", cash: "R7000", inst: "R7300", icon: Car },
  { name: "Code 8 with Learner's", cash: "R6600", inst: "R7000", icon: Car },
  { name: "Code 10", cash: "R6000", inst: "R6500", icon: Truck },
  { name: "Code 10 with Learner's", cash: "R5500", inst: "R5800", icon: Truck },
];

function Index() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <header className="sticky top-0 z-20 border-b-4 border-accent bg-secondary text-secondary-foreground">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
          <a href="#top" className="font-display text-2xl tracking-wide">
            <span className="text-primary">TATANA</span> DRIVING SCHOOL
          </a>
          <nav className="hidden gap-6 text-sm font-semibold md:flex">
            <a href="#pricing" className="hover:text-accent">
              Prices
            </a>
            <a href="#lessons" className="hover:text-accent">
              Lessons
            </a>
            <a href="#contact" className="hover:text-accent">
              Contact
            </a>
          </nav>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp Tatana Driving School on 082 402 8550"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-bold text-primary-foreground"
          >
            <MessageCircle className="h-4 w-4" /> WhatsApp us
          </a>
        </div>
      </header>

      <section id="top" className="relative overflow-hidden">
        <img
          src={drivingHero}
          alt="Tatana Driving School learner vehicles on the road"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-secondary/75" />
        <div className="relative mx-auto max-w-6xl px-4 py-24 text-secondary-foreground md:py-32">
          <p className="mb-4 inline-block rounded-full bg-accent px-4 py-1 text-sm font-bold uppercase text-accent-foreground">
            December to January Special
          </p>
          <h1 className="font-display text-6xl leading-none md:text-8xl">
            <span className="text-primary">Drive</span> Your Future
          </h1>
          <p className="mt-6 max-w-xl text-lg">
            It's not too late to fulfil your dream. Get your Code 8 or Code 10 licence with Tatana
            Driving School in Tembisa.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#pricing"
              className="rounded-full bg-primary px-6 py-3 font-bold text-primary-foreground"
            >
              See prices
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border-2 border-accent px-6 py-3 font-bold text-accent"
            >
              <MessageCircle className="h-5 w-5" /> WhatsApp {WHATSAPP_NUMBER}
            </a>
          </div>
        </div>
        <div className="road-stripes relative h-2" />
      </section>

      <section id="pricing" className="mx-auto max-w-6xl px-4 py-20">
        <h2 className="text-center font-display text-5xl text-secondary">
          Special <span className="text-primary">Prices</span>
        </h2>
        <p className="mt-2 text-center text-muted-foreground">
          Valid December to January. Pay cash or in instalments.
        </p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {packages.map(({ name, cash, inst, icon: Icon }) => (
            <div
              key={name}
              className="overflow-hidden rounded-2xl border-4 border-accent bg-card shadow-lg"
            >
              <div className="flex items-center gap-3 bg-accent px-6 py-3 text-accent-foreground">
                <Icon className="h-6 w-6" />
                <h3 className="font-display text-2xl tracking-wide">{name.toUpperCase()}</h3>
              </div>
              <div className="grid grid-cols-2 bg-secondary text-secondary-foreground">
                <div className="p-6">
                  <p className="text-xs font-semibold uppercase opacity-80">Cash</p>
                  <p className="font-display text-4xl text-primary-foreground">{cash}</p>
                </div>
                <div className="border-l border-secondary-foreground/20 p-6">
                  <p className="text-xs font-semibold uppercase opacity-80">Instalment</p>
                  <p className="font-display text-4xl text-accent">{inst}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="flex items-center gap-4 rounded-2xl bg-primary p-6 text-primary-foreground">
            <Wallet className="h-10 w-10 shrink-0" />
            <div>
              <p className="text-sm font-semibold uppercase">Deposit</p>
              <p className="font-display text-4xl">R2600</p>
            </div>
          </div>
          <div className="flex items-center gap-4 rounded-2xl bg-primary p-6 text-primary-foreground">
            <CalendarDays className="h-10 w-10 shrink-0" />
            <div>
              <p className="text-sm font-semibold uppercase">Payment</p>
              <p className="font-display text-4xl">3 months instalments</p>
            </div>
          </div>
        </div>
      </section>

      <section id="lessons" className="bg-muted py-20">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 md:grid-cols-3">
          <div className="rounded-2xl bg-card p-8 shadow">
            <Car className="h-8 w-8 text-primary" />
            <h3 className="mt-4 font-display text-3xl text-secondary">Single lesson</h3>
            <p className="mt-2 text-2xl font-extrabold">R250 – R300</p>
            <p className="mt-2 text-muted-foreground">
              Need extra practice? Book one lesson at a time.
            </p>
          </div>
          <div className="rounded-2xl bg-card p-8 shadow">
            <Truck className="h-8 w-8 text-primary" />
            <h3 className="mt-4 font-display text-3xl text-secondary">Truck hire</h3>
            <p className="mt-2 text-2xl font-extrabold">R800</p>
            <p className="mt-2 text-muted-foreground">Hire our truck for your Code 10 test day.</p>
          </div>
          <div className="rounded-2xl bg-secondary p-8 text-secondary-foreground shadow">
            <h3 className="font-display text-3xl text-accent">Why Tatana?</h3>
            <ul className="mt-4 space-y-3">
              {[
                "Code 8 and Code 10 training",
                "Affordable instalment plans",
                "Easy to find, next to Phumulani Mall",
                "Patient, friendly instructors",
              ].map((t) => (
                <li key={t} className="flex gap-2">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-accent" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mx-auto mt-14 max-w-xl px-4 text-center text-xl font-semibold italic text-secondary">
          "For Nothing Is Impossible With God"{" "}
          <span className="block text-base not-italic text-muted-foreground">— Luke 1:37</span>
        </p>
      </section>

      <section id="contact" className="bg-secondary py-20 text-secondary-foreground">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 md:grid-cols-2">
          <div>
            <h2 className="font-display text-5xl">
              Book your <span className="text-primary">lessons</span>
            </h2>
            <p className="mt-3 opacity-80">
              WhatsApp {WHATSAPP_NUMBER} or call any of our numbers below to secure your spot.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-xl bg-accent px-4 py-3 font-bold text-accent-foreground"
              >
                <MessageCircle className="h-5 w-5 shrink-0" /> {WHATSAPP_NUMBER}
                <span className="ml-auto rounded-full bg-secondary px-2 py-0.5 text-xs font-semibold text-secondary-foreground">
                  WhatsApp
                </span>
              </a>
              {callPhones.map((p) => (
                <a
                  key={p}
                  href={tel(p)}
                  className="flex items-center gap-3 rounded-xl bg-accent px-4 py-3 font-bold text-accent-foreground"
                >
                  <Phone className="h-5 w-5 shrink-0" /> {p}
                </a>
              ))}
            </div>
          </div>
          <div className="rounded-2xl bg-primary p-8 text-primary-foreground">
            <MapPin className="h-10 w-10" />
            <h3 className="mt-4 font-display text-3xl">Find us</h3>
            <p className="mt-2 text-lg">
              Tembisa, Winnie Mandela Zone 5<br />
              Next to Phumulani Mall
              <br />
              Stand No. 5875
            </p>
            <a
              target="_blank"
              rel="noreferrer"
              href="https://www.google.com/maps/search/?api=1&query=Phumulani+Mall+Tembisa"
              className="mt-6 inline-block rounded-full bg-primary-foreground px-5 py-2 font-bold text-primary"
            >
              Open in Maps
            </a>
          </div>
        </div>
      </section>

      <footer className="bg-foreground py-6 text-center text-sm text-background">
        © {new Date().getFullYear()} Tatana Driving School · Drive Your Future
      </footer>
    </div>
  );
}
