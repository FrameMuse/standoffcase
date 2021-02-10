/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

type Action = { type: string, payload: typeof initState }

const initState = {
  battles: 0,
  cases: 0,
  contracts: 0,
  online: 0,
  users: 0
}

export default (state = initState, { type, payload }: Action) => {
  switch (type) {
    
    case "LIVE":
      return { ...state, ...payload }

    default:
      return state
  }
}
