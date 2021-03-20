/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { PriceRange } from "../../app/helpers/PriceRange"
import { ValueOf } from "../interfaces/Object"

interface Filters {
  search: string
  fromToRange: PriceRange | null
  hasBonusOnly: boolean
  menuChoice: string | null
}

type Action = { type: string, payload: Partial<Filters> }

// Default
const initState: Filters = {
  search: "",
  fromToRange: null,
  hasBonusOnly: false,
  menuChoice: null
}

export default (state = initState, { type, payload }: Action) => {
  switch (type) {

    case "SET_FILTERS":
      return { ...state, ...payload }

    default:
      return state
  }
}

export const setFilter = (key: keyof Filters, value: ValueOf<Filters>) => ({
  type: "SET_FILTERS",
  payload: { [key]: value }
})
