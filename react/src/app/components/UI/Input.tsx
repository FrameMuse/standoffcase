/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// SCSS
import '../../../assets/scss/components/input.scss'

type InputTypes = "text" | "number"

export interface InputProps {
  type?: InputTypes
  icon?: any
  width?: string
  className?: string
  placeholder?: string
  defaultValue?: string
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
        style={{ width: props.width }}
        onChange={props.onChange}
        defaultValue={props.defaultValue}
        placeholder={props.placeholder} />
    </label>
  )
}

export default Input
