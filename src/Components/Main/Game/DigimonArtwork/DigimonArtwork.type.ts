import type { ImgHTMLAttributes } from 'react'

export type DigimonArtworkProps = Pick<
  ImgHTMLAttributes<HTMLImageElement>,
  'alt' | 'className' | 'draggable' | 'loading'
> & {
  src?: string
}
