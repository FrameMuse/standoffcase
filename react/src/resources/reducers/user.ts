/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { User } from "../interfaces/user"

const USER_UPDATE = "USER/UPDATE"

type Action = { type: string, payload: User }

// eslint-disable-next-line
export default (state = {} as User, { type, payload }: Action) => {
  switch (type) {

    case USER_UPDATE:
      return { ...state, ...payload }

    default:
      return state
  }
}
