/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// SCSS
import "../../../assets/scss/components/errors-stack.scss"
// STAFF
import { useDispatch, useSelector } from "react-redux"
import { classWithModifiers } from "../../../resources/utils"

export default function ErrorsStack() {
  const errorsStack = useSelector(state => state.errorsStack)
  return (
    <div className="errors-stack">
      <div className="errors-stack__inner">
        {errorsStack.map(error => (
          <ErrorsStackError key={"stackError" + error.id} {...error} />
        ))}
      </div>
    </div>
  )
}


export interface ErrorsStackErrorProps {
  id: number
  text: string
  type?: string
}

function ErrorsStackError({ id, type, text }: ErrorsStackErrorProps) {
  const dispatch = useDispatch()
  const RemoveError = () => dispatch({
    type: "ERRORS_STACK/REMOVE",
    payload: {
      id
    }
  })
  return (
    <div className={classWithModifiers("errors-stack__error", [type])}>
      <span className="errors-stack__text">Произогла ошибка: <em className="color-yellow">{text}</em></span>
      <div className="errors-stack__bar" onAnimationEnd={RemoveError} />
    </div>
  )
}
