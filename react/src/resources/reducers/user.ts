/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { User } from "../interfaces/user"

type Action = { type: string, payload: User }

const USER_UPDATE = "USER/UPDATE"

const initState = {
  authed: false,
  balance: 1562,
  bonuses: 120,
  photo: "/assets/images/avatar.jpg"
}

// eslint-disable-next-line
export default (state = initState as User, { type, payload }: Action) => {
  switch (type) {

    case USER_UPDATE:
      return { ...state, ...payload }

    default:
      return state
  }
}
