/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { useEffect, useState } from "react"
import { classWithModifiers } from "../../../resources/utils"
// SCSS
import "../../../assets/scss/components/tumbler.scss"

interface TumblerProps {
  first: string
  last: string
  default?: number
  onChange?: (key: number, value: string) => void
}

export default function Tumbler(props: TumblerProps) {
  const [state, setState] = useState(props.default || 0)
  const textState = [props.first, props.last][state]
  useEffect(() => {
    if (props.onChange) {
      props.onChange(state, textState)
    }
  }, [state, props.onChange])
  return (
    <div className="tumbler">
      <span className={classWithModifiers("tumbler__text", state === 0 ? ["active"] : [])} onClick={() => setState(0)}>{props.first}</span>
      <div className="tumbler-shift" onClick={() => state ? setState(0) : setState(1)}>
        <div className={classWithModifiers("tumbler-shift__circle", state ? ["right"] : [])}></div>
      </div>
      <span className={classWithModifiers("tumbler__text", state === 1 ? ["active"] : [])} onClick={() => setState(1)}>{props.last}</span>
    </div>
  )
}
