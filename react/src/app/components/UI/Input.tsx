/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// SCSS
import React from 'react'
import '../../../assets/scss/components/input.scss'

type InputTypes = "text" | "number"

interface InputProps {
  type?: InputTypes
  icon?: any
  className?: string
  placeholder?: string
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void
}

function Input(props: InputProps) {
  return (
    <label className={props.className ? "input " + props.className : "input"}>
      {props.icon && (
        <div className="input__icon">
          {props.icon}
        </div>
      )}
      <input
        type={props.type || "text"}
        className="input__input"
        onChange={props.onChange}
        placeholder={props.placeholder} />
    </label>
  )
}

export default Input
