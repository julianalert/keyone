import type { Metadata } from 'next'
import Image from 'next/image'
import { AnnouncementBadge } from '@/components/marketing/elements/announcement-badge'
import { ButtonLink, PlainButtonLink } from '@/components/marketing/elements/button'
import { Main } from '@/components/marketing/elements/main'
import { Screenshot } from '@/components/marketing/elements/screenshot'
import { Section } from '@/components/marketing/elements/section'
import { Wallpaper } from '@/components/marketing/elements/wallpaper'
import { AlertTriangleIcon } from '@/components/marketing/icons/alert-triangle-icon'
import { ArrowNarrowRightIcon } from '@/components/marketing/icons/arrow-narrow-right-icon'
import { BanknotesIcon } from '@/components/marketing/icons/banknotes-icon'
import { BellIcon } from '@/components/marketing/icons/bell-icon'
import { ChartLineIcon } from '@/components/marketing/icons/chart-line-icon'
import { ChartPieCircleIcon } from '@/components/marketing/icons/chart-pie-circle-icon'
import { CheckmarkIcon } from '@/components/marketing/icons/checkmark-icon'
import { DocumentIcon } from '@/components/marketing/icons/document-icon'
import { KeyIcon } from '@/components/marketing/icons/key-icon'
import { SlidersIcon } from '@/components/marketing/icons/sliders-icon'
import { UserArrowRightIcon } from '@/components/marketing/icons/user-arrow-right-icon'
import { LightingBoltIcon } from '@/components/marketing/icons/lighting-bolt-icon'
import { RepeatIcon } from '@/components/marketing/icons/repeat-icon'
import { TerminalIcon } from '@/components/marketing/icons/terminal-icon'
import { FAQsTwoColumnAccordion, Faq } from '@/components/marketing/sections/faqs-two-column-accordion'
import { Feature, FeaturesThreeColumn } from '@/components/marketing/sections/features-three-column'
import { FeaturesWithLargeDemo, Feature as ProblemFeature } from '@/components/marketing/sections/features-with-large-demo'
import { HeroLeftAlignedWithDemo } from '@/components/marketing/sections/hero-left-aligned-with-demo'
import { Stat, StatsThreeColumnWithDescription } from '@/components/marketing/sections/stats-three-column-with-description'
import { TestimonialLargeQuote } from '@/components/marketing/sections/testimonial-with-large-quote'
import { CatalogCard, getCatalog } from './catalog'
import { faqs } from './faqs'
import { GuideGrid } from './guides/guide-card'
import { getAllGuides } from './guides/guides'
import { FlowIllustration, type ToolGroup } from './flow-illustration'
import { StartFreeCallToAction } from './start-free-cta'
import { KeySprawlDemo, StructureDemo } from './demos'
import { UseCaseGrid } from './use-cases/use-case-grid'
import { pageMetadata, SITE_DESCRIPTION, SITE_NAME, SITE_TAGLINE, SITE_URL } from './seo'

// Regenerate hourly so the catalog section picks up changes to catalog_apis
export const revalidate = 3600

export const metadata: Metadata = pageMetadata({
  title: `${SITE_NAME} | ${SITE_TAGLINE}`,
  absoluteTitle: true,
  description: SITE_DESCRIPTION,
  path: '/',
})

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const problems = [
  {
    title: 'A key for every tool, for every client',
    body: 'Each new client means a new OpenAI key, a new Anthropic key, a new Perplexity key, scattered across .env files, n8n credentials and Make connections. You manage all of them.',
    icon: <KeyIcon />,
  },
  {
    title: 'One bill, many clients',
    body: 'Every provider bills your agency for all your clients at once. Splitting it per client means spreadsheets, guesses, and a lost afternoon every month.',
    icon: <DocumentIcon />,
  },
  {
    title: 'No brakes per client',
    body: 'Provider limits apply to your whole account, not to one client. A single runaway loop can burn through a client’s budget before anyone looks.',
    icon: <AlertTriangleIcon />,
  },
]

const agitations = [
  { stat: '$400', text: 'burned overnight by one retry loop, on a client paying you a $300 retainer.' },
  { stat: '40+', text: 'keys to create, store, rotate and revoke once you run four tools for ten clients.' },
  { stat: '5', text: 'provider dashboards to open when a client asks what their AI actually cost.' },
]

