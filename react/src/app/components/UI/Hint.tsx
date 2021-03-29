/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// SCSS
import { useLayoutEffect, useRef, useState } from "react"
import "../../../assets/scss/components/hint.scss"
import { classWithModifiers } from "../../../resources/utils"

interface HintProps {
  x?: string
  y?: string
  right?: boolean
  bottom?: boolean
  children: any
}

export default function Hint({ x, y, right, bottom, children }: HintProps) {
  const [position, setPosition] = useState<{ left?: number }>({})
  const hintRef = useRef<HTMLDivElement | null>(null)
  const style = {
    ...position,
    "--hint-x": x,
    "--hint-y": y,
    "--hint-bottom": bottom ? -1 : 1,
  }
  useLayoutEffect(() => {
    if (hintRef.current) {
      const hint = hintRef.current

      const rects = hint.getBoundingClientRect()
      const offset = rects.left + rects.width

      if (offset > window.innerWidth) {
        setPosition({
          left: window.innerWidth - offset - 12 // -12 for scrollbar
        })
      }

    }
  }, [])
  return (
    <div className={classWithModifiers("hint", [right && "right"])} style={style} ref={hintRef}>
      <div className="hint__field">
        <div className="hint__content">{children}</div>
      </div>
    </div>
  )
}
