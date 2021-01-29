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
  children?: any
}

function ReusableButton(props: ButtonHTMLAttributes<ButtonProps>) {
  const modifiers: string[] = []

  if (props.type) {
    modifiers.push(props.type)
  }

  return (
    <button
      {...props}
      children={(
        <span className="button__text">{props.children}</span>
      )}
      className={classAssign([classWithModifiers("button", modifiers), props.className])}
    />
  )
}

const Button = memo(ReusableButton)

export default Button
