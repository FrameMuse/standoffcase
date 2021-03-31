/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { ComponentProps, memo } from 'react'

export function circleWithChar(props: ComponentProps<"svg">) {
  return (
    <svg viewBox="0 0 163 163" xmlns="http://www.w3.org/2000/svg" {...props}>
      <mask id="path-1-inside-1" fill="white">
        <rect x="81.3173" width="115" height="115" rx="8" transform="rotate(45 81.3173 0)" />
      </mask>
      <rect x="81.3173" width="115" height="115" rx="8" transform="rotate(45 81.3173 0)" fill="#506275" fill-opacity="0.5" stroke="#506275" stroke-width="20" mask="url(#path-1-inside-1)" />
      <path d="M81.2168 119.013C81.6172 119.518 82.3828 119.518 82.7832 119.013L90.2388 109.622C90.7591 108.966 90.2924 108 89.4556 108H74.5444C73.7076 108 73.2409 108.966 73.7612 109.622L81.2168 119.013Z" fill="#506275" />
    </svg>
  )
}

export default memo(circleWithChar)

