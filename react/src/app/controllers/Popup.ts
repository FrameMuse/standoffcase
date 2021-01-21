/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { RegularObject } from '../../resources/interfaces/Object'
// SCSS
import '../../assets/scss/popup.scss'
import WebStore from '../../resources/stores/store'

// Types & Interfaces

type PopupComponent = (props?: any) => JSX.Element
interface PopupParams extends RegularObject {
  id: any,
  title: any,
  closable: boolean
}

interface PopupQueue {
  Component: PopupComponent,
  Params: Partial<PopupParams>,
  Resolve: (value?: any) => void
}
type PopupState = {
  display: boolean,
  current: number,
  queue: Array<PopupQueue>,
  update: Function
}
type PopupLocal = {
  id: number,
  seize: () => void
}

class Popup {
  public static queue: PopupQueue[] = []
  public static open(Component: PopupComponent, Params: Partial<PopupParams> = {}) {
    return new Promise(function (Resolve) {
      Popup.queue.push({ Component, Params, Resolve })
    })
  }
  public static resolveAll() {
    // Resolve all Popup Promises
    Popup.queue.forEach(({ Resolve }) => {
      Popup.queue.shift()
      Resolve()
    })
    // Dispatch clean queue
    WebStore.store.dispatch({ type: "POPUP" })
  }
}

export default Popup
