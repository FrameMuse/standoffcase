/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { User } from "../interfaces/user"

const USER_UPDATE = "USER/UPDATE"

export default (state = {} as User, { type, payload }: { type: string, payload: User }) => {
  switch (type) {

    case USER_UPDATE:
      return { ...state, ...payload }

    default:
      return state
  }
}
