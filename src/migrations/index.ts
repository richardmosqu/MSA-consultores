import * as migration_20261124_213334_initial from './20261124_213334_initial';
import * as migration_20261125_022357_highlights_block from './20261125_022357_highlights_block';
import * as migration_20261130_185552_tools_gallery_seed from './20261130_185552_tools_gallery_seed';

export const migrations = [
  {
    up: migration_20261124_213334_initial.up,
    down: migration_20261124_213334_initial.down,
    name: '20261124_213334_initial',
  },
  {
    up: migration_20261125_022357_highlights_block.up,
    down: migration_20261125_022357_highlights_block.down,
    name: '20261125_022357_highlights_block',
  },
  {
    up: migration_20261130_185552_tools_gallery_seed.up,
    down: migration_20261130_185552_tools_gallery_seed.down,
    name: '20261130_185552_tools_gallery_seed'
  },
];
