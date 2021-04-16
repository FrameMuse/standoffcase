/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// SCSS
import "../../../assets/scss/components/errors-stack.scss"
// STAFF
import { useDispatch, useSelector } from "react-redux"
import { classWithModifiers } from "../../../resources/utils"
import useTranslation from "resources/hooks/useTranslation"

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
  message: string | number
  type?: "success" | "error"
}

function ErrorsStackError({ id, type, message }: ErrorsStackErrorProps) {
  const errors = useTranslation(trans => trans.errors)
  const text = typeof message === "number" ? errors[message] : message

  const dispatch = useDispatch()
  const RemoveNotify = () => dispatch({
    type: "NOTIFY_STACK/REMOVE",
    payload: {
      id
    }
  })
  return (
    <div className={classWithModifiers("errors-stack__error", [type])} onClick={RemoveNotify}>
      <span className="errors-stack__text">{type === "error" && errors.title} {text}</span>
      <div className="errors-stack__bar" onAnimationEnd={RemoveNotify} />
    </div>
  )
}
