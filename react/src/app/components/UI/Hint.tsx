/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// SCSS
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
  const style = {
    "--hint-x": x,
    "--hint-y": y,
    "--hint-bottom": bottom ? -1 : 1
  }
  return (
    <div className={classWithModifiers("hint", [right && "right"])} style={style}>
      <div className="hint__field">
        <div className="hint__content">{children}</div>
      </div>
    </div>
  )
}
