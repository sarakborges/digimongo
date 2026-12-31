import type { DigimonReferenceAttack } from '@/Types'

import { REFERENCE_ATTACK_SPITFIRE } from './spitfire.reference-attack'
import { REFERENCE_ATTACK_CROSSFIGHT } from './Crossfight.ReferenceAttack'
import { REFERENCE_ATTACK_SHARPNAIL } from './sharpnail.reference-attack'
import { REFERENCE_ATTACK_BABYBURNER } from './Babyburner.ReferenceAttack'
import { REFERENCE_ATTACK_TRIPLEBABYFLAME } from './triplebabyflame.reference-attack'
import { REFERENCE_ATTACK_BATTLEHAWK } from './Battlehawk.ReferenceAttack'
import { REFERENCE_ATTACK_KUCHUBABYFLAME } from './Kuchubabyflame.ReferenceAttack'
import { REFERENCE_ATTACK_MACHJAB } from './machjab.reference-attack'
import { REFERENCE_ATTACK_MACHJABCOMBO } from './machjabcombo.reference-attack'
import { REFERENCE_ATTACK_DYNAMITEKICK } from './Dynamitekick.ReferenceAttack'
import { REFERENCE_ATTACK_UPPERCUT } from './uppercut.reference-attack'
import { REFERENCE_ATTACK_AGUMONDIVE } from './Agumondive.ReferenceAttack'
import { REFERENCE_ATTACK_WILDWHIP } from './wildwhip.reference-attack'
import { REFERENCE_ATTACK_FINALCLAW } from './Finalclaw.ReferenceAttack'
import { REFERENCE_ATTACK_SPLASHKICK } from './splashkick.reference-attack'
import { REFERENCE_ATTACK_PYONDUMP } from './pyondump.reference-attack'
import { REFERENCE_ATTACK_RIGIDBLOCK } from './rigidblock.reference-attack'
import { REFERENCE_ATTACK_HYPERDASHMETAL } from './Hyperdashmetal.ReferenceAttack'
import { REFERENCE_ATTACK_METALSHOOT } from './metalshoot.reference-attack'
import { REFERENCE_ATTACK_DINOTOOTH } from './Dinotooth.ReferenceAttack'
import { REFERENCE_ATTACK_UCHITAKEOTOSHI } from './uchitakeotoshi.reference-attack'
import { REFERENCE_ATTACK_FUUJINNOJUTSU } from './Fuujinnojutsu.ReferenceAttack'
import { REFERENCE_ATTACK_FALCORUSH } from './Falcorush.ReferenceAttack'
import { REFERENCE_ATTACK_GENWAKUNOJUTSU } from './Genwakunojutsu.ReferenceAttack'
import { REFERENCE_ATTACK_HIDDENKNOCK } from './Hiddenknock.ReferenceAttack'
import { REFERENCE_ATTACK_TSUNOKOUGEKI } from './tsunokougeki.reference-attack'
import { REFERENCE_ATTACK_MACHINEGUNJAB } from './Machinegunjab.ReferenceAttack'
import { REFERENCE_ATTACK_DRILLHORN } from './Drillhorn.ReferenceAttack'
import { REFERENCE_ATTACK_DRILLHORNSPECIAL } from './Drillhornspecial.ReferenceAttack'
import { REFERENCE_ATTACK_CRUSHNAIL } from './Crushnail.ReferenceAttack'
import { REFERENCE_ATTACK_FIREENBUKEN } from './Fireenbuken.ReferenceAttack'
import { REFERENCE_ATTACK_HORNATTACK } from './Hornattack.ReferenceAttack'
import { REFERENCE_ATTACK_GABUMONSHOT } from './Gabumonshot.ReferenceAttack'
import { REFERENCE_ATTACK_BEASTATTACK } from './Beastattack.ReferenceAttack'
import { REFERENCE_ATTACK_PETITFIREHOOK } from './petitfirehook.reference-attack'
import { REFERENCE_ATTACK_SKULLCRACKER } from './skullcracker.reference-attack'
import { REFERENCE_ATTACK_BLUECYCLONE } from './Bluecyclone.ReferenceAttack'
import { REFERENCE_ATTACK_CLAWATTACK } from './Clawattack.ReferenceAttack'
import { REFERENCE_ATTACK_UPPERCLAW } from './upperclaw.reference-attack'
import { REFERENCE_ATTACK_WILDECHO } from './wildecho.reference-attack'
import { REFERENCE_ATTACK_WILDBARK } from './wildbark.reference-attack'
import { REFERENCE_ATTACK_WILDHOWLING } from './wildhowling.reference-attack'
import { REFERENCE_ATTACK_PITFALL } from './pitfall.reference-attack'
import { REFERENCE_ATTACK_BOOBYPIT } from './Boobypit.ReferenceAttack'
import { REFERENCE_ATTACK_SHARPEDGE } from './sharpedge.reference-attack'
import { REFERENCE_ATTACK_SURFERDIVE } from './surferdive.reference-attack'
import { REFERENCE_ATTACK_TAILSLAP } from './tailslap.reference-attack'
import { REFERENCE_ATTACK_BUBBLEBARRIER } from './Bubblebarrier.ReferenceAttack'
import { REFERENCE_ATTACK_SLIDINGSEAL } from './slidingseal.reference-attack'
import { REFERENCE_ATTACK_WATERSHOT } from './watershot.reference-attack'
import { REFERENCE_ATTACK_WATERCURRENTBALL } from './watercurrentball.reference-attack'
import { REFERENCE_ATTACK_WATERCURRENTTHROW } from './watercurrentthrow.reference-attack'
import { REFERENCE_ATTACK_GIANTWATERCURRENT } from './Giantwatercurrent.ReferenceAttack'
import { REFERENCE_ATTACK_GIANTWATERCURRENTSTRIKE } from './Giantwatercurrentstrike.ReferenceAttack'
import { REFERENCE_ATTACK_ROCKBREAKER } from './rockbreaker.reference-attack'
import { REFERENCE_ATTACK_KUCHUFIREBALL } from './Kuchufireball.ReferenceAttack'
import { REFERENCE_ATTACK_FIREROCKBREAKER } from './Firerockbreaker.ReferenceAttack'
import { REFERENCE_ATTACK_KIAITAME } from './Kiaitame.ReferenceAttack'
import { REFERENCE_ATTACK_KURENAIMARU } from './Kurenaimaru.ReferenceAttack'
import { REFERENCE_ATTACK_NECKSTRETCHER } from './neckstretcher.reference-attack'
import { REFERENCE_ATTACK_THRUST } from './thrust.reference-attack'
import { REFERENCE_ATTACK_FIREMITT } from './Firemitt.ReferenceAttack'
import { REFERENCE_ATTACK_GUILSHOT } from './Guilshot.ReferenceAttack'
import { REFERENCE_ATTACK_WHITEWINGS } from './whitewings.reference-attack'
import { REFERENCE_ATTACK_MAKIKOMI } from './makikomi.reference-attack'
import { REFERENCE_ATTACK_HAGURUATTACK } from './Haguruattack.ReferenceAttack'
import { REFERENCE_ATTACK_CRASHDEVICE } from './Crashdevice.ReferenceAttack'
import { REFERENCE_ATTACK_TOBNIGONGGYEOG } from './tobnigonggyeog.reference-attack'
import { REFERENCE_ATTACK_LOOPTHEHAWK } from './Loopthehawk.ReferenceAttack'
import { REFERENCE_ATTACK_DASHNIGHTOFFIRE } from './Dashnightoffire.ReferenceAttack'
import { REFERENCE_ATTACK_SPIRALKICK } from './spiralkick.reference-attack'
import { REFERENCE_ATTACK_KOURAGUARD } from './Kouraguard.ReferenceAttack'
import { REFERENCE_ATTACK_KOURAATTACK } from './Kouraattack.ReferenceAttack'
import { REFERENCE_ATTACK_FOOLOUT } from './Foolout.ReferenceAttack'
import { REFERENCE_ATTACK_SINGASONG } from './singasong.reference-attack'
import { REFERENCE_ATTACK_NUTSGUN } from './nutsgun.reference-attack'
import { REFERENCE_ATTACK_NUTSBAZOOKA } from './nutsbazooka.reference-attack'
import { REFERENCE_ATTACK_NUTSEXPLOSION } from './nutsexplosion.reference-attack'
import { REFERENCE_ATTACK_DOUBLETYPHOON } from './Doubletyphoon.ReferenceAttack'
import { REFERENCE_ATTACK_KUCHUBLAZINGICE } from './Kuchublazingice.ReferenceAttack'
import { REFERENCE_ATTACK_LOPPUNCH } from './Loppunch.ReferenceAttack'
import { REFERENCE_ATTACK_LOPRUSH } from './Loprush.ReferenceAttack'
import { REFERENCE_ATTACK_GURUGURUSLAP } from './Guruguruslap.ReferenceAttack'
import { REFERENCE_ATTACK_LOPBALLOON } from './Lopballoon.ReferenceAttack'
import { REFERENCE_ATTACK_DASHTWISTER } from './Dashtwister.ReferenceAttack'
import { REFERENCE_ATTACK_LOPEARRIPPLE } from './Lopearripple.ReferenceAttack'
import { REFERENCE_ATTACK_PLANTSHOCK } from './plantshock.reference-attack'
import { REFERENCE_ATTACK_KUSAINIOI } from './Kusainioi.ReferenceAttack'
import { REFERENCE_ATTACK_TOTEMOKUSAINIOI } from './totemokusainioi.reference-attack'
import { REFERENCE_ATTACK_THORNTHROW } from './thornthrow.reference-attack'
import { REFERENCE_ATTACK_SLEEPSPORE } from './sleepspore.reference-attack'
import { REFERENCE_ATTACK_THORNTHRUST } from './thornthrust.reference-attack'
import { REFERENCE_ATTACK_NIOIKOUGEKI } from './nioikougeki.reference-attack'
import { REFERENCE_ATTACK_POISONPOWDER } from './poisonpowder.reference-attack'
import { REFERENCE_ATTACK_KUCHUAIRSHOT } from './Kuchuairshot.ReferenceAttack'
import { REFERENCE_ATTACK_TAIATARI } from './taiatari.reference-attack'
import { REFERENCE_ATTACK_PATAPATAHOVER } from './patapatahover.reference-attack'
import { REFERENCE_ATTACK_AIRSLAM } from './Airslam.ReferenceAttack'
import { REFERENCE_ATTACK_THOUSANDWING } from './thousandwing.reference-attack'
import { REFERENCE_ATTACK_SPARKINGAIRSHOT } from './sparkingairshot.reference-attack'
import { REFERENCE_ATTACK_AIRGUST } from './Airgust.ReferenceAttack'
import { REFERENCE_ATTACK_AEROSLASH } from './Aeroslash.ReferenceAttack'
import { REFERENCE_ATTACK_SPINKICK } from './spinkick.reference-attack'
import { REFERENCE_ATTACK_GLIDE } from './Glide.ReferenceAttack'
import { REFERENCE_ATTACK_PETITTACKLE } from './petittackle.reference-attack'
import { REFERENCE_ATTACK_TAIATARIBOMB } from './taiataribomb.reference-attack'
import { REFERENCE_ATTACK_KUCHUTAIATARIBOMB } from './Kuchutaiataribomb.ReferenceAttack'
import { REFERENCE_ATTACK_GEIGEKIAIRSHOT } from './Geigekiairshot.ReferenceAttack'
import { REFERENCE_ATTACK_PIYORINATTACK } from './piyorinattack.reference-attack'
import { REFERENCE_ATTACK_DASHTSUIBAMI } from './Dashtsuibami.ReferenceAttack'
import { REFERENCE_ATTACK_KATAIKUCHIBASHI } from './Kataikuchibashi.ReferenceAttack'
import { REFERENCE_ATTACK_TSUIBAMIATTACK } from './tsuibamiattack.reference-attack'
import { REFERENCE_ATTACK_PIYOCCHOBALL } from './piyocchoball.reference-attack'
import { REFERENCE_ATTACK_CHARMINGTWEETY } from './Charmingtweety.ReferenceAttack'
import { REFERENCE_ATTACK_PIYOCCHOHURRICANE } from './piyocchohurricane.reference-attack'
import { REFERENCE_ATTACK_SPIRALWING } from './spiralwing.reference-attack'
import { REFERENCE_ATTACK_KUCHIBASHIATTACK } from './Kuchibashiattack.ReferenceAttack'
import { REFERENCE_ATTACK_DOUBLEFIRE } from './Doublefire.ReferenceAttack'
import { REFERENCE_ATTACK_HAPPYPAW } from './Happypaw.ReferenceAttack'
import { REFERENCE_ATTACK_SLEDGEDASH } from './sledgedash.reference-attack'
import { REFERENCE_ATTACK_TOHAKKEN } from './tohakken.reference-attack'
import { REFERENCE_ATTACK_SHODA } from './shoda.reference-attack'
import { REFERENCE_ATTACK_SOZAN } from './sozan.reference-attack'
import { REFERENCE_ATTACK_KOKAISHU } from './Kokaishu.ReferenceAttack'
import { REFERENCE_ATTACK_KUCHUKOYOSETSU } from './Kuchukoyosetsu.ReferenceAttack'
import { REFERENCE_ATTACK_KORENKYAKU } from './Korenkyaku.ReferenceAttack'
import { REFERENCE_ATTACK_TERABURST } from './teraburst.reference-attack'
import { REFERENCE_ATTACK_TWICEARM } from './twicearm.reference-attack'
import { REFERENCE_ATTACK_ROLLINGGUARD } from './rollingguard.reference-attack'
import { REFERENCE_ATTACK_KATAITSUME } from './Kataitsume.ReferenceAttack'
import { REFERENCE_ATTACK_RHINOSPIN } from './rhinospin.reference-attack'
import { REFERENCE_ATTACK_DYNAMOSPIN } from './Dynamospin.ReferenceAttack'
import { REFERENCE_ATTACK_SHOCKJAW } from './shockjaw.reference-attack'
import { REFERENCE_ATTACK_ROLLINGWHIP } from './rollingwhip.reference-attack'
import { REFERENCE_ATTACK_STUMBLINGATTACK } from './stumblingattack.reference-attack'
import { REFERENCE_ATTACK_ELECTRICALDISCHARGE } from './Electricaldischarge.ReferenceAttack'
import { REFERENCE_ATTACK_CLAWRUSH } from './Clawrush.ReferenceAttack'
import { REFERENCE_ATTACK_AERIALCLAWRUSH } from './Aerialclawrush.ReferenceAttack'
import { REFERENCE_ATTACK_NANOMACHINEBREAK } from './nanomachinebreak.reference-attack'
import { REFERENCE_ATTACK_KUCHUPETITTWISTERSHOT } from './Kuchupetittwistershot.ReferenceAttack'
import { REFERENCE_ATTACK_KUCHUPETITTWISTER } from './Kuchupetittwister.ReferenceAttack'
import { REFERENCE_ATTACK_TERRIERPUNCH } from './terrierpunch.reference-attack'
import { REFERENCE_ATTACK_HOPPINGKICK } from './Hoppingkick.ReferenceAttack'
import { REFERENCE_ATTACK_ZUTSUKIKOUGEKI } from './zutsukikougeki.reference-attack'
import { REFERENCE_ATTACK_KUCHUVMONHEAD } from './Kuchuvmonhead.ReferenceAttack'
import { REFERENCE_ATTACK_VOLLEYKICK } from './volleykick.reference-attack'
import { REFERENCE_ATTACK_VMONPUNCH } from './vmonpunch.reference-attack'
import { REFERENCE_ATTACK_VICTORYRUSH } from './victoryrush.reference-attack'
import { REFERENCE_ATTACK_VMONHEADDROP } from './vmonheaddrop.reference-attack'
import { REFERENCE_ATTACK_VMONKNOCKOUT } from './vmonknockout.reference-attack'
import { REFERENCE_ATTACK_VSHOT } from './vshot.reference-attack'
import { REFERENCE_ATTACK_VMONCLUSTERHEAD } from './vmonclusterhead.reference-attack'
import { REFERENCE_ATTACK_JAB } from './Jab.ReferenceAttack'
import { REFERENCE_ATTACK_HANDSTANDKICK } from './Handstandkick.ReferenceAttack'
import { REFERENCE_ATTACK_ROUNDHOUSEKICK } from './roundhousekick.reference-attack'
import { REFERENCE_ATTACK_REPEATEDSTOMPINGATTACK } from './repeatedstompingattack.reference-attack'
import { REFERENCE_ATTACK_REPEATEDKICK } from './repeatedkick.reference-attack'
import { REFERENCE_ATTACK_FULLPOWERKICK } from './Fullpowerkick.ReferenceAttack'
import { REFERENCE_ATTACK_HEELKICK } from './Heelkick.ReferenceAttack'
import { REFERENCE_ATTACK_KYOKUBUNBUNPUNCH } from './Kyokubunbunpunch.ReferenceAttack'
import { REFERENCE_ATTACK_RANDOMROLL } from './randomroll.reference-attack'
import { REFERENCE_ATTACK_SILKTHREADATTACK } from './silkthreadattack.reference-attack'
import { REFERENCE_ATTACK_SILKTHREADGATHER } from './silkthreadgather.reference-attack'
import { REFERENCE_ATTACK_WORMTAIL } from './wormtail.reference-attack'
import { REFERENCE_ATTACK_WORMWHEEL } from './wormwheel.reference-attack'
import { REFERENCE_ATTACK_WORMSCRATCH } from './wormscratch.reference-attack'
import { REFERENCE_ATTACK_WORMHANG } from './wormhang.reference-attack'
import { REFERENCE_ATTACK_THREADPUNCH } from './threadpunch.reference-attack'
import { REFERENCE_ATTACK_SPINSTING } from './spinsting.reference-attack'
import { REFERENCE_ATTACK_THREADCLUMPDROP } from './threadclumpdrop.reference-attack'
import { REFERENCE_ATTACK_SPIKEDSMASH } from './spikedsmash.reference-attack'
import { REFERENCE_ATTACK_WORMDRILLCRASH } from './wormdrillcrash.reference-attack'
import { REFERENCE_ATTACK_DYNAMICTHREADUPPERCUT } from './Dynamicthreaduppercut.ReferenceAttack'
import { REFERENCE_ATTACK_NEBANEBANETKAI } from './nebanebanetkai.reference-attack'

