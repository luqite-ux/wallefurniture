import Link from 'next/link'

const R2_BASE =
  'https://pub-c7a22068052144a5805830c30d280128.r2.dev/tenants/951e96f6-bd77-4a57-8f4f-7cdd32040b0d'

export function InnerPageBanner({
  title,
  breadcrumbLabel,
  subBreadcrumb,
  subtitle = 'We specialize in the design, manufacture, and sale of steel-and-wood office furniture. We have an outstanding team of designers and a pre-shipment inspection team, focusing on competitive, health-conscious furniture.',
}: {
  title: string
  breadcrumbLabel: string
  subBreadcrumb?: string
  subtitle?: string
}) {
  return (
    <>
      <section className="relative w-full overflow-hidden bg-stone-900 text-white">
        <div className="absolute inset-0">
          <img
            src={`${R2_BASE}/orig-bg-174314330-clean.webp`}
            alt={title}
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/30 to-black/15" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-26">
          <h1 className="font-display text-3xl font-bold tracking-tight text-white drop-shadow-xs sm:text-4xl">
            {title}
          </h1>
          <p className="mt-3 max-w-xl text-xs leading-relaxed text-white/95 drop-shadow-xs sm:text-sm">
            {subtitle}
          </p>
        </div>
      </section>

      {/* Independent light-gray breadcrumb bar matching original site */}
      <div className="border-b border-stone-200/70 bg-[#F4F4F4]">
        <div className="mx-auto flex max-w-7xl items-center gap-2 px-4 py-3.5 text-xs text-stone-600 sm:px-6 lg:px-8">
          <span className="h-4 w-0.5 bg-[#8B2626] shrink-0" />
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 uppercase tracking-wide">
            <Link href="/" className="font-semibold text-stone-900 hover:text-[#8B2626]">
              HOME
            </Link>
            <span className="text-stone-400">&gt;</span>
            <span className={subBreadcrumb ? 'font-semibold text-stone-900' : 'text-stone-600'}>
              {breadcrumbLabel}
            </span>
            {subBreadcrumb && (
              <>
                <span className="text-stone-400">&gt;</span>
                <span className="text-stone-600">{subBreadcrumb}</span>
              </>
            )}
          </nav>
        </div>
      </div>
    </>
  )
}
