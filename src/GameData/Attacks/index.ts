import type { DigimonAttack, DigimonAttackId } from '@/Types'

import { ATTACK_CHARGE } from './charge.attack'
import { ATTACK_SAN_NO_AWA_FAST } from './san-no-awa-fast.attack'
import { ATTACK_SAN_NO_AWA_CHARGED } from './san-no-awa-charged.attack'
import { ATTACK_METAL_DROP } from './metal-drop.attack'
import { ATTACK_DOKUTOGETOGE } from './dokutogetoge.attack'
import { ATTACK_TACKLE_FAST } from './tackle-fast.attack'
import { ATTACK_TACKLE_CHARGED } from './tackle-charged.attack'
import { ATTACK_HOP_ATTACK } from './hop-attack.attack'
import { ATTACK_DOUBLE_BOBBLE } from './double-bobble.attack'
import { ATTACK_HOT_BITE } from './hot-bite.attack'
import { ATTACK_HOP_HIP } from './hop-hip.attack'
import { ATTACK_AWA } from './awa.attack'
import { ATTACK_POYOYON_TACKLE } from './poyoyon-tackle.attack'
import { ATTACK_PINECONE } from './pinecone.attack'
import { ATTACK_SHINSHUKUSEI_NO_ARU_AWA } from './shinshukusei-no-aru-awa.attack'
import { ATTACK_FOX_TAIL } from './fox-tail.attack'
import { ATTACK_SESSHOUSEKI } from './sesshouseki.attack'
import { ATTACK_PORORO_BREEZE } from './pororo-breeze.attack'
import { ATTACK_KUUKI_NO_AWA } from './kuuki-no-awa.attack'
import { ATTACK_SHABON_NO_AWA } from './shabon-no-awa.attack'
import { ATTACK_SHABON_FLOWER } from './shabon-flower.attack'
import { ATTACK_NENCHAKUSEI_NO_AWA } from './nenchakusei-no-awa.attack'
import { ATTACK_KAMITSUKI } from './kamitsuki.attack'
import { ATTACK_SMILE_FANG } from './smile-fang.attack'
import { ATTACK_SHOCK_SHOUT } from './shock-shout.attack'
import { ATTACK_PAINT_SPLASH } from './paint-splash.attack'
import { ATTACK_ROLLING_BLACK } from './rolling-black.attack'
import { ATTACK_TUMMO } from './tummo.attack'
import { ATTACK_NAIL_SCRATCH } from './nail-scratch.attack'
import { ATTACK_CHISANA_KAENDAN } from './chisana-kaendan.attack'
import { ATTACK_DOKU_NO_AWA } from './doku-no-awa.attack'
import { ATTACK_MOONLIGHT_BUBBLE } from './moonlight-bubble.attack'
import { ATTACK_METAL_STRAW } from './metal-straw.attack'
import { ATTACK_SHIPPO_BINTA } from './shippo-binta.attack'
import { ATTACK_BIRDY_HEAD } from './birdy-head.attack'
import { ATTACK_PETIT_HOLY_FLARE } from './petit-holy-flare.attack'
import { ATTACK_FOAM_SHOWER } from './foam-shower.attack'
import { ATTACK_HOWLING_HERTZ } from './howling-hertz.attack'
import { ATTACK_PUPPY_SPARK } from './puppy-spark.attack'
import { ATTACK_MIKKOMI } from './mikkomi.attack'
import { ATTACK_MINIMAL_FLASH } from './minimal-flash.attack'
import { ATTACK_CHIKUCHIKU_ROLLING } from './chikuchiku-rolling.attack'
import { ATTACK_ZONE_PACHIPACHI } from './zone-pachipachi.attack'
import { ATTACK_SAKUSAKU } from './sakusaku.attack'
import { ATTACK_SHARP_CLAWS } from './sharp-claws.attack'
import { ATTACK_BABY_FLAME } from './baby-flame.attack'
import { ATTACK_DASH_METAL } from './dash-metal.attack'
import { ATTACK_METAL_CANNON } from './metal-cannon.attack'
import { ATTACK_WILD_SCRATCH } from './wild-scratch.attack'
import { ATTACK_FIREBALL } from './fireball.attack'
import { ATTACK_BUNBUN_PUNCH } from './bunbun-punch.attack'
import { ATTACK_V_MON_HEAD } from './v-mon-head.attack'
import { ATTACK_PETIT_TWISTER } from './petit-twister.attack'
import { ATTACK_BLAZING_ICE } from './blazing-ice.attack'
import { ATTACK_BLAZING_FIRE } from './blazing-fire.attack'
import { ATTACK_BEAK_PECKER } from './beak-pecker.attack'
import { ATTACK_FEATHER_SLASH } from './feather-slash.attack'
import { ATTACK_SCRATCH_BEAT } from './scratch-beat.attack'
import { ATTACK_ROLLING_STONE } from './rolling-stone.attack'
import { ATTACK_AIR_SHOT } from './air-shot.attack'
import { ATTACK_HANE_BINTA } from './hane-binta.attack'
import { ATTACK_PUPPY_HOWLING } from './puppy-howling.attack'
import { ATTACK_PETIT_PUNCH } from './petit-punch.attack'
import { ATTACK_SILK_THREAD } from './silk-thread.attack'
import { ATTACK_NEBANEBA_NET } from './nebaneba-net.attack'
import { ATTACK_KOHENKYO } from './kohenkyo.attack'
import { ATTACK_KOYOSETSU } from './koyosetsu.attack'
import { ATTACK_CRACK_BITE } from './crack-bite.attack'
import { ATTACK_BEAT_KNUCKLE } from './beat-knuckle.attack'
import { ATTACK_ROLLING_UPPER } from './rolling-upper.attack'
import { ATTACK_DOUBLE_BACKHAND } from './double-backhand.attack'
import { ATTACK_GAO_RUSH } from './gao-rush.attack'
import { ATTACK_NUTS_SHOOT } from './nuts-shoot.attack'
import { ATTACK_LALA_SCREW } from './lala-screw.attack'
import { ATTACK_PETIT_FIRE } from './petit-fire.attack'
import { ATTACK_LITTLE_HORN } from './little-horn.attack'
import { ATTACK_ROOT_STRETCH } from './root-stretch.attack'
import { ATTACK_POISON_IVY } from './poison-ivy.attack'
import { ATTACK_SURUDOI_TSUME } from './surudoi-tsume.attack'
import { ATTACK_MARCHING_FISHES } from './marching-fishes.attack'
import { ATTACK_OSTRI_KICK } from './ostri-kick.attack'
import { ATTACK_MAGICAL_FIRE } from './magical-fire.attack'
import { ATTACK_PETIT_THUNDER } from './petit-thunder.attack'
import { ATTACK_DARK_SCRATCH } from './dark-scratch.attack'
import { ATTACK_CRAZY_GIGGLE } from './crazy-giggle.attack'
import { ATTACK_GAZIMON_CLAW } from './gazimon-claw.attack'
import { ATTACK_PARALYZE_BREATH } from './paralyze-breath.attack'
import { ATTACK_MELT_WAX } from './melt-wax.attack'
import { ATTACK_BONFIRE } from './bonfire.attack'
import { ATTACK_LUNA_CLAW } from './luna-claw.attack'
import { ATTACK_TEAR_SHOOT } from './tear-shoot.attack'
import { ATTACK_KABUTOGAESHI } from './kabutogaeshi.attack'
import { ATTACK_IAIJIN } from './iaijin.attack'
import { ATTACK_WIND_SLICER } from './wind-slicer.attack'
import { ATTACK_RUMBLE_CLAW } from './rumble-claw.attack'
import { ATTACK_SCRATCH_SMASH } from './scratch-smash.attack'
import { ATTACK_SHURIRINKEN } from './shuririnken.attack'
import { ATTACK_LIO_CLAW } from './lio-claw.attack'
import { ATTACK_CRITICAL_BITE } from './critical-bite.attack'
import { ATTACK_COMMAND_INPUT } from './command-input.attack'
import { ATTACK_DARKNESS_GEAR } from './darkness-gear.attack'
import { ATTACK_DOUBLE_LARIAT } from './double-lariat.attack'
import { ATTACK_PETIT_TORNADO } from './petit-tornado.attack'
import { ATTACK_ELEC_RUSH } from './elec-rush.attack'
import { ATTACK_PETIT_IMPULSE } from './petit-impulse.attack'
import { ATTACK_MET_TACKLE } from './met-tackle.attack'
import { ATTACK_POINTER_ARROW } from './pointer-arrow.attack'
import { ATTACK_LIGHTNING_FUR } from './lightning-fur.attack'
import { ATTACK_KENZAN_DIVE } from './kenzan-dive.attack'
import { ATTACK_BIBI_THUNDER } from './bibi-thunder.attack'
import { ATTACK_VOLT_KNUCKLE } from './volt-knuckle.attack'
import { ATTACK_WALL_RAKE } from './wall-rake.attack'
import { ATTACK_CURE_LIQUEUR } from './cure-liqueur.attack'
import { ATTACK_RETRIEVER_BARK } from './retriever-bark.attack'
import { ATTACK_SUMMON } from './summon.attack'
import { ATTACK_NIGHT_OF_FIRE } from './night-of-fire.attack'
import { ATTACK_HOWLING_FIRE } from './howling-fire.attack'
import { ATTACK_SPIRAL_BITE } from './spiral-bite.attack'

