/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { classWithModifiers } from "../../../resources/utils"
// SCSS
import "../../../assets/scss/components/button.scss"

interface ButtonProps {
  type?: "magic" | "left-coll" | "right-coll"
  color?: "green" | "blue" | "yellow"
  keyPress?: string
  children: any
  disabled?: boolean
  className?: string
  onClick?: Function
}

function Button(props: ButtonProps) {
  const modifiers: string[] = []

  if (props.type) {
    modifiers.push(props.type)
  }

  if (props.color) {
    modifiers.push(props.color)
  }

  return (
      disabled={props.disabled}
      className={props.className ? BasicClassName + " " + props.className : BasicClassName}
      onClick={event => props.onClick && props.onClick(event)}
      <span className="button__text">{props.children}</span>
    </button>
  )
}

export default Button