const moreFeatures = [
  {
    benefit: 'Replace dozens of provider keys with one per client project',
    feature: 'Key management',
    body: 'Each client project gets one key that works across the whole catalog. No provider accounts, cards or keys to set up for each client; add Perplexity next week and nothing changes.',
    icon: <KeyIcon />,
  },
  {
    benefit: 'Onboard or offboard a client in a minute',
    feature: 'Per-project keys',
    body: 'Create the project, copy the key. Offboard a client, or rotate a leaked key, without touching anyone else.',
    icon: <UserArrowRightIcon />,
  },
  {
    benefit: 'Know what every client costs, to the cent',
    feature: 'Live spend tracking',
    body: 'Every call is stamped with its client, project, tool and model the moment it happens. Live spend per client, per project and per model, with no tagging or month-end reconciliation.',
    icon: <ChartPieCircleIcon />,
  },
  {
    benefit: 'Stop overspend before the call runs',
    feature: 'Budgets and limits',
    body: 'Monthly budgets per client and per project, per-call caps, and allowed tools and models, all checked before the call runs. Blocked calls return a clear reason your agent can read and explain.',
    icon: <SlidersIcon />,
  },
  {
    benefit: 'Sleep through the 2 AM loop',
    feature: 'Spike auto-freeze',
    body: 'When one client’s key suddenly spends many times its normal hourly rate, keyone freezes that key alone. Every other client keeps running.',
    icon: <LightingBoltIcon />,
  },
  {
    benefit: 'Hear about it before the client does',
    feature: 'Budget alerts',
    body: 'An email and a webhook at 50, 80 and 100% of every client and project budget. Once per threshold, not a flood.',
    icon: <BellIcon />,
  },
  {
    benefit: 'Say yes in one click',
    feature: 'Budget requests',
    body: 'When an agent needs more room it asks for it, with a reason. You approve or deny from the email. Small increases can approve themselves.',
    icon: <CheckmarkIcon />,
  },
  {
    benefit: 'Rebill with confidence, and keep your margin',
    feature: 'Client reports and CSV export',
    body: 'Set a markup per client and export line items ready to invoice. Cost, price, and rebill amount in every row.',
    icon: <DocumentIcon />,
  },
  {
    benefit: 'A FinOps reviewer you’d never hire',
    feature: 'Controller agent',
    body: 'Every morning it reviews spend, flags drift, premium models on trivial tasks, and idle budgets, and proposes the fix. Nothing changes until you click Apply.',
    icon: <ChartLineIcon />,
  },
  {
    benefit: 'Let your agents set themselves up',
    feature: 'MCP server and skill file',
    body: 'Claude Code, Cursor, or your own agent can create clients, mint project keys, and check spend through MCP. You stay in control of the limits.',
    icon: <TerminalIcon />,
  },
  {
    benefit: 'One wallet instead of five invoices',
    feature: 'Prepaid wallet',
    body: 'Top up once and spend across every provider, for every client. No card on file with each vendor, no surprise overage at month end.',
    icon: <BanknotesIcon />,
  },
  {
    benefit: 'Nothing to rebuild',
    feature: 'Streaming and SDK compatible',
    body: 'A drop-in for the OpenAI and Anthropic SDKs: change the base URL and the key. Streaming, tools, and provider headers pass straight through, so your existing code keeps working, now with a budget around it.',
    icon: <RepeatIcon />,
  },
]

const steps = [
  {
    n: '01',
    title: 'Add a client and a project',
    body: 'Mirror how you already work: Durand Construction → Quote generator. Set a monthly budget if you want one.',
  },
  {
    n: '02',
    title: 'Swap out the provider keys',
    body: 'In that client’s automations, replace the OpenAI, Anthropic and other keys with the one project key. Every tool in the catalog now runs on it.',
  },
  {
    n: '03',
    title: 'Run, watch, rebill',
    body: 'Spend lands on the right client in real time. At month end, export the CSV and send the invoice.',
  },
]

// Shown in the solution diagram if the live catalog can't be loaded
const fallbackTools = ['OpenAI', 'Anthropic', 'Perplexity', 'Google Maps via Apify', 'DataForSEO']


