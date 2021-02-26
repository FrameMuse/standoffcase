/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { createContext, PureComponent, useContext } from "react"
import { Article } from "../formatting/article"
import Popup, { PopupQueue } from "../../controllers/Popup"
import { classWithModifiers, getlast } from "../../../resources/utils"

export const PopupContext = createContext<PopupQueue | null>(null)

export interface PopupProviderState {
  display: boolean
  queue: PopupQueue[]
}

export class PopupProvider extends PureComponent<{}, PopupProviderState> {
  state: PopupProviderState = {
    display: false,
    queue: []
  }

  constructor(props: any) {
    super(props)
    // Setup Popup updater
    Popup.update = (p, c) => this.setState(p, c)
  }
  
  render() {
    const { display, queue } = this.state
    const { Component, Params, Resolve } = getlast(queue) || {}
    return (
      <div className={classWithModifiers("popup", [display ? "display" : null])}>
        <div className="popup__container">
          <div className="popup__cover" onMouseDown={Resolve} />
          <div className="popup__inner">
            <PopupContext.Provider value={getlast(queue)}>
              {/* @ts-ignore */}
              {Component && <Component thisResolve={Resolve} {...Params} />}
            </PopupContext.Provider>
          </div>
        </div>
      </div>
    )
  }
}

export function PopupDefaultLayout({ children }: { children: any }) {
  const popupContext = useContext(PopupContext)
  if (!popupContext) return null

  const { Component, Params, Resolve } = popupContext
  return (
    <div className="popup-content">
      {(Params.title && Params.desc) && <Article title={Params.title} children={Params.desc} />}
      <div className="popup-content__body">{children}</div>
      <div className="popup-content__footer">
        <p className="popup-content__text">
          Есть вопросы? Пишите в группу поддержки ВКонтакте
        </p>
      </div>
    </div>
  )
}

export function PopupText({ children }: { children: any }) {
  return (
    <p className="popup-content__text">
      {children}
    </p>
  )
}
export function PopupArticle(props: { title: string, children: any }) {
  return (
    <Article prefix="popup-article" {...props} />
  )
}
export default PopupProvider
