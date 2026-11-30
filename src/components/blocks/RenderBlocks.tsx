import type { Page } from '@/payload-types'
import type { Site } from '@/lib/site'
import {
  ContentBlock,
  CtaBlock,
  DepartmentsBlock,
  FaqBlock,
  FeaturesBlock,
  GalleryBlock,
  HighlightsBlock,
  ImageTextBlock,
  LatestPostsBlock,
  ServicesGridBlock,
  StatsBlock,
  TeamGridBlock,
  TestimonialsBlock,
  TimelineBlock,
  ToolsBlock,
} from './Blocks'
import { HeroBlock } from './Hero'
import { loadDesign } from '@/designs/registry'
import type { OverrideProps } from '@/designs/types'
import { pagePhoto } from '@/lib/demo-photos'
import type { Crumb } from '../Breadcrumbs'

export async function RenderBlocks({
  blocks,
  site,
  page,
  breadcrumbs,
}: {
  blocks: Page['layout']
  site: Site
  /** Slug de la página del builder ('inicio', 'nosotros'…) */
  page: string
  breadcrumbs?: Crumb[]
}) {
  if (!blocks?.length) return null
  const design = await loadDesign(site.design)
  return (
    <>
      {blocks.map((block, i) => {
        const key = block.id ?? `${block.blockType}-${i}`
        // Bloque propio de la propuesta de diseño activa, si lo tiene.
        const Override = design.blocks?.[block.blockType] as
          | ((props: OverrideProps<typeof block.blockType>) => React.ReactNode)
          | undefined
        if (Override) {
          return (
            <Override
              key={key}
              block={block as never}
              site={site}
              first={i === 0}
              index={i}
              blocks={blocks}
              page={page}
              breadcrumbs={i === 0 ? breadcrumbs : undefined}
            />
          )
        }
        switch (block.blockType) {
          case 'hero':
            return (
              <HeroBlock
                key={key}
                block={block}
                site={site}
                first={i === 0}
                demo={pagePhoto[page]}
                breadcrumbs={i === 0 ? breadcrumbs : undefined}
              />
            )
          case 'highlights':
            return <HighlightsBlock key={key} block={block} site={site} />
          case 'stats':
            return <StatsBlock key={key} block={block} />
          case 'servicesGrid':
            return <ServicesGridBlock key={key} block={block} site={site} />
          case 'departments':
            return <DepartmentsBlock key={key} block={block} site={site} />
          case 'content':
            return <ContentBlock key={key} block={block} />
          case 'imageText':
            return <ImageTextBlock key={key} block={block} site={site} demo={page === 'cultura-msa' ? 'kickoff-room' : 'office-open'} />
          case 'features':
            return <FeaturesBlock key={key} block={block} />
          case 'timeline':
            return <TimelineBlock key={key} block={block} />
          case 'teamGrid':
            return <TeamGridBlock key={key} block={block} site={site} />
          case 'latestPosts':
            return <LatestPostsBlock key={key} block={block} site={site} />
          case 'testimonials':
            return <TestimonialsBlock key={key} block={block} site={site} />
          case 'faq':
            return <FaqBlock key={key} block={block} />
          case 'tools':
            return <ToolsBlock key={key} block={block} site={site} />
          case 'gallery':
            return <GalleryBlock key={key} block={block} site={site} />
          case 'cta':
            return <CtaBlock key={key} block={block} site={site} />
          default:
            return null
        }
      })}
    </>
  )
}
