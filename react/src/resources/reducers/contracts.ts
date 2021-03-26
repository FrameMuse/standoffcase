/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { WeaponDropProps } from "../interfaces/weapon"

type Action = { type: string, payload: typeof initState }

const initState: WeaponDropProps[] = []

export default (state = initState, { type, payload }: Action) => {
  switch (type) {

    case "CONTRACT/ADD":
      return [...state, ...payload].slice(0, 8)

    case "CONTRACT/CLEAR":
      return []

    case "CONTRACT/REMOVE":
      return state.filter(drop => !payload.includes(drop))

    default:
      return state
  }
}
