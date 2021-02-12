/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { WeaponProps } from "../interfaces/weapon"

type Action = { type: string, payload: typeof initState }

const initState: Array<{
  id: number
  item: WeaponProps
}> = []

export default (state = initState, { type, payload }: Action) => {
  switch (type) {
    
    case "LIVE":
      return [...payload, ...state].slice(0, 20)

    default:
      return state
  }
}
