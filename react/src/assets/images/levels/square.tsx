/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { ComponentProps, memo } from 'react'

export function square(props: ComponentProps<"svg">) {
  return (
    <svg viewBox="0 0 157 157" xmlns="http://www.w3.org/2000/svg" {...props}>
      {/* <mask id="path-1-inside-1" fill="white">
        <rect x="78.3173" y="-3" rx="8" transform="rotate(45 78.3173 -3)" />
      </mask> */}
      <rect x="78.3173" y="-3" width="115" height="115" rx="8" transform="rotate(45 78.3173 -3)" fill="#2A343F" stroke="#516275" stroke-width="20" mask="url(#path-1-inside-1)" />
    </svg>

  )
}

export default memo(square)
