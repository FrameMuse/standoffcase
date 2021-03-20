/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// SCSS
import "../../../assets/scss/components/switch-content.scss"
// STAFF
import { Fragment, ReactElement, useEffect, useMemo, useState } from "react";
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
  hint?: any
  children: any
}

export default function SwitchContent({ menu, type, style, children }: SwitchContentProps) {
  const [items, setItems] = useState(menu.split(", "))
  const [choice, Choose] = useState(items[0])

  useEffect(() => {
    setItems(menu.split(", "))
  }, [menu])

  return (
    <div className={classWithModifiers("switch-content", [type])}>
      <div className={classWithModifiers("switch-content-menu", [style])}>
        {items.map((item, index) => (
          <div className={classWithModifiers("switch-content-menu__link", [item === choice ? "active" : null])} onClick={() => Choose(item)} key={"switch_link_" + index}>
            <div className="switch-content-menu__text">{item}</div>
            {children[index]?.props?.hint && <span className="switch-content-menu__hint">{children[index].props.hint}</span>}
          </div>
        ))}
      </div>
      <div className="switch-content__container">
        {children.filter(child => child.props.path === choice)}
      </div>
    </div>
  )
}

export function SwitchContentRoute({ path, children }: SwitchContentRouteProps) {
  return <Fragment key={path}>{children}</Fragment>
}
