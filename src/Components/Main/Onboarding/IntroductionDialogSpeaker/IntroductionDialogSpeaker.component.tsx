import { FaUser } from 'react-icons/fa6'

import type { IntroductionDialogSpeakerProps } from './IntroductionDialogSpeaker.type'

import './IntroductionDialogSpeaker.style.css'

export function IntroductionDialogSpeaker({
  name,
  avatar
}: IntroductionDialogSpeakerProps) {
  return (
    <div className="introduction-dialog-speaker">
      <span className="introduction-dialog-avatar">
        {avatar ? (
          <img src={avatar} alt="" draggable={false} />
        ) : (
          <FaUser aria-hidden="true" />
        )}
      </span>
      <span className="introduction-dialog-speaker-name">{name}</span>
    </div>
  )
}
