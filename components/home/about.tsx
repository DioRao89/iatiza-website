"use client"

import Image, { ImageProps } from "next/image"
import { FC, ReactNode } from "react"
import { motion } from "motion/react"

import Glass from "@/components/app/glass"
import cristina from "@/public/team/cristina.png"
import dionisio from "@/public/team/dionisio.png"

/* -------------------------------------------------------------------------
 * Quem somos
 *
 * The two founders side by side on one stage, and the three answers that
 * explain the company next to them: who we are, what we do, why we do it.
 *
 * On desktop the stage is sticky in the left column while the answers scroll
 * past on the right, and whichever answer sits in the middle of the screen is
 * the one lit up, the same "the one you are reading is the bright one" idea
 * the services list uses. On phones everything simply stacks: headline,
 * stage, answers.
 * ---------------------------------------------------------------------- */

interface Founder {
  name: string
  title: string
  picture: ImageProps["src"]
}

const CRIS: Founder = {
  name: "Cris",
  title: "Estrategista de Gente e Cultura",
  picture: cristina,
}

const DIONISIO: Founder = {
  name: "Dionisio",
  title: "Chefe de IAtização",
  picture: dionisio,
}

interface Pillar {
  label: string
  title: ReactNode
  description: ReactNode
}

const PILLARS: Pillar[] = [
  {
    label: "Quem somos",
    title: (
      <>
        Uma entende de gente. O outro,{" "}
        <span className="text-primary">de tecnologia</span>
      </>
    ),
    description: (
      <>
        A Cris tem <b>mais de 20 anos</b> de estrada entre cooperativas de
        crédito, liderança e cultura. O Dionisio é engenheiro da computação,
        foi pesquisador na Itália e já levou seus programas a{" "}
        <b>nove países</b>. A IATIZA nasceu desse encontro. Junto com o nosso
        time, a gente <b>senta com quem faz o trabalho acontecer</b> antes de
        falar em ferramenta.
      </>
    ),
  },
  {
    label: "O que fazemos",
    title: (
      <>
        Levamos a IA <span className="text-primary">pra dentro da rotina</span>
      </>
    ),
    description: (
      <>
        Nosso método se chama <b>IAtização</b> e cabe no nosso nome: <b>I</b>
        dentificar, <b>A</b>nalisar, <b>T</b>estar, <b>I</b>mplementar,{" "}
        <b>Z</b>elar e <b>A</b>prender. A sua equipe aprende enquanto constrói,
        em ciclos curtos, com resultado medido.{" "}
        <b>Só ganha escala o que funcionou no seu negócio.</b>
      </>
    ),
  },
  {
    label: "Por que fazemos",
    title: (
      <>
        Porque IA serve pra <span className="text-primary">devolver tempo</span>
      </>
    ),
    description: (
      <>
        Muita empresa libera a IA pra equipe e depois não sabe quem usa nem o
        que mudou. A gente faz a pergunta que importa:{" "}
        <b>&quot;mas e o resultado?&quot;</b>. Pra nós, ele aparece quando o
        retrabalho diminui e <b>sobra tempo pro que só gente faz</b>: ouvir,
        decidir, cuidar do cliente.
      </>
    ),
  },
]

const NameTag: FC<Founder & { className?: string }> = ({
  name,
  title,
  className,
}) => (
  <Glass
    className={`px-4 py-2 flex flex-col ${className}`}
    radius={14}
    frost={10}
  >
    <span className="text-sm font-bold">{name}</span>
    <span className="text-xs text-foreground/60">{title}</span>
  </Glass>
)