/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default async function HomePage() {
  const catalog = await getCatalog()
  const tools = catalog.length > 0 ? catalog.map(api => api.name) : fallbackTools
  const toolGroups: ToolGroup[] =
    catalog.length > 0
      ? [
          { label: 'AI models', categories: ['ai'] },
          { label: 'Search', categories: ['search'] },
          { label: 'Data', categories: ['geo', 'seo', 'social'] },
        ]
          .map(g => ({ label: g.label, tools: catalog.filter(api => g.categories.includes(api.category)).map(api => api.name) }))
          .filter(g => g.tools.length > 0)
      : [
          { label: 'AI models', tools: ['OpenAI', 'Anthropic'] },
          { label: 'Search', tools: ['Perplexity'] },
          { label: 'Data', tools: ['Google Maps via Apify', 'DataForSEO'] },
        ]

  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: SITE_NAME,
      url: SITE_URL,
      description: SITE_DESCRIPTION,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: SITE_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}/apple-icon`,
      sameAs: ['https://x.com/notanothermrktr'],
    },
  ]

  return (
    <Main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }}
      />
      {/* Hero */}
      <HeroLeftAlignedWithDemo
        id="hero"
        eyebrow={<AnnouncementBadge href="#how" text="For agencies and freelancers who run AI for clients" cta="See how it works" />}
        headline={
          <>
            Know what every client’s <span className="text-brand-green italic dark:text-brand-lime">AI costs.</span>
          </>
        }
        subheadline={
          <p>
            Run every client’s AI through one account. See what each one spends, set its budget, and get a clear
            breakdown, whether you rebill usage or include it in your retainer.
          </p>
        }
        cta={
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
              <ButtonLink href="/signup" size="lg">
                Start with one client project (free)
              </ButtonLink>
              <PlainButtonLink href="#how" size="lg">
                See how it works <ArrowNarrowRightIcon />
              </PlainButtonLink>
            </div>
            <p className="text-sm/7 text-olive-500">No monthly subscription. Add funds when you’re ready to run.</p>
          </div>
        }
        demo={
          <Wallpaper color="green" className="rounded-lg p-3 sm:p-8">
            <div className="overflow-hidden rounded-md bg-olive-50 px-2 py-6 ring-1 ring-black/10 sm:px-6 dark:bg-olive-950">
              <FlowIllustration groups={toolGroups} />
            </div>
          </Wallpaper>
        }
      />

      {/* Testimonial */}
      <TestimonialLargeQuote
        id="testimonial"
        quote={
          <p>
            We run automations for a dozen construction companies, and I was managing a separate set of API keys for
            each of them, then rebuilding the AI bill by hand every month. Now it’s one account, one key per client
            project with a budget, and invoicing is an export.
          </p>
        }
        img={<Image src="/clement.jpg" alt="Clement Bernard, founder of VisionBTP.com" width={96} height={96} />}
        name="Clement Bernard"
        byline={
          <>
            Founder,{' '}
            <a href="https://www.visionbtp.com" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
              VisionBTP.com
            </a>{' '}
            · AI Automation Agency
          </>
        }
      />

      {/* Problem */}
      <FeaturesWithLargeDemo
        id="problem"
        eyebrow="The problem"
        headline="Ten clients, four tools each: forty API keys to manage."
        demo={
          <Screenshot className="rounded-lg" wallpaper="brown" placement="bottom-right">
            <KeySprawlDemo />
          </Screenshot>
        }
        features={problems.map(p => (
          <ProblemFeature key={p.title} icon={p.icon} headline={p.title} subheadline={<p>{p.body}</p>} />
        ))}
      />

      {/* Agitate */}
      <StatsThreeColumnWithDescription
        id="stakes"
        heading="Every new client multiplies the risk."
        description={
          <p>
            Every client you sign adds a key per tool to your pile, more workflows that can loop, and more cost you
            can’t attribute. You end up absorbing the overages, because you can’t prove which client caused them.
          </p>
        }
      >
        {agitations.map(a => (
          <Stat key={a.stat} stat={<span className="font-display text-5xl/14">{a.stat}</span>} text={a.text} />
        ))}
      </StatsThreeColumnWithDescription>

      {/* Solution */}
      <Section
        id="solution"
        eyebrow="The solution"
        headline="One account for your agency. Keys & spend, handled."
        subheadline={
          <p>
            keyone sits between your automations and the AI providers. You organize it by client and project, the way
            you already work, and every call is attributed to the right client and checked against its limits.
          </p>
        }
      >
        <Wallpaper color="green" className="rounded-lg p-4 sm:p-10">
          <div className="overflow-hidden rounded-sm ring-1 ring-black/10">
            <StructureDemo tools={tools} />
          </div>
        </Wallpaper>
      </Section>

      {/* Features: what the solution does */}
      <FeaturesThreeColumn
        id="features"
        className="pt-0"
        features={moreFeatures.map(f => (
          <Feature
            key={f.feature}
            icon={f.icon}
            headline={f.benefit}
            subheadline={
              <p>
                <span className="font-medium text-olive-950 dark:text-white">{f.feature}.</span> {f.body}
              </p>
            }
          />
        ))}
      />

      {/* How it works */}
      <Section id="how" eyebrow="How it works" headline="Live in minutes.">
        <div className="flex flex-col gap-10">
          <div className="grid grid-cols-1 gap-2 md:grid-cols-3">
            {steps.map(s => (
              <div key={s.n} className="rounded-xl bg-olive-950/2.5 p-6 dark:bg-white/5">
                <p className="font-display text-4xl/10 text-brand-green dark:text-brand-lime">{s.n}</p>
                <h3 className="mt-4 text-base/7 font-medium text-olive-950 dark:text-white">{s.title}</h3>
                <p className="mt-2 text-sm/7 text-olive-700 dark:text-olive-400">{s.body}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-4">
            <p className="text-sm/7 font-semibold text-olive-700 dark:text-olive-400">In the catalog today</p>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {catalog.map(api => (
                <CatalogCard key={api.slug} api={api} />
              ))}
              <div className="flex items-center justify-center rounded-xl p-6 text-sm/7 text-olive-500 outline-1 -outline-offset-1 outline-olive-950/10 outline-dashed dark:outline-white/10">
                More tools every month
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Testimonial */}
      <TestimonialLargeQuote
        id="testimonial-pawcraft"
        quote={
          <p>
            Every plan we sell is thirty training sessions written by AI. I used to worry that one bad retry loop would
            drain our AI budget overnight. Now the plan generator runs on its own keyone key with a hard budget, and I can
            see exactly what each plan costs us to make.
          </p>
        }
        img={<Image src="/albert.jpg" alt="Albert Valentine, co-founder of PawCraftPlan.com" width={96} height={96} />}
        name="Albert Valentine"
        byline={
          <>
            Co-founder,{' '}
            <a href="https://pawcraftplan.com" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
              PawCraftPlan.com
            </a>{' '}
            · AI dog training plans
          </>
        }
      />

      {/* Who it's for */}
      <Section
        id="use-cases"
        eyebrow="Who it’s for"
        headline="Built for anyone who runs AI for clients."
        subheadline={
          <p>
            An agency of twenty or a freelancer with two clients, on n8n, Make or a codebase: you pay the providers,
            your clients get the work, and you need to know what each one cost.
          </p>
        }
        cta={
          <PlainButtonLink href="/use-cases" className="self-start">
            All use cases <ArrowNarrowRightIcon />
          </PlainButtonLink>
        }
      >
        <UseCaseGrid />
      </Section>

      {/* Guides */}
      <Section
        id="guides"
        eyebrow="Guides"
        headline="Learn how agencies and freelancers run AI for clients."
        cta={
          <PlainButtonLink href="/guides" className="self-start">
            All guides <ArrowNarrowRightIcon />
          </PlainButtonLink>
        }
      >
        <GuideGrid guides={getAllGuides()} headingLevel="h3" />
      </Section>

      {/* FAQs */}
      <FAQsTwoColumnAccordion id="faqs" headline="Questions agencies and freelancers ask.">
        {faqs.map((f, i) => (
          <Faq key={f.q} id={`faq-${i + 1}`} question={f.q} answer={f.a} />
        ))}
      </FAQsTwoColumnAccordion>

      {/* Call To Action */}
      <StartFreeCallToAction />
    </Main>
  )
}