export { ATTACK_CHARGE } from './charge.attack'
export { ATTACK_SAN_NO_AWA_FAST } from './san-no-awa-fast.attack'
export { ATTACK_SAN_NO_AWA_CHARGED } from './san-no-awa-charged.attack'
export { ATTACK_METAL_DROP } from './metal-drop.attack'
export { ATTACK_DOKUTOGETOGE } from './dokutogetoge.attack'
export { ATTACK_TACKLE_FAST } from './tackle-fast.attack'
export { ATTACK_TACKLE_CHARGED } from './tackle-charged.attack'
export { ATTACK_HOP_ATTACK } from './hop-attack.attack'
export { ATTACK_DOUBLE_BOBBLE } from './double-bobble.attack'
export { ATTACK_HOT_BITE } from './hot-bite.attack'
export { ATTACK_HOP_HIP } from './hop-hip.attack'
export { ATTACK_AWA } from './awa.attack'
export { ATTACK_POYOYON_TACKLE } from './poyoyon-tackle.attack'
export { ATTACK_PINECONE } from './pinecone.attack'
export { ATTACK_SHINSHUKUSEI_NO_ARU_AWA } from './shinshukusei-no-aru-awa.attack'
export { ATTACK_FOX_TAIL } from './fox-tail.attack'
export { ATTACK_SESSHOUSEKI } from './sesshouseki.attack'
export { ATTACK_PORORO_BREEZE } from './pororo-breeze.attack'
export { ATTACK_KUUKI_NO_AWA } from './kuuki-no-awa.attack'
export { ATTACK_SHABON_NO_AWA } from './shabon-no-awa.attack'
export { ATTACK_SHABON_FLOWER } from './shabon-flower.attack'
export { ATTACK_NENCHAKUSEI_NO_AWA } from './nenchakusei-no-awa.attack'
export { ATTACK_KAMITSUKI } from './kamitsuki.attack'
export { ATTACK_SMILE_FANG } from './smile-fang.attack'
export { ATTACK_SHOCK_SHOUT } from './shock-shout.attack'
export { ATTACK_PAINT_SPLASH } from './paint-splash.attack'
export { ATTACK_ROLLING_BLACK } from './rolling-black.attack'
export { ATTACK_TUMMO } from './tummo.attack'
export { ATTACK_NAIL_SCRATCH } from './nail-scratch.attack'
export { ATTACK_CHISANA_KAENDAN } from './chisana-kaendan.attack'
export { ATTACK_DOKU_NO_AWA } from './doku-no-awa.attack'
export { ATTACK_MOONLIGHT_BUBBLE } from './moonlight-bubble.attack'
export { ATTACK_METAL_STRAW } from './metal-straw.attack'
export { ATTACK_SHIPPO_BINTA } from './shippo-binta.attack'
export { ATTACK_BIRDY_HEAD } from './birdy-head.attack'
export { ATTACK_PETIT_HOLY_FLARE } from './petit-holy-flare.attack'
export { ATTACK_FOAM_SHOWER } from './foam-shower.attack'
export { ATTACK_HOWLING_HERTZ } from './howling-hertz.attack'
export { ATTACK_PUPPY_SPARK } from './puppy-spark.attack'
export { ATTACK_MIKKOMI } from './mikkomi.attack'
export { ATTACK_MINIMAL_FLASH } from './minimal-flash.attack'
export { ATTACK_CHIKUCHIKU_ROLLING } from './chikuchiku-rolling.attack'
export { ATTACK_ZONE_PACHIPACHI } from './zone-pachipachi.attack'
export { ATTACK_SAKUSAKU } from './sakusaku.attack'
export { ATTACK_SHARP_CLAWS } from './sharp-claws.attack'
export { ATTACK_BABY_FLAME } from './baby-flame.attack'
export { ATTACK_DASH_METAL } from './dash-metal.attack'
export { ATTACK_METAL_CANNON } from './metal-cannon.attack'
export { ATTACK_WILD_SCRATCH } from './wild-scratch.attack'
export { ATTACK_FIREBALL } from './fireball.attack'
export { ATTACK_BUNBUN_PUNCH } from './bunbun-punch.attack'
export { ATTACK_V_MON_HEAD } from './v-mon-head.attack'
export { ATTACK_PETIT_TWISTER } from './petit-twister.attack'
export { ATTACK_BLAZING_ICE } from './blazing-ice.attack'
export { ATTACK_BLAZING_FIRE } from './blazing-fire.attack'
export { ATTACK_BEAK_PECKER } from './beak-pecker.attack'
export { ATTACK_FEATHER_SLASH } from './feather-slash.attack'
export { ATTACK_SCRATCH_BEAT } from './scratch-beat.attack'
export { ATTACK_ROLLING_STONE } from './rolling-stone.attack'
export { ATTACK_AIR_SHOT } from './air-shot.attack'
export { ATTACK_HANE_BINTA } from './hane-binta.attack'
export { ATTACK_PUPPY_HOWLING } from './puppy-howling.attack'
export { ATTACK_PETIT_PUNCH } from './petit-punch.attack'
export { ATTACK_SILK_THREAD } from './silk-thread.attack'
export { ATTACK_NEBANEBA_NET } from './nebaneba-net.attack'
export { ATTACK_KOHENKYO } from './kohenkyo.attack'
export { ATTACK_KOYOSETSU } from './koyosetsu.attack'
export { ATTACK_CRACK_BITE } from './crack-bite.attack'
export { ATTACK_BEAT_KNUCKLE } from './beat-knuckle.attack'
export { ATTACK_ROLLING_UPPER } from './rolling-upper.attack'
export { ATTACK_DOUBLE_BACKHAND } from './double-backhand.attack'
export { ATTACK_GAO_RUSH } from './gao-rush.attack'
export { ATTACK_NUTS_SHOOT } from './nuts-shoot.attack'
export { ATTACK_LALA_SCREW } from './lala-screw.attack'
export { ATTACK_PETIT_FIRE } from './petit-fire.attack'
export { ATTACK_LITTLE_HORN } from './little-horn.attack'
export { ATTACK_ROOT_STRETCH } from './root-stretch.attack'
export { ATTACK_POISON_IVY } from './poison-ivy.attack'
export { ATTACK_SURUDOI_TSUME } from './surudoi-tsume.attack'
export { ATTACK_MARCHING_FISHES } from './marching-fishes.attack'
export { ATTACK_OSTRI_KICK } from './ostri-kick.attack'
export { ATTACK_MAGICAL_FIRE } from './magical-fire.attack'
export { ATTACK_PETIT_THUNDER } from './petit-thunder.attack'
export { ATTACK_DARK_SCRATCH } from './dark-scratch.attack'
export { ATTACK_CRAZY_GIGGLE } from './crazy-giggle.attack'
export { ATTACK_GAZIMON_CLAW } from './gazimon-claw.attack'
export { ATTACK_PARALYZE_BREATH } from './paralyze-breath.attack'
export { ATTACK_MELT_WAX } from './melt-wax.attack'
export { ATTACK_BONFIRE } from './bonfire.attack'
export { ATTACK_LUNA_CLAW } from './luna-claw.attack'
export { ATTACK_TEAR_SHOOT } from './tear-shoot.attack'
export { ATTACK_KABUTOGAESHI } from './kabutogaeshi.attack'
export { ATTACK_IAIJIN } from './iaijin.attack'
export { ATTACK_WIND_SLICER } from './wind-slicer.attack'
export { ATTACK_RUMBLE_CLAW } from './rumble-claw.attack'
export { ATTACK_SCRATCH_SMASH } from './scratch-smash.attack'
export { ATTACK_SHURIRINKEN } from './shuririnken.attack'
export { ATTACK_LIO_CLAW } from './lio-claw.attack'
export { ATTACK_CRITICAL_BITE } from './critical-bite.attack'
export { ATTACK_COMMAND_INPUT } from './command-input.attack'
export { ATTACK_DARKNESS_GEAR } from './darkness-gear.attack'
export { ATTACK_DOUBLE_LARIAT } from './double-lariat.attack'
export { ATTACK_PETIT_TORNADO } from './petit-tornado.attack'
export { ATTACK_ELEC_RUSH } from './elec-rush.attack'
export { ATTACK_PETIT_IMPULSE } from './petit-impulse.attack'
export { ATTACK_MET_TACKLE } from './met-tackle.attack'
export { ATTACK_POINTER_ARROW } from './pointer-arrow.attack'
export { ATTACK_LIGHTNING_FUR } from './lightning-fur.attack'
export { ATTACK_KENZAN_DIVE } from './kenzan-dive.attack'
export { ATTACK_BIBI_THUNDER } from './bibi-thunder.attack'
export { ATTACK_VOLT_KNUCKLE } from './volt-knuckle.attack'
export { ATTACK_WALL_RAKE } from './wall-rake.attack'
export { ATTACK_CURE_LIQUEUR } from './cure-liqueur.attack'
export { ATTACK_RETRIEVER_BARK } from './retriever-bark.attack'
export { ATTACK_SUMMON } from './summon.attack'
export { ATTACK_NIGHT_OF_FIRE } from './night-of-fire.attack'
export { ATTACK_HOWLING_FIRE } from './howling-fire.attack'
export { ATTACK_SPIRAL_BITE } from './spiral-bite.attack'

