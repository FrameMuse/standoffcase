/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { LiveFeedElementProps } from "../../views/header/live_feed"

type Action = { type: string, payload: typeof initState }

const initState: Array<LiveFeedElementProps> = []

export default (state = initState, { type, payload }: Action) => {
  switch (type) {
    
    case "LIVE":
      return [...payload, ...state].slice(0, 20)

    default:
      return state
  }
}
