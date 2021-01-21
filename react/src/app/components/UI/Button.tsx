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
  color?: "green" | "blue" | "yellow" | "red"
  iconLeft?: any
  iconRight?: any
  padding?: string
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
      style={{ padding: props.padding }}
      className={props.className ? BasicClassName + " " + props.className : BasicClassName}
      onClick={event => props.onClick && props.onClick(event)}
    >
      {props.iconLeft && <div className="button__icon">{props.iconLeft}</div>}
      <span className="button__text">{props.children}</span>
      {props.iconRight && <div className="button__icon">{props.iconRight}</div>}
    </button>
  )
}

// class KeyDownController {
//   private keys: RegularObject = {}
//   private onlySingle: boolean
//   private onlyTrusted: boolean
//   private callback(Key: object) {}
//   private handler(event: KeyboardEvent) {
//     const { key, repeat, ctrlKey, shiftKey, isTrusted } = event
//     // event.preventDefault()
//     // Boolean either 0 or 1 and it can be compared, so...
//     // If onlySignle is 0, will pass anyway
//     // If onlySignle is 1, will pass only when repeat is 1
//     if (repeat >= this.onlySingle && isTrusted >= this.onlyTrusted) {
//       const Key = this.keys[key]

//       if (ctrlKey >= Key.ctrl && shiftKey >= Key.shift) { 
//         if (key === Key.name) {
//           this.callback(Key)
//         }
//       }
//     }
//   }

//   public addKey(name: string, ctrl?: boolean, shift?: boolean) {
//     this.keys[name] = { name, ctrl, shift }
//   }

//   public subscribe(callback: (Key: object) => void, element) {
//     this.callback = callback
//     (element || window).addEventListener("keydown", event => this.handler(event))
//   }

//   public unsubscribe() {
//     window.removeEventListener("keydown", event => this.handler(event))
//   }

//   public constructor(onlyTrusted = true, onlySingle = true) {
//     this.onlySingle = onlySingle
//     this.onlyTrusted = onlyTrusted
//   }
// }

export default Button
