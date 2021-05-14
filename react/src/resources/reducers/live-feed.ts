/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { LiveFeedElementProps } from "../../views/header/live_feed"

type Action = { type: "LIVE", payload: LiveFeedElementProps[] } | { type: "LIVE/MARK_AS_FAST", payload: number[] }

const initState: {
  origin: LiveFeedElementProps[]
  filtered: LiveFeedElementProps[]
} = {
  origin: [],
  filtered: []
}

export default (state = initState, action: Action) => {
  switch (action.type) {

    case "LIVE":
      return {
        ...state,
        origin: [...action.payload, ...state.origin].slice(0, 20),
        filtered: [
          ...action.payload.filter(element => {
            if (["Legendary", "Aracane"].includes(element.item.class_name)) {
              return true
            }

            if (element.payback) {
              return true
            }

            return false
          }),
          ...state.filtered
        ].slice(0, 20),
      }

    default:
      return state
  }
}
