/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// SCSS
import "../../../assets/scss/components/switch-content.scss"
// STAFF
import { ReactElement, useEffect, useMemo, useState } from "react";
import { classWithModifiers } from "../../../resources/utils";
import { RegularObject } from "../../../resources/interfaces/Object";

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
  const [items, setItems] = useState(menu.split(", "))
  const [content, setContent] = useState<RegularObject>()
  const [choice, Choose] = useState(items[0])

  useEffect(() => {
    setContent(
      Object.fromEntries(children.map(child => [child.props.path, child.props.children]))
    )
  }, [children])

  useEffect(() => {
    setItems(menu.split(", "))
  }, [menu])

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
        {useMemo(() => content && content[choice], [content, choice])}
      </div>
    </div>
  )
}

export function SwitchContentRoute({ children }: SwitchContentRouteProps) {
  return children
}
