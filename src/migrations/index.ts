import * as migration_20261124_213334_initial from './20261124_213334_initial';
import * as migration_20261125_022357_highlights_block from './20261125_022357_highlights_block';
import * as migration_20261130_185552_tools_gallery_seed from './20261130_185552_tools_gallery_seed';
import * as migration_20261130_201115_localized_timeline_label from './20261130_201115_localized_timeline_label';
import * as migration_20261130_203724_localized_testimonial_company from './20261130_203724_localized_testimonial_company';
import * as migration_20261203_120000_whatsapp_contrato from './20261203_120000_whatsapp_contrato';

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
    name: '20261130_185552_tools_gallery_seed',
  },
  {
    up: migration_20261130_201115_localized_timeline_label.up,
    down: migration_20261130_201115_localized_timeline_label.down,
    name: '20261130_201115_localized_timeline_label',
  },
  {
    up: migration_20261130_203724_localized_testimonial_company.up,
    down: migration_20261130_203724_localized_testimonial_company.down,
    name: '20261130_203724_localized_testimonial_company'
  },
  {
    up: migration_20261203_120000_whatsapp_contrato.up,
    down: migration_20261203_120000_whatsapp_contrato.down,
    name: '20261203_120000_whatsapp_contrato',
  },
];
