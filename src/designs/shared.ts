import type { Block, Of } from './types'

export type { Block, Of, OverrideProps, BlockOverrides, PageOverrides, DesignModule, Crumb, TeamGroupEntry } from './types'

export const findBlock = <T extends Block['blockType']>(blocks: Block[], type: T) =>
  blocks.find((b) => b.blockType === type) as Of<T> | undefined
