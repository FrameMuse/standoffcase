/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { useHistory } from "react-router-dom"
import Viewport from "./controllers/Viewport"

declare global  {
  interface Number {
    toPrice(): string
  }
}

export default function Enhancments() {
  // Viewport
  Viewport.onUpdateCallback = function (key, value) {
    const viewport = document.getElementById("viewport") as HTMLMetaElement

    if (viewport) {
      viewport.content = `width=${value}, initial-scale=1.0`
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