export const DIGIMON_ATTACKS: Record<DigimonAttackId, DigimonAttack> = {
  'charge': ATTACK_CHARGE,
  'san-no-awa-fast': ATTACK_SAN_NO_AWA_FAST,
  'san-no-awa-charged': ATTACK_SAN_NO_AWA_CHARGED,
  'metal-drop': ATTACK_METAL_DROP,
  'dokutogetoge': ATTACK_DOKUTOGETOGE,
  'tackle-fast': ATTACK_TACKLE_FAST,
  'tackle-charged': ATTACK_TACKLE_CHARGED,
  'hop-attack': ATTACK_HOP_ATTACK,
  'double-bobble': ATTACK_DOUBLE_BOBBLE,
  'hot-bite': ATTACK_HOT_BITE,
  'hop-hip': ATTACK_HOP_HIP,
  'awa': ATTACK_AWA,
  'poyoyon-tackle': ATTACK_POYOYON_TACKLE,
  'pinecone': ATTACK_PINECONE,
  'shinshukusei-no-aru-awa': ATTACK_SHINSHUKUSEI_NO_ARU_AWA,
  'fox-tail': ATTACK_FOX_TAIL,
  'sesshouseki': ATTACK_SESSHOUSEKI,
  'pororo-breeze': ATTACK_PORORO_BREEZE,
  'kuuki-no-awa': ATTACK_KUUKI_NO_AWA,
  'shabon-no-awa': ATTACK_SHABON_NO_AWA,
  'shabon-flower': ATTACK_SHABON_FLOWER,
  'nenchakusei-no-awa': ATTACK_NENCHAKUSEI_NO_AWA,
  'kamitsuki': ATTACK_KAMITSUKI,
  'smile-fang': ATTACK_SMILE_FANG,
  'shock-shout': ATTACK_SHOCK_SHOUT,
  'paint-splash': ATTACK_PAINT_SPLASH,
  'rolling-black': ATTACK_ROLLING_BLACK,
  'tummo': ATTACK_TUMMO,
  'nail-scratch': ATTACK_NAIL_SCRATCH,
  'chisana-kaendan': ATTACK_CHISANA_KAENDAN,
  'doku-no-awa': ATTACK_DOKU_NO_AWA,
  'moonlight-bubble': ATTACK_MOONLIGHT_BUBBLE,
  'metal-straw': ATTACK_METAL_STRAW,
  'shippo-binta': ATTACK_SHIPPO_BINTA,
  'birdy-head': ATTACK_BIRDY_HEAD,
  'petit-holy-flare': ATTACK_PETIT_HOLY_FLARE,
  'foam-shower': ATTACK_FOAM_SHOWER,
  'howling-hertz': ATTACK_HOWLING_HERTZ,
  'puppy-spark': ATTACK_PUPPY_SPARK,
  'mikkomi': ATTACK_MIKKOMI,
  'minimal-flash': ATTACK_MINIMAL_FLASH,
  'chikuchiku-rolling': ATTACK_CHIKUCHIKU_ROLLING,
  'zone-pachipachi': ATTACK_ZONE_PACHIPACHI,
  'sakusaku': ATTACK_SAKUSAKU,
  'sharp-claws': ATTACK_SHARP_CLAWS,
  'baby-flame': ATTACK_BABY_FLAME,
  'dash-metal': ATTACK_DASH_METAL,
  'metal-cannon': ATTACK_METAL_CANNON,
  'wild-scratch': ATTACK_WILD_SCRATCH,
  'fireball': ATTACK_FIREBALL,
  'bunbun-punch': ATTACK_BUNBUN_PUNCH,
  'v-mon-head': ATTACK_V_MON_HEAD,
  'petit-twister': ATTACK_PETIT_TWISTER,
  'blazing-ice': ATTACK_BLAZING_ICE,
  'blazing-fire': ATTACK_BLAZING_FIRE,
  'beak-pecker': ATTACK_BEAK_PECKER,
  'feather-slash': ATTACK_FEATHER_SLASH,
  'scratch-beat': ATTACK_SCRATCH_BEAT,
  'rolling-stone': ATTACK_ROLLING_STONE,
  'air-shot': ATTACK_AIR_SHOT,
  'hane-binta': ATTACK_HANE_BINTA,
  'puppy-howling': ATTACK_PUPPY_HOWLING,
  'petit-punch': ATTACK_PETIT_PUNCH,
  'silk-thread': ATTACK_SILK_THREAD,
  'nebaneba-net': ATTACK_NEBANEBA_NET,
  'kohenkyo': ATTACK_KOHENKYO,
  'koyosetsu': ATTACK_KOYOSETSU,
  'crack-bite': ATTACK_CRACK_BITE,
  'beat-knuckle': ATTACK_BEAT_KNUCKLE,
  'rolling-upper': ATTACK_ROLLING_UPPER,
  'double-backhand': ATTACK_DOUBLE_BACKHAND,
  'gao-rush': ATTACK_GAO_RUSH,
  'nuts-shoot': ATTACK_NUTS_SHOOT,
  'lala-screw': ATTACK_LALA_SCREW,
  'petit-fire': ATTACK_PETIT_FIRE,
  'little-horn': ATTACK_LITTLE_HORN,
  'root-stretch': ATTACK_ROOT_STRETCH,
  'poison-ivy': ATTACK_POISON_IVY,
  'surudoi-tsume': ATTACK_SURUDOI_TSUME,
  'marching-fishes': ATTACK_MARCHING_FISHES,
  'ostri-kick': ATTACK_OSTRI_KICK,
  'magical-fire': ATTACK_MAGICAL_FIRE,
  'petit-thunder': ATTACK_PETIT_THUNDER,
  'dark-scratch': ATTACK_DARK_SCRATCH,
  'crazy-giggle': ATTACK_CRAZY_GIGGLE,
  'gazimon-claw': ATTACK_GAZIMON_CLAW,
  'paralyze-breath': ATTACK_PARALYZE_BREATH,
  'melt-wax': ATTACK_MELT_WAX,
  'bonfire': ATTACK_BONFIRE,
  'luna-claw': ATTACK_LUNA_CLAW,
  'tear-shoot': ATTACK_TEAR_SHOOT,
  'kabutogaeshi': ATTACK_KABUTOGAESHI,
  'iaijin': ATTACK_IAIJIN,
  'wind-slicer': ATTACK_WIND_SLICER,
  'rumble-claw': ATTACK_RUMBLE_CLAW,
  'scratch-smash': ATTACK_SCRATCH_SMASH,
  'shuririnken': ATTACK_SHURIRINKEN,
  'lio-claw': ATTACK_LIO_CLAW,
  'critical-bite': ATTACK_CRITICAL_BITE,
  'command-input': ATTACK_COMMAND_INPUT,
  'darkness-gear': ATTACK_DARKNESS_GEAR,
  'double-lariat': ATTACK_DOUBLE_LARIAT,
  'petit-tornado': ATTACK_PETIT_TORNADO,
  'elec-rush': ATTACK_ELEC_RUSH,
  'petit-impulse': ATTACK_PETIT_IMPULSE,
  'met-tackle': ATTACK_MET_TACKLE,
  'pointer-arrow': ATTACK_POINTER_ARROW,
  'lightning-fur': ATTACK_LIGHTNING_FUR,
  'kenzan-dive': ATTACK_KENZAN_DIVE,
  'bibi-thunder': ATTACK_BIBI_THUNDER,
  'volt-knuckle': ATTACK_VOLT_KNUCKLE,
  'wall-rake': ATTACK_WALL_RAKE,
  'cure-liqueur': ATTACK_CURE_LIQUEUR,
  'retriever-bark': ATTACK_RETRIEVER_BARK,
  'summon': ATTACK_SUMMON,
  'night-of-fire': ATTACK_NIGHT_OF_FIRE,
  'howling-fire': ATTACK_HOWLING_FIRE,
  'spiral-bite': ATTACK_SPIRAL_BITE
}
