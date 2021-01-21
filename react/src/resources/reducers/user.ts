/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { User } from "../interfaces/user"

type Action = { type: string, payload: User }

const USER_UPDATE = "USER/UPDATE"

const initState: User = {
  authed: false,
  balance: 1562,
  bonuses: 120,
  photo: "/assets/images/avatar.jpg",
  // account_type: "VK",
  // created_at: 0,
  // dist_id: 0,
  firstname: "FrameMuse",
  id: 0,
  lastname: "Фреймъюсович",
  level: 5,
  exp: 1500,
  access_level: "admin",
  standoff_photo: "",

  getFullName() {
    return this.firstname + " " + this.lastname
  },

  getLevelProgress() {
    return this.exp / 2000
  },
}

// eslint-disable-next-line
export default (state = initState, { type, payload }: Action) => {
  switch (type) {

    case USER_UPDATE:
      return { ...state, ...payload }

    default:
      return state
  }
}
