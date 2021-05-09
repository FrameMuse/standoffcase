/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { LiveFeedElementProps } from "../../views/header/live_feed"

type Action = { type: "LIVE", payload: typeof initState } | { type: "LIVE/MARK_AS_FAST", payload: number[] }

const initState: Array<LiveFeedElementProps> = []

export default (state = initState, action: Action) => {
  switch (action.type) {

    case "LIVE":
      return [...action.payload, ...state].slice(0, 20)

    default:
      return state
  }
}
