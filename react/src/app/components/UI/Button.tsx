/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { classWithModifiers } from "../../../resources/utils"
// SCSS
import "../../../assets/scss/components/button.scss"

interface ButtonProps {
  type?: "left-coll" | "right-coll"
  color?: "green" | "blue"
  children: any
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
    <button className={classWithModifiers("button", modifiers)} onClick={() => props.onClick && props.onClick()}>
      <span className="button__text">{props.children}</span>
    </button>
  )
}

export default Button