export { REFERENCE_ATTACK_SPITFIRE } from './spitfire.reference-attack'
export { REFERENCE_ATTACK_CROSSFIGHT } from './Crossfight.ReferenceAttack'
export { REFERENCE_ATTACK_SHARPNAIL } from './sharpnail.reference-attack'
export { REFERENCE_ATTACK_BABYBURNER } from './Babyburner.ReferenceAttack'
export { REFERENCE_ATTACK_TRIPLEBABYFLAME } from './triplebabyflame.reference-attack'
export { REFERENCE_ATTACK_BATTLEHAWK } from './Battlehawk.ReferenceAttack'
export { REFERENCE_ATTACK_KUCHUBABYFLAME } from './Kuchubabyflame.ReferenceAttack'
export { REFERENCE_ATTACK_MACHJAB } from './machjab.reference-attack'
export { REFERENCE_ATTACK_MACHJABCOMBO } from './machjabcombo.reference-attack'
export { REFERENCE_ATTACK_DYNAMITEKICK } from './Dynamitekick.ReferenceAttack'
export { REFERENCE_ATTACK_UPPERCUT } from './uppercut.reference-attack'
export { REFERENCE_ATTACK_AGUMONDIVE } from './Agumondive.ReferenceAttack'
export { REFERENCE_ATTACK_WILDWHIP } from './wildwhip.reference-attack'
export { REFERENCE_ATTACK_FINALCLAW } from './Finalclaw.ReferenceAttack'
export { REFERENCE_ATTACK_SPLASHKICK } from './splashkick.reference-attack'
export { REFERENCE_ATTACK_PYONDUMP } from './pyondump.reference-attack'
export { REFERENCE_ATTACK_RIGIDBLOCK } from './rigidblock.reference-attack'
export { REFERENCE_ATTACK_HYPERDASHMETAL } from './Hyperdashmetal.ReferenceAttack'
export { REFERENCE_ATTACK_METALSHOOT } from './metalshoot.reference-attack'
export { REFERENCE_ATTACK_DINOTOOTH } from './Dinotooth.ReferenceAttack'
export { REFERENCE_ATTACK_UCHITAKEOTOSHI } from './uchitakeotoshi.reference-attack'
export { REFERENCE_ATTACK_FUUJINNOJUTSU } from './Fuujinnojutsu.ReferenceAttack'
export { REFERENCE_ATTACK_FALCORUSH } from './Falcorush.ReferenceAttack'
export { REFERENCE_ATTACK_GENWAKUNOJUTSU } from './Genwakunojutsu.ReferenceAttack'
export { REFERENCE_ATTACK_HIDDENKNOCK } from './Hiddenknock.ReferenceAttack'
export { REFERENCE_ATTACK_TSUNOKOUGEKI } from './tsunokougeki.reference-attack'
export { REFERENCE_ATTACK_MACHINEGUNJAB } from './Machinegunjab.ReferenceAttack'
export { REFERENCE_ATTACK_DRILLHORN } from './Drillhorn.ReferenceAttack'
export { REFERENCE_ATTACK_DRILLHORNSPECIAL } from './Drillhornspecial.ReferenceAttack'
export { REFERENCE_ATTACK_CRUSHNAIL } from './Crushnail.ReferenceAttack'
export { REFERENCE_ATTACK_FIREENBUKEN } from './Fireenbuken.ReferenceAttack'
export { REFERENCE_ATTACK_HORNATTACK } from './Hornattack.ReferenceAttack'
export { REFERENCE_ATTACK_GABUMONSHOT } from './Gabumonshot.ReferenceAttack'
export { REFERENCE_ATTACK_BEASTATTACK } from './Beastattack.ReferenceAttack'
export { REFERENCE_ATTACK_PETITFIREHOOK } from './petitfirehook.reference-attack'
export { REFERENCE_ATTACK_SKULLCRACKER } from './skullcracker.reference-attack'
export { REFERENCE_ATTACK_BLUECYCLONE } from './Bluecyclone.ReferenceAttack'
export { REFERENCE_ATTACK_CLAWATTACK } from './Clawattack.ReferenceAttack'
export { REFERENCE_ATTACK_UPPERCLAW } from './upperclaw.reference-attack'
export { REFERENCE_ATTACK_WILDECHO } from './wildecho.reference-attack'
export { REFERENCE_ATTACK_WILDBARK } from './wildbark.reference-attack'
export { REFERENCE_ATTACK_WILDHOWLING } from './wildhowling.reference-attack'
export { REFERENCE_ATTACK_PITFALL } from './pitfall.reference-attack'
export { REFERENCE_ATTACK_BOOBYPIT } from './Boobypit.ReferenceAttack'
export { REFERENCE_ATTACK_SHARPEDGE } from './sharpedge.reference-attack'
export { REFERENCE_ATTACK_SURFERDIVE } from './surferdive.reference-attack'
export { REFERENCE_ATTACK_TAILSLAP } from './tailslap.reference-attack'
export { REFERENCE_ATTACK_BUBBLEBARRIER } from './Bubblebarrier.ReferenceAttack'
export { REFERENCE_ATTACK_SLIDINGSEAL } from './slidingseal.reference-attack'
export { REFERENCE_ATTACK_WATERSHOT } from './watershot.reference-attack'
export { REFERENCE_ATTACK_WATERCURRENTBALL } from './watercurrentball.reference-attack'
export { REFERENCE_ATTACK_WATERCURRENTTHROW } from './watercurrentthrow.reference-attack'
export { REFERENCE_ATTACK_GIANTWATERCURRENT } from './Giantwatercurrent.ReferenceAttack'
export { REFERENCE_ATTACK_GIANTWATERCURRENTSTRIKE } from './Giantwatercurrentstrike.ReferenceAttack'
export { REFERENCE_ATTACK_ROCKBREAKER } from './rockbreaker.reference-attack'
export { REFERENCE_ATTACK_KUCHUFIREBALL } from './Kuchufireball.ReferenceAttack'
export { REFERENCE_ATTACK_FIREROCKBREAKER } from './Firerockbreaker.ReferenceAttack'
export { REFERENCE_ATTACK_KIAITAME } from './Kiaitame.ReferenceAttack'
export { REFERENCE_ATTACK_KURENAIMARU } from './Kurenaimaru.ReferenceAttack'
export { REFERENCE_ATTACK_NECKSTRETCHER } from './neckstretcher.reference-attack'
export { REFERENCE_ATTACK_THRUST } from './thrust.reference-attack'
export { REFERENCE_ATTACK_FIREMITT } from './Firemitt.ReferenceAttack'
export { REFERENCE_ATTACK_GUILSHOT } from './Guilshot.ReferenceAttack'
export { REFERENCE_ATTACK_WHITEWINGS } from './whitewings.reference-attack'
export { REFERENCE_ATTACK_MAKIKOMI } from './makikomi.reference-attack'
export { REFERENCE_ATTACK_HAGURUATTACK } from './Haguruattack.ReferenceAttack'
export { REFERENCE_ATTACK_CRASHDEVICE } from './Crashdevice.ReferenceAttack'
export { REFERENCE_ATTACK_TOBNIGONGGYEOG } from './tobnigonggyeog.reference-attack'
export { REFERENCE_ATTACK_LOOPTHEHAWK } from './Loopthehawk.ReferenceAttack'
export { REFERENCE_ATTACK_DASHNIGHTOFFIRE } from './Dashnightoffire.ReferenceAttack'
export { REFERENCE_ATTACK_SPIRALKICK } from './spiralkick.reference-attack'
export { REFERENCE_ATTACK_KOURAGUARD } from './Kouraguard.ReferenceAttack'
export { REFERENCE_ATTACK_KOURAATTACK } from './Kouraattack.ReferenceAttack'
export { REFERENCE_ATTACK_FOOLOUT } from './Foolout.ReferenceAttack'
export { REFERENCE_ATTACK_SINGASONG } from './singasong.reference-attack'
export { REFERENCE_ATTACK_NUTSGUN } from './nutsgun.reference-attack'
export { REFERENCE_ATTACK_NUTSBAZOOKA } from './nutsbazooka.reference-attack'
export { REFERENCE_ATTACK_NUTSEXPLOSION } from './nutsexplosion.reference-attack'
export { REFERENCE_ATTACK_DOUBLETYPHOON } from './Doubletyphoon.ReferenceAttack'
export { REFERENCE_ATTACK_KUCHUBLAZINGICE } from './Kuchublazingice.ReferenceAttack'
export { REFERENCE_ATTACK_LOPPUNCH } from './Loppunch.ReferenceAttack'
export { REFERENCE_ATTACK_LOPRUSH } from './Loprush.ReferenceAttack'
export { REFERENCE_ATTACK_GURUGURUSLAP } from './Guruguruslap.ReferenceAttack'
export { REFERENCE_ATTACK_LOPBALLOON } from './Lopballoon.ReferenceAttack'
export { REFERENCE_ATTACK_DASHTWISTER } from './Dashtwister.ReferenceAttack'
export { REFERENCE_ATTACK_LOPEARRIPPLE } from './Lopearripple.ReferenceAttack'
export { REFERENCE_ATTACK_PLANTSHOCK } from './plantshock.reference-attack'
export { REFERENCE_ATTACK_KUSAINIOI } from './Kusainioi.ReferenceAttack'
export { REFERENCE_ATTACK_TOTEMOKUSAINIOI } from './totemokusainioi.reference-attack'
export { REFERENCE_ATTACK_THORNTHROW } from './thornthrow.reference-attack'
export { REFERENCE_ATTACK_SLEEPSPORE } from './sleepspore.reference-attack'
export { REFERENCE_ATTACK_THORNTHRUST } from './thornthrust.reference-attack'
export { REFERENCE_ATTACK_NIOIKOUGEKI } from './nioikougeki.reference-attack'
export { REFERENCE_ATTACK_POISONPOWDER } from './poisonpowder.reference-attack'
export { REFERENCE_ATTACK_KUCHUAIRSHOT } from './Kuchuairshot.ReferenceAttack'
export { REFERENCE_ATTACK_TAIATARI } from './taiatari.reference-attack'
export { REFERENCE_ATTACK_PATAPATAHOVER } from './patapatahover.reference-attack'
export { REFERENCE_ATTACK_AIRSLAM } from './Airslam.ReferenceAttack'
export { REFERENCE_ATTACK_THOUSANDWING } from './thousandwing.reference-attack'
export { REFERENCE_ATTACK_SPARKINGAIRSHOT } from './sparkingairshot.reference-attack'
export { REFERENCE_ATTACK_AIRGUST } from './Airgust.ReferenceAttack'
export { REFERENCE_ATTACK_AEROSLASH } from './Aeroslash.ReferenceAttack'
export { REFERENCE_ATTACK_SPINKICK } from './spinkick.reference-attack'
export { REFERENCE_ATTACK_GLIDE } from './Glide.ReferenceAttack'
export { REFERENCE_ATTACK_PETITTACKLE } from './petittackle.reference-attack'
export { REFERENCE_ATTACK_TAIATARIBOMB } from './taiataribomb.reference-attack'
export { REFERENCE_ATTACK_KUCHUTAIATARIBOMB } from './Kuchutaiataribomb.ReferenceAttack'
export { REFERENCE_ATTACK_GEIGEKIAIRSHOT } from './Geigekiairshot.ReferenceAttack'
export { REFERENCE_ATTACK_PIYORINATTACK } from './piyorinattack.reference-attack'
export { REFERENCE_ATTACK_DASHTSUIBAMI } from './Dashtsuibami.ReferenceAttack'
export { REFERENCE_ATTACK_KATAIKUCHIBASHI } from './Kataikuchibashi.ReferenceAttack'
export { REFERENCE_ATTACK_TSUIBAMIATTACK } from './tsuibamiattack.reference-attack'
export { REFERENCE_ATTACK_PIYOCCHOBALL } from './piyocchoball.reference-attack'
export { REFERENCE_ATTACK_CHARMINGTWEETY } from './Charmingtweety.ReferenceAttack'
export { REFERENCE_ATTACK_PIYOCCHOHURRICANE } from './piyocchohurricane.reference-attack'
export { REFERENCE_ATTACK_SPIRALWING } from './spiralwing.reference-attack'
export { REFERENCE_ATTACK_KUCHIBASHIATTACK } from './Kuchibashiattack.ReferenceAttack'
export { REFERENCE_ATTACK_DOUBLEFIRE } from './Doublefire.ReferenceAttack'
export { REFERENCE_ATTACK_HAPPYPAW } from './Happypaw.ReferenceAttack'
export { REFERENCE_ATTACK_SLEDGEDASH } from './sledgedash.reference-attack'
export { REFERENCE_ATTACK_TOHAKKEN } from './tohakken.reference-attack'
export { REFERENCE_ATTACK_SHODA } from './shoda.reference-attack'
export { REFERENCE_ATTACK_SOZAN } from './sozan.reference-attack'
export { REFERENCE_ATTACK_KOKAISHU } from './Kokaishu.ReferenceAttack'
export { REFERENCE_ATTACK_KUCHUKOYOSETSU } from './Kuchukoyosetsu.ReferenceAttack'
export { REFERENCE_ATTACK_KORENKYAKU } from './Korenkyaku.ReferenceAttack'
export { REFERENCE_ATTACK_TERABURST } from './teraburst.reference-attack'
export { REFERENCE_ATTACK_TWICEARM } from './twicearm.reference-attack'
export { REFERENCE_ATTACK_ROLLINGGUARD } from './rollingguard.reference-attack'
export { REFERENCE_ATTACK_KATAITSUME } from './Kataitsume.ReferenceAttack'
export { REFERENCE_ATTACK_RHINOSPIN } from './rhinospin.reference-attack'
export { REFERENCE_ATTACK_DYNAMOSPIN } from './Dynamospin.ReferenceAttack'
export { REFERENCE_ATTACK_SHOCKJAW } from './shockjaw.reference-attack'
export { REFERENCE_ATTACK_ROLLINGWHIP } from './rollingwhip.reference-attack'
export { REFERENCE_ATTACK_STUMBLINGATTACK } from './stumblingattack.reference-attack'
export { REFERENCE_ATTACK_ELECTRICALDISCHARGE } from './Electricaldischarge.ReferenceAttack'
export { REFERENCE_ATTACK_CLAWRUSH } from './Clawrush.ReferenceAttack'
export { REFERENCE_ATTACK_AERIALCLAWRUSH } from './Aerialclawrush.ReferenceAttack'
export { REFERENCE_ATTACK_NANOMACHINEBREAK } from './nanomachinebreak.reference-attack'
export { REFERENCE_ATTACK_KUCHUPETITTWISTERSHOT } from './Kuchupetittwistershot.ReferenceAttack'
export { REFERENCE_ATTACK_KUCHUPETITTWISTER } from './Kuchupetittwister.ReferenceAttack'
export { REFERENCE_ATTACK_TERRIERPUNCH } from './terrierpunch.reference-attack'
export { REFERENCE_ATTACK_HOPPINGKICK } from './Hoppingkick.ReferenceAttack'
export { REFERENCE_ATTACK_ZUTSUKIKOUGEKI } from './zutsukikougeki.reference-attack'
export { REFERENCE_ATTACK_KUCHUVMONHEAD } from './Kuchuvmonhead.ReferenceAttack'
export { REFERENCE_ATTACK_VOLLEYKICK } from './volleykick.reference-attack'
export { REFERENCE_ATTACK_VMONPUNCH } from './vmonpunch.reference-attack'
export { REFERENCE_ATTACK_VICTORYRUSH } from './victoryrush.reference-attack'
export { REFERENCE_ATTACK_VMONHEADDROP } from './vmonheaddrop.reference-attack'
export { REFERENCE_ATTACK_VMONKNOCKOUT } from './vmonknockout.reference-attack'
export { REFERENCE_ATTACK_VSHOT } from './vshot.reference-attack'
export { REFERENCE_ATTACK_VMONCLUSTERHEAD } from './vmonclusterhead.reference-attack'
export { REFERENCE_ATTACK_JAB } from './Jab.ReferenceAttack'
export { REFERENCE_ATTACK_HANDSTANDKICK } from './Handstandkick.ReferenceAttack'
export { REFERENCE_ATTACK_ROUNDHOUSEKICK } from './roundhousekick.reference-attack'
export { REFERENCE_ATTACK_REPEATEDSTOMPINGATTACK } from './repeatedstompingattack.reference-attack'
export { REFERENCE_ATTACK_REPEATEDKICK } from './repeatedkick.reference-attack'
export { REFERENCE_ATTACK_FULLPOWERKICK } from './Fullpowerkick.ReferenceAttack'
export { REFERENCE_ATTACK_HEELKICK } from './Heelkick.ReferenceAttack'
export { REFERENCE_ATTACK_KYOKUBUNBUNPUNCH } from './Kyokubunbunpunch.ReferenceAttack'
export { REFERENCE_ATTACK_RANDOMROLL } from './randomroll.reference-attack'
export { REFERENCE_ATTACK_SILKTHREADATTACK } from './silkthreadattack.reference-attack'
export { REFERENCE_ATTACK_SILKTHREADGATHER } from './silkthreadgather.reference-attack'
export { REFERENCE_ATTACK_WORMTAIL } from './wormtail.reference-attack'
export { REFERENCE_ATTACK_WORMWHEEL } from './wormwheel.reference-attack'
export { REFERENCE_ATTACK_WORMSCRATCH } from './wormscratch.reference-attack'
export { REFERENCE_ATTACK_WORMHANG } from './wormhang.reference-attack'
export { REFERENCE_ATTACK_THREADPUNCH } from './threadpunch.reference-attack'
export { REFERENCE_ATTACK_SPINSTING } from './spinsting.reference-attack'
export { REFERENCE_ATTACK_THREADCLUMPDROP } from './threadclumpdrop.reference-attack'
export { REFERENCE_ATTACK_SPIKEDSMASH } from './spikedsmash.reference-attack'
export { REFERENCE_ATTACK_WORMDRILLCRASH } from './wormdrillcrash.reference-attack'
export { REFERENCE_ATTACK_DYNAMICTHREADUPPERCUT } from './Dynamicthreaduppercut.ReferenceAttack'
export { REFERENCE_ATTACK_NEBANEBANETKAI } from './nebanebanetkai.reference-attack'

