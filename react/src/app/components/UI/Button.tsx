/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { classWithModifiers } from "../../../resources/utils"
// SCSS
import "../../../assets/scss/components/button.scss"
import { useEffect, useRef } from "react"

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
  const buttonRef = useRef(null)

  if (props.type) {
    modifiers.push(props.type)
  }

  if (props.color) {
    modifiers.push(props.color)
  }

  useEffect(() => {
    function handle(event: KeyboardEvent) {
      const { key, repeat, ctrlKey, shiftKey, isTrusted } = event
      if (!repeat && isTrusted) {
        // if (ctrlKey && shiftKey) {        
          if (key === props.keyPress) {
            // alert(props.keyPress)
            // console.log(buttonRef.current);
            
            buttonRef.current && (buttonRef.current as unknown as HTMLElement).click()
            // props.onClick && props.onClick(event)
          }
        // }
      }
    }

    const handler = (event: KeyboardEvent) => handle(event)

    window.addEventListener("keydown", handler)
    return () => {
      window.removeEventListener("keydown", handler)
    }
  }, [buttonRef.current])

  const BasicClassName = classWithModifiers("button", modifiers)

  return (
    <button
      ref={buttonRef}
      disabled={props.disabled}
      className={props.className ? BasicClassName + " " + props.className : BasicClassName}
      onClick={event => props.onClick && props.onClick(event)}
    >
      <span className="button__text">{props.children}</span>
    </button>
  )
}

export default Button
