import Image from "next/image";
import { CheckCircleIcon } from "@phosphor-icons/react/dist/ssr";
import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import SectionHead from "@/components/ui/SectionHead";
import AmuletForm from "@/components/amulets/AmuletForm";
import { pageMetadata } from "@/lib/seo";
import {
  amuletIntro,
  amuletTradition,
  kavachas,
  makingSteps,
  wearing,
} from "@/content/amulets";

export const metadata = pageMetadata({
  title: "Kavacha Amulets",
  description:
    "Personal protective kavacha amulets from the Pañcarātra tradition, prepared and awakened through pūjā for you.",
  path: "/amulets",
});

export default function AmuletsPage() {
  return (
    <main id="main">
      {/* 1 · Dark split hero */}
      <section aria-labelledby="amulet-title" className="surface-maroon page-top pb-16 md:pb-24">
        <div className="container-page grid items-center gap-10 md:grid-cols-2">
          <div>
            <p className="head__eyebrow" style={{ color: "#D7B980" }}>{amuletIntro.eyebrow}</p>
            <h1 id="amulet-title" className="font-display text-5xl leading-[1.02] text-ivory md:text-6xl">
              {amuletIntro.title}
            </h1>
            <p className="mt-5 max-w-xl text-lg text-ivory/85">{amuletIntro.lead}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#order" className="btn btn-gold">Enquire about an amulet</a>
              <a href="#tradition" className="btn" style={{ color: "#F4EEE2", border: "1px solid rgba(244,238,226,.7)", background: "transparent" }}>Learn more</a>
            </div>
          </div>
          <div>
            <Image
              src="/images/amulets/amulet-tradition.webp"
              alt="A silver kavacha amulet engraved with Sanskrit, lit by a warm glow"
              width={760}
              height={747}
              priority
              className="w-full rounded-[2rem] object-cover shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* 2 · Tradition: text with an overlapping image pair */}
      <Section id="tradition" tone="ivory" labelledBy="tradition-title">
        <div className="grid items-center gap-12 md:grid-cols-[1.05fr_1fr]">
          <Reveal className="relative pb-16 md:pb-0">
            <Image
              src="/images/amulets/amulet-detail.webp"
              alt="Close view of the engraved sleeve of a kavacha"
              width={900}
              height={880}
              className="w-[82%] rounded-2xl object-cover shadow-xl"
            />
            <Image
              src="/images/amulets/yantra-plate.webp"
              alt="A copper yantra with a six-pointed star and lotus petals, resting in a silver dish"
              width={560}
              height={610}
              className="absolute -bottom-2 right-0 w-[48%] rounded-2xl border-4 border-ivory object-cover shadow-xl md:-bottom-10"
            />
          </Reveal>
          <div>
            <SectionHead id="tradition-title" eyebrow="Tradition" title={amuletTradition.title} />
            <Reveal className="grid gap-4">
              {amuletTradition.paragraphs.map((p) => <p key={p}>{p}</p>)}
              <blockquote className="border-l-2 border-brass pl-4 font-display text-xl italic text-maroon">
                {amuletTradition.benefits}
              </blockquote>
              <p className="text-sm text-taupe">{amuletTradition.lineage}</p>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* 3 · The three kavachas: alternating full-width feature rows */}
      <Section tone="cream" labelledBy="select-title">
        <SectionHead
          id="select-title"
          eyebrow="Selection"
          title="Three amulets — single or combined"
          lead="Any combination can be arranged, including after a personal consultation."
        />
        <ul className="grid gap-16 md:gap-24">
          {kavachas.map((k, i) => (
            <Reveal
              as="li"
              key={k.name}
              className="grid items-center gap-8 md:grid-cols-2 md:gap-14"
            >
              <Image
                src={k.image}
                alt={`${k.name} — a silver kavacha amulet`}
                width={760}
                height={900}
                className={`aspect-[4/3] w-full rounded-2xl object-cover shadow-lg ${i % 2 ? "md:order-2" : ""}`}
              />
              <div>
                <span className="font-display text-6xl text-brass/60">0{i + 1}</span>
                <p className="head__eyebrow">{k.kind}</p>
                <h3 className="font-display text-3xl text-maroon md:text-4xl">{k.name}</h3>
                <p className="mt-3 text-lg">{k.text}</p>
                <a href="#order" className="btn btn-ghost mt-6">Enquire</a>
              </div>
            </Reveal>
          ))}
        </ul>
      </Section>

      {/* 4 · Preparation: banner photo, then numbered step cards */}
      <Section tone="maroon" labelledBy="making-title" className="marked marked--dark">
        <SectionHead
          id="making-title"
          eyebrow="Preparation"
          title="How your amulet is made"
          lead="Each kavacha is prepared individually, so timing depends on the number of amulets."
        />
        <Reveal>
          <Image
            src="/images/amulets/yantra-copper.webp"
            alt="A hand-embossed copper yantra with gold-coloured marks"
            width={660}
            height={726}
            className="mx-auto mb-10 h-72 w-full max-w-3xl rounded-2xl object-cover object-center md:h-96"
          />
        </Reveal>
        <ol className="grid gap-5 md:grid-cols-4">
          {makingSteps.map((s, i) => (
            <Reveal
              as="li"
              key={s.title}
              index={i}
              className="rounded-2xl border border-white/15 bg-white/5 p-6"
            >
              <span className="font-display text-5xl text-brass-light">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-2 font-display text-xl text-ivory">{s.title}</h3>
              <p className="mt-2 text-ivory/80">{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </Section>

      {/* 5 · Wearing: photo beside a check list */}
      <Section tone="ivory" labelledBy="wear-title">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div className="order-2 md:order-1">
            <SectionHead id="wear-title" eyebrow="Wearing" title="A companion for everyday life" />
            <ul className="grid gap-4">
              {wearing.map((w, i) => (
                <Reveal as="li" key={w} index={i} className="flex gap-3">
                  <CheckCircleIcon size={24} weight="fill" className="mt-0.5 flex-none text-brass" aria-hidden="true" />
                  <span>{w}</span>
                </Reveal>
              ))}
            </ul>
          </div>
          <Reveal className="order-1 md:order-2">
            <Image
              src="/images/amulets/worn.webp"
              alt="A kavacha worn on a chain around the neck"
              width={900}
              height={890}
              className="w-full rounded-[2rem] object-cover shadow-xl"
            />
          </Reveal>
        </div>
      </Section>

      {/* 6 · Enquiry */}
      <Section id="order" tone="cream" labelledBy="order-title">
        <SectionHead
          id="order-title"
          eyebrow="Order"
          title="Enquire about your amulet"
          lead="Share your birth details and choice of amulet. We will confirm the details, price and timeline with you directly."
        />
        <AmuletForm />
      </Section>
    </main>
  );
}
