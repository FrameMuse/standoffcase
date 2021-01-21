/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { ReactElement, useState } from "react";
// SCSS
import "../../../assets/scss/components/switch-content.scss"
import { classWithModifiers } from "../../../resources/utils";

interface SwitchContentProps {
  menu: string
  type?: "dependent" | "custom-content"
  style?: string
  children: ReactElement<SwitchContentRouteProps>[]
}

interface SwitchContentRouteProps {
  path: string
  children: any
}

export default function SwitchContent({ menu, type, style, children }: SwitchContentProps) {
  const items = menu.split(", ")
  const content = Object.fromEntries(children.map(child => [child.props.path, child.props.children]))
  const [choice, Choose] = useState(items[0])
  return (
    <div className={classWithModifiers("switch-content", [type])}>
      <div className={classWithModifiers("switch-content-menu", [style])}>
        {items.map((item, index) => (
          <div className={classWithModifiers("switch-content-menu__link", [item === choice ? "active" : null])} onClick={() => Choose(item)} key={"switch_link_" + index}>
            <div className="switch-content-menu__text">{item}</div>
          </div>
        ))}
      </div>
      <div className="switch-content__container">
        {content[choice]}
      </div>
    </div>
  )
}

export function SwitchContentRoute({ children }: SwitchContentRouteProps) {
  return children
}
