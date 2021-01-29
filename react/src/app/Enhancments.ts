/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { useHistory } from "react-router-dom"
import { stopBubbling } from "../resources/utils"
import { ClientAPI } from "./api/client"
import Viewport from "./controllers/Viewport"

declare global  {
  interface String {
    toLocaleDateTime(): string
  }

  interface Number {
    toPrice(): string
    toLocaleDateTime(): string
  }

  interface Date {
    toLocaleDateTime(): string
  }
}

export default function Enhancments() {
  // Viewport
  Viewport.onUpdateCallback = function (key, value) {
    const viewport = document.getElementById("viewport") as HTMLMetaElement

    if (viewport) {
      // viewport.content = `width=${value}, initial-scale=1.0, minimum-scale=1, maximum-scale=3, shrink-to-fit=no`
    }
  }
  Viewport.listen({
    "(min-width: 1260px)": "desktop",
    "(max-width: 1260px) and (min-width: 600px)": "tablet",
    "(max-width: 560px)": "mobile"
  })

  // History
  const history = useHistory()
  let prevLocation = window.location as any

  history.listen((location) => {
    if (!location) return null
    if (location.pathname !== prevLocation.pathname) {
      window.scrollTo(0, 0)
    }

    prevLocation = location
  })
  
  // NULL
  return null
}

if (process.env.NODE_ENV === "development") {
  // @ts-ignore
  window.ClientAPI = ClientAPI
  // @ts-ignore
  window.getDefenitions = function () {
    console.log(`%c
    // STATUS
      // 1 - активный предмет
      // 2 - проданный предмет
      // 3 - предмет ушёл в контракт
      // 4 - предмет ушёл в upgrade
      
    // TYPE
      // 1 - выпало из кейсы
      // 2 - выпало из контракта
      // 3 - выпал из upgrade
    `, "font-size: 1.5em");
    
  }
}

// Extentions
require("../resources/ext")