const Stage: FC = () => (
  <div>
    {/* As tall as the cut-outs themselves, so no empty band is left above
        their heads next to the headline. */}
    <div className="relative aspect-[10/7] w-full">
      {/* Backlight: the brand blue pooling behind the two of them. */}
      <div
        aria-hidden
        className="absolute inset-x-[5%] top-0 bottom-0 rounded-full bg-radial from-primary/45 via-primary/10 to-transparent blur-2xl"
      />
      {/* Dashed rings, echoing the oracle right below this section. They are
          taller than the stage, so only their upper arcs show behind the
          two of them. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <svg
          viewBox="0 0 400 400"
          className="absolute left-1/2 top-[4%] w-[85%] -translate-x-1/2"
        >
          {[190, 160, 130].map((r) => (
            <circle
              key={r}
              cx="200"
              cy="200"
              r={r}
              fill="none"
              stroke="var(--primary)"
              strokeOpacity={0.18}
              strokeWidth="1.5"
              strokeDasharray="6 6"
            />
          ))}
        </svg>
      </div>

      <div className="absolute left-0 bottom-0 z-1 h-[94%] w-[62%]">
        <Image
          src={CRIS.picture}
          alt={`${CRIS.name}, ${CRIS.title} da IATIZA`}
          sizes="(max-width: 768px) 62vw, 360px"
          className="size-full object-contain object-bottom"
        />
      </div>
      <div className="absolute right-0 bottom-0 z-2 h-full w-[64%]">
        <Image
          src={DIONISIO.picture}
          alt={`${DIONISIO.name}, ${DIONISIO.title} da IATIZA`}
          sizes="(max-width: 768px) 64vw, 380px"
          className="size-full object-contain object-bottom"
        />
      </div>

      {/* The cut-outs stop at the waist; fade them into the page instead of
          leaving a hard edge. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 z-2 h-1/4 bg-linear-to-t from-background to-transparent"
      />

      {/* Wide screens only: the two tags float over the photos. */}
      <NameTag
        {...CRIS}
        className="max-lg:hidden absolute z-3 left-[4%] bottom-[8%]"
      />
      <NameTag
        {...DIONISIO}
        className="max-lg:hidden absolute z-3 right-[4%] bottom-[2%]"
      />
    </div>

    {/* Anything narrower: together the tags are wider than the photos, so
        they sit under them instead, each on its founder's side. */}
    <div className="lg:hidden mt-3 flex items-start justify-between gap-3">
      {[CRIS, DIONISIO].map(({ name, title }, index) => (
        /* Plain cards rather than glass: down here there is only the white
           page behind them, nothing for the glass to bend. */
        <div
          key={name}
          className={`min-w-0 flex flex-col rounded-[14px] border border-primary/10 bg-primary/3 px-4 py-2 ${index ? "text-right" : ""}`}
        >
          <span className="text-sm font-bold">{name}</span>
          <span className="text-xs text-foreground/60">{title}</span>
        </div>
      ))}
    </div>
  </div>
)

/** The band, as a viewport margin: only the middle 30% of the screen counts. */
const FOCUS_BAND = "-35% 0px -35% 0px"

const PillarItem: FC<Pillar & { index: number }> = ({
  label,
  title,
  description,
  index,
}) => (
  <motion.article
    initial={{ opacity: 0.25 }}
    whileInView={{ opacity: 1 }}
    viewport={{ margin: FOCUS_BAND }}
    transition={{ duration: 0.5, ease: "easeOut" }}
    className="group relative flex gap-5 md:gap-6"
  >
    <div className="flex flex-col items-center gap-3">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-background">
        {String(index + 1).padStart(2, "0")}
      </span>
      <span className="w-px flex-1 bg-linear-to-b from-primary/40 to-transparent group-last:hidden" />
    </div>
    <div className="flex flex-col gap-2 pb-12 md:pb-20 group-last:pb-0">
      <span className="text-xs font-bold uppercase tracking-widest text-primary">
        {label}
      </span>
      <h3 className="text-2xl md:text-3xl font-bold text-balance">{title}</h3>
      <p className="text-sm md:text-base text-foreground/80">{description}</p>
    </div>
  </motion.article>
)

const About: FC = () => (
  <section
    id="quem-somos"
    aria-labelledby="quem-somos-title"
    className="overflow-x-clip"
  >
    {/* The container only pads itself on phones; between there and its full
        width this section would otherwise run into the screen edges. */}
    <div className="container mt-24 md:mt-40 md:max-xl:px-6 grid gap-10 md:grid-cols-2 md:gap-x-16 md:gap-y-12">
      <header className="flex flex-col gap-3 max-md:items-center max-md:text-center md:col-start-2">
        <span className="text-xs font-bold uppercase tracking-widest text-primary">
          Quem está por trás
        </span>
        <h2
          id="quem-somos-title"
          className="text-4xl md:text-6xl font-bold text-balance"
        >
          Gente de verdade
          <br />
          por trás da <span className="text-primary">IA</span>
        </h2>
      </header>

      {/* Spans both rows on desktop so the sticky stage can travel the whole
          height of the answers beside it. */}
      <div className="md:col-start-1 md:row-start-1 md:row-span-2">
        <div className="md:sticky md:top-24 max-md:mx-auto max-md:max-w-md">
          <Stage />
        </div>
      </div>

      <div className="flex flex-col md:col-start-2 md:pt-4">
        {PILLARS.map((pillar, index) => (
          <PillarItem key={pillar.label} index={index} {...pillar} />
        ))}
      </div>
    </div>
  </section>
)

export default About