export const DIGIMON_REFERENCE_ATTACKS: Record<string, DigimonReferenceAttack> = {
  'spitfire': REFERENCE_ATTACK_SPITFIRE,
  'crossfight': REFERENCE_ATTACK_CROSSFIGHT,
  'sharpnail': REFERENCE_ATTACK_SHARPNAIL,
  'babyburner': REFERENCE_ATTACK_BABYBURNER,
  'triplebabyflame': REFERENCE_ATTACK_TRIPLEBABYFLAME,
  'battlehawk': REFERENCE_ATTACK_BATTLEHAWK,
  'kuchubabyflame': REFERENCE_ATTACK_KUCHUBABYFLAME,
  'machjab': REFERENCE_ATTACK_MACHJAB,
  'machjabcombo': REFERENCE_ATTACK_MACHJABCOMBO,
  'dynamitekick': REFERENCE_ATTACK_DYNAMITEKICK,
  'uppercut': REFERENCE_ATTACK_UPPERCUT,
  'agumondive': REFERENCE_ATTACK_AGUMONDIVE,
  'wildwhip': REFERENCE_ATTACK_WILDWHIP,
  'finalclaw': REFERENCE_ATTACK_FINALCLAW,
  'splashkick': REFERENCE_ATTACK_SPLASHKICK,
  'pyondump': REFERENCE_ATTACK_PYONDUMP,
  'rigidblock': REFERENCE_ATTACK_RIGIDBLOCK,
  'hyperdashmetal': REFERENCE_ATTACK_HYPERDASHMETAL,
  'metalshoot': REFERENCE_ATTACK_METALSHOOT,
  'dinotooth': REFERENCE_ATTACK_DINOTOOTH,
  'uchitakeotoshi': REFERENCE_ATTACK_UCHITAKEOTOSHI,
  'fuujinnojutsu': REFERENCE_ATTACK_FUUJINNOJUTSU,
  'falcorush': REFERENCE_ATTACK_FALCORUSH,
  'genwakunojutsu': REFERENCE_ATTACK_GENWAKUNOJUTSU,
  'hiddenknock': REFERENCE_ATTACK_HIDDENKNOCK,
  'tsunokougeki': REFERENCE_ATTACK_TSUNOKOUGEKI,
  'machinegunjab': REFERENCE_ATTACK_MACHINEGUNJAB,
  'drillhorn': REFERENCE_ATTACK_DRILLHORN,
  'drillhornspecial': REFERENCE_ATTACK_DRILLHORNSPECIAL,
  'crushnail': REFERENCE_ATTACK_CRUSHNAIL,
  'fireenbuken': REFERENCE_ATTACK_FIREENBUKEN,
  'hornattack': REFERENCE_ATTACK_HORNATTACK,
  'gabumonshot': REFERENCE_ATTACK_GABUMONSHOT,
  'beastattack': REFERENCE_ATTACK_BEASTATTACK,
  'petitfirehook': REFERENCE_ATTACK_PETITFIREHOOK,
  'skullcracker': REFERENCE_ATTACK_SKULLCRACKER,
  'bluecyclone': REFERENCE_ATTACK_BLUECYCLONE,
  'clawattack': REFERENCE_ATTACK_CLAWATTACK,
  'upperclaw': REFERENCE_ATTACK_UPPERCLAW,
  'wildecho': REFERENCE_ATTACK_WILDECHO,
  'wildbark': REFERENCE_ATTACK_WILDBARK,
  'wildhowling': REFERENCE_ATTACK_WILDHOWLING,
  'pitfall': REFERENCE_ATTACK_PITFALL,
  'boobypit': REFERENCE_ATTACK_BOOBYPIT,
  'sharpedge': REFERENCE_ATTACK_SHARPEDGE,
  'surferdive': REFERENCE_ATTACK_SURFERDIVE,
  'tailslap': REFERENCE_ATTACK_TAILSLAP,
  'bubblebarrier': REFERENCE_ATTACK_BUBBLEBARRIER,
  'slidingseal': REFERENCE_ATTACK_SLIDINGSEAL,
  'watershot': REFERENCE_ATTACK_WATERSHOT,
  'watercurrentball': REFERENCE_ATTACK_WATERCURRENTBALL,
  'watercurrentthrow': REFERENCE_ATTACK_WATERCURRENTTHROW,
  'giantwatercurrent': REFERENCE_ATTACK_GIANTWATERCURRENT,
  'giantwatercurrentstrike': REFERENCE_ATTACK_GIANTWATERCURRENTSTRIKE,
  'rockbreaker': REFERENCE_ATTACK_ROCKBREAKER,
  'kuchufireball': REFERENCE_ATTACK_KUCHUFIREBALL,
  'firerockbreaker': REFERENCE_ATTACK_FIREROCKBREAKER,
  'kiaitame': REFERENCE_ATTACK_KIAITAME,
  'kurenaimaru': REFERENCE_ATTACK_KURENAIMARU,
  'neckstretcher': REFERENCE_ATTACK_NECKSTRETCHER,
  'thrust': REFERENCE_ATTACK_THRUST,
  'firemitt': REFERENCE_ATTACK_FIREMITT,
  'guilshot': REFERENCE_ATTACK_GUILSHOT,
  'whitewings': REFERENCE_ATTACK_WHITEWINGS,
  'makikomi': REFERENCE_ATTACK_MAKIKOMI,
  'haguruattack': REFERENCE_ATTACK_HAGURUATTACK,
  'crashdevice': REFERENCE_ATTACK_CRASHDEVICE,
  'tobnigonggyeog': REFERENCE_ATTACK_TOBNIGONGGYEOG,
  'loopthehawk': REFERENCE_ATTACK_LOOPTHEHAWK,
  'dashnightoffire': REFERENCE_ATTACK_DASHNIGHTOFFIRE,
  'spiralkick': REFERENCE_ATTACK_SPIRALKICK,
  'kouraguard': REFERENCE_ATTACK_KOURAGUARD,
  'kouraattack': REFERENCE_ATTACK_KOURAATTACK,
  'foolout': REFERENCE_ATTACK_FOOLOUT,
  'singasong': REFERENCE_ATTACK_SINGASONG,
  'nutsgun': REFERENCE_ATTACK_NUTSGUN,
  'nutsbazooka': REFERENCE_ATTACK_NUTSBAZOOKA,
  'nutsexplosion': REFERENCE_ATTACK_NUTSEXPLOSION,
  'doubletyphoon': REFERENCE_ATTACK_DOUBLETYPHOON,
  'kuchublazingice': REFERENCE_ATTACK_KUCHUBLAZINGICE,
  'loppunch': REFERENCE_ATTACK_LOPPUNCH,
  'loprush': REFERENCE_ATTACK_LOPRUSH,
  'guruguruslap': REFERENCE_ATTACK_GURUGURUSLAP,
  'lopballoon': REFERENCE_ATTACK_LOPBALLOON,
  'dashtwister': REFERENCE_ATTACK_DASHTWISTER,
  'lopearripple': REFERENCE_ATTACK_LOPEARRIPPLE,
  'plantshock': REFERENCE_ATTACK_PLANTSHOCK,
  'kusainioi': REFERENCE_ATTACK_KUSAINIOI,
  'totemokusainioi': REFERENCE_ATTACK_TOTEMOKUSAINIOI,
  'thornthrow': REFERENCE_ATTACK_THORNTHROW,
  'sleepspore': REFERENCE_ATTACK_SLEEPSPORE,
  'thornthrust': REFERENCE_ATTACK_THORNTHRUST,
  'nioikougeki': REFERENCE_ATTACK_NIOIKOUGEKI,
  'poisonpowder': REFERENCE_ATTACK_POISONPOWDER,
  'kuchuairshot': REFERENCE_ATTACK_KUCHUAIRSHOT,
  'taiatari': REFERENCE_ATTACK_TAIATARI,
  'patapatahover': REFERENCE_ATTACK_PATAPATAHOVER,
  'airslam': REFERENCE_ATTACK_AIRSLAM,
  'thousandwing': REFERENCE_ATTACK_THOUSANDWING,
  'sparkingairshot': REFERENCE_ATTACK_SPARKINGAIRSHOT,
  'airgust': REFERENCE_ATTACK_AIRGUST,
  'aeroslash': REFERENCE_ATTACK_AEROSLASH,
  'spinkick': REFERENCE_ATTACK_SPINKICK,
  'glide': REFERENCE_ATTACK_GLIDE,
  'petittackle': REFERENCE_ATTACK_PETITTACKLE,
  'taiataribomb': REFERENCE_ATTACK_TAIATARIBOMB,
  'kuchutaiataribomb': REFERENCE_ATTACK_KUCHUTAIATARIBOMB,
  'geigekiairshot': REFERENCE_ATTACK_GEIGEKIAIRSHOT,
  'piyorinattack': REFERENCE_ATTACK_PIYORINATTACK,
  'dashtsuibami': REFERENCE_ATTACK_DASHTSUIBAMI,
  'kataikuchibashi': REFERENCE_ATTACK_KATAIKUCHIBASHI,
  'tsuibamiattack': REFERENCE_ATTACK_TSUIBAMIATTACK,
  'piyocchoball': REFERENCE_ATTACK_PIYOCCHOBALL,
  'charmingtweety': REFERENCE_ATTACK_CHARMINGTWEETY,
  'piyocchohurricane': REFERENCE_ATTACK_PIYOCCHOHURRICANE,
  'spiralwing': REFERENCE_ATTACK_SPIRALWING,
  'kuchibashiattack': REFERENCE_ATTACK_KUCHIBASHIATTACK,
  'doublefire': REFERENCE_ATTACK_DOUBLEFIRE,
  'happypaw': REFERENCE_ATTACK_HAPPYPAW,
  'sledgedash': REFERENCE_ATTACK_SLEDGEDASH,
  'tohakken': REFERENCE_ATTACK_TOHAKKEN,
  'shoda': REFERENCE_ATTACK_SHODA,
  'sozan': REFERENCE_ATTACK_SOZAN,
  'kokaishu': REFERENCE_ATTACK_KOKAISHU,
  'kuchukoyosetsu': REFERENCE_ATTACK_KUCHUKOYOSETSU,
  'korenkyaku': REFERENCE_ATTACK_KORENKYAKU,
  'teraburst': REFERENCE_ATTACK_TERABURST,
  'twicearm': REFERENCE_ATTACK_TWICEARM,
  'rollingguard': REFERENCE_ATTACK_ROLLINGGUARD,
  'kataitsume': REFERENCE_ATTACK_KATAITSUME,
  'rhinospin': REFERENCE_ATTACK_RHINOSPIN,
  'dynamospin': REFERENCE_ATTACK_DYNAMOSPIN,
  'shockjaw': REFERENCE_ATTACK_SHOCKJAW,
  'rollingwhip': REFERENCE_ATTACK_ROLLINGWHIP,
  'stumblingattack': REFERENCE_ATTACK_STUMBLINGATTACK,
  'electricaldischarge': REFERENCE_ATTACK_ELECTRICALDISCHARGE,
  'clawrush': REFERENCE_ATTACK_CLAWRUSH,
  'aerialclawrush': REFERENCE_ATTACK_AERIALCLAWRUSH,
  'nanomachinebreak': REFERENCE_ATTACK_NANOMACHINEBREAK,
  'kuchupetittwistershot': REFERENCE_ATTACK_KUCHUPETITTWISTERSHOT,
  'kuchupetittwister': REFERENCE_ATTACK_KUCHUPETITTWISTER,
  'terrierpunch': REFERENCE_ATTACK_TERRIERPUNCH,
  'hoppingkick': REFERENCE_ATTACK_HOPPINGKICK,
  'zutsukikougeki': REFERENCE_ATTACK_ZUTSUKIKOUGEKI,
  'kuchuvmonhead': REFERENCE_ATTACK_KUCHUVMONHEAD,
  'volleykick': REFERENCE_ATTACK_VOLLEYKICK,
  'vmonpunch': REFERENCE_ATTACK_VMONPUNCH,
  'victoryrush': REFERENCE_ATTACK_VICTORYRUSH,
  'vmonheaddrop': REFERENCE_ATTACK_VMONHEADDROP,
  'vmonknockout': REFERENCE_ATTACK_VMONKNOCKOUT,
  'vshot': REFERENCE_ATTACK_VSHOT,
  'vmonclusterhead': REFERENCE_ATTACK_VMONCLUSTERHEAD,
  'jab': REFERENCE_ATTACK_JAB,
  'handstandkick': REFERENCE_ATTACK_HANDSTANDKICK,
  'roundhousekick': REFERENCE_ATTACK_ROUNDHOUSEKICK,
  'repeatedstompingattack': REFERENCE_ATTACK_REPEATEDSTOMPINGATTACK,
  'repeatedkick': REFERENCE_ATTACK_REPEATEDKICK,
  'fullpowerkick': REFERENCE_ATTACK_FULLPOWERKICK,
  'heelkick': REFERENCE_ATTACK_HEELKICK,
  'kyokubunbunpunch': REFERENCE_ATTACK_KYOKUBUNBUNPUNCH,
  'randomroll': REFERENCE_ATTACK_RANDOMROLL,
  'silkthreadattack': REFERENCE_ATTACK_SILKTHREADATTACK,
  'silkthreadgather': REFERENCE_ATTACK_SILKTHREADGATHER,
  'wormtail': REFERENCE_ATTACK_WORMTAIL,
  'wormwheel': REFERENCE_ATTACK_WORMWHEEL,
  'wormscratch': REFERENCE_ATTACK_WORMSCRATCH,
  'wormhang': REFERENCE_ATTACK_WORMHANG,
  'threadpunch': REFERENCE_ATTACK_THREADPUNCH,
  'spinsting': REFERENCE_ATTACK_SPINSTING,
  'threadclumpdrop': REFERENCE_ATTACK_THREADCLUMPDROP,
  'spikedsmash': REFERENCE_ATTACK_SPIKEDSMASH,
  'wormdrillcrash': REFERENCE_ATTACK_WORMDRILLCRASH,
  'dynamicthreaduppercut': REFERENCE_ATTACK_DYNAMICTHREADUPPERCUT,
  'nebanebanetkai': REFERENCE_ATTACK_NEBANEBANETKAI
}
