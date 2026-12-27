import type { IntroductionDialogSpeakerProps } from '@/Components/Main/Onboarding/IntroductionDialogSpeaker/IntroductionDialogSpeaker.type'
import { FaUser } from 'react-icons/fa6'

import '@/Components/Main/Onboarding/IntroductionDialogSpeaker/IntroductionDialogSpeaker.style.css'

export function IntroductionDialogSpeaker({
  name,
  avatar
}: IntroductionDialogSpeakerProps) {
  return (
    <div className="introduction-dialog-speaker">
      <span className="introduction-dialog-avatar">
        {avatar ? (
          <img data-slot="avatar-image" src={avatar} alt="" draggable={false} />
        ) : (
          <FaUser data-slot="avatar-icon" aria-hidden="true" />
        )}
      </span>
      <span className="introduction-dialog-speaker-name">{name}</span>
    </div>
  )
}
