/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// SCSS
import "../../../assets/scss/components/button.scss"
// STAFF
import { ButtonHTMLAttributes, memo } from "react"
import { classAssign, classWithModifiers } from "../../../resources/utils"

interface ButtonProps {
  color?: "green" | "blue" | "yellow" | "red" | "orange"
  modify?: string
  padding?: string
  children?: any
}

export function ReusableButton(props: ButtonProps & ButtonHTMLAttributes<any>) {
  const modifiers: string[] = []

  if (props.modify) {
    modifiers.push(props.modify)
  }

  if (props.color) {
    modifiers.push(props.color)
  }

  return (
    <button
      {...props}
      style={{ ...props.style, padding: props.padding }}
      children={(
        <div className="button__text">{props.children}</div>
      )}
      className={classAssign([classWithModifiers("button", modifiers), props.className])}
    />
  )
}

const Button = memo(ReusableButton)

export default Button
