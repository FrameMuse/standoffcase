/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import useTranslation from "../../resources/hooks/useTranslation"
import { RegularObject } from "../../resources/interfaces/Object"
import { classWithModifiers } from "../../resources/utils"
// SCSS
import "../../assets/scss/views/home-menu.scss"

interface MenuProps {
  themes?: string[]
  defaultTopic: string
}

export default function Menu({ defaultTopic, themes }: MenuProps) {
  const translation = useTranslation()
  const menu = translation.views.home.menu
  return (
    <div className="home-menu">
      <div className="home-menu__inner">
        {themes?.map(topic => {
          const active = defaultTopic === topic ? ["active"] : []
          return (
            <div key={"topic_id_" + topic} className={classWithModifiers("home-menu__item", active)}>
              <span className="home-menu__text">{(menu as RegularObject)[topic]}</span>
            </div>
          )
        })}
        {/* {menuKeys.map(key => {
          const item = (menu as RegularObject)[key]
          const active = defaultTopic === key ? ["active"] : []
          return (
            <div key={key} className={classWithModifiers("home-menu__item", active)}>
              <span className="home-menu__text">{item}</span>
            </div>
          )
        })} */}
      </div>
    </div>
  )
}
