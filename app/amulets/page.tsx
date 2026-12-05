import Image from "next/image";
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
      <Section tone="ivory" labelledBy="amulet-title" className="page-top">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <Reveal className="cathead">
            <p className="head__eyebrow">{amuletIntro.eyebrow}</p>
            <h1 id="amulet-title" className="cathead__title">{amuletIntro.title}</h1>
            <p className="cathead__lead">{amuletIntro.lead}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#order" className="btn btn-primary">Enquire about an amulet</a>
              <a href="#tradition" className="btn btn-ghost">Learn more</a>
            </div>
          </Reveal>
          <Reveal>
            <Image
              src="/images/art/narasimha.webp"
              alt="Lord Narasiṁha, the deity of the kavacha tradition"
              width={900}
              height={1100}
              priority
              className="h-auto w-full rounded-sm object-cover"
            />
          </Reveal>
        </div>
      </Section>

      <Section id="tradition" tone="cream" labelledBy="tradition-title">
        <SectionHead id="tradition-title" eyebrow="Tradition" title={amuletTradition.title} />
        <div className="grid gap-8 md:grid-cols-2">
          <Reveal className="grid gap-4">
            {amuletTradition.paragraphs.map((p) => <p key={p}>{p}</p>)}
          </Reveal>
          <Reveal className="grid gap-4">
            <p><strong>Benefits.</strong> {amuletTradition.benefits}</p>
            <p><strong>Lineage.</strong> {amuletTradition.lineage}</p>
          </Reveal>
        </div>
      </Section>

      <Section tone="ivory" labelledBy="select-title">
        <SectionHead
          id="select-title"
          eyebrow="Selection"
          title="Three amulets — single or combined"
          lead="Any combination can be arranged, including after a personal consultation."
        />
        <ul className="grid gap-8 md:grid-cols-3">
          {kavachas.map((k, i) => (
            <Reveal as="li" key={k.name} index={i} className="grid content-start gap-3">
              <Image
                src={k.image}
                alt=""
                width={640}
                height={480}
                className="aspect-[4/3] w-full rounded-sm object-cover"
              />
              <p className="head__eyebrow">{k.kind}</p>
              <h3 className="font-display text-2xl text-maroon">{k.name}</h3>
              <p>{k.text}</p>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section tone="maroon" labelledBy="making-title">
        <SectionHead
          id="making-title"
          eyebrow="Preparation"
          title="How your amulet is made"
          lead="Each kavacha is prepared individually, so timing depends on the number of amulets."
        />
        <ol className="grid gap-8 md:grid-cols-4">
          {makingSteps.map((s, i) => (
            <Reveal as="li" key={s.title} index={i} className="grid content-start gap-2">
              <span className="font-display text-4xl text-brass-light">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="font-display text-xl">{s.title}</h3>
              <p>{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </Section>

      <Section tone="ivory" labelledBy="wear-title">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <Reveal>
            <Image
              src="/images/consultation/astrology-chart.jpg"
              alt="Horoscope charts used to prepare a personal amulet"
              width={800}
              height={600}
              className="h-auto w-full rounded-sm object-cover"
            />
          </Reveal>
          <div>
            <SectionHead id="wear-title" eyebrow="Wearing" title="A companion for everyday life" />
            <ul className="grid list-disc gap-2 pl-5">
              {wearing.map((w) => <li key={w}>{w}</li>)}
            </ul>
          </div>
        </div>
      </Section>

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
