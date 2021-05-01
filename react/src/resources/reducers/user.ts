/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { User, UserEnhancments } from "../interfaces/user"

type Action = { type: string, payload: typeof initState }

// @ts-ignore
const initState: User & UserEnhancments & { loaded: boolean } = {
  authed: false,
  balance: 1562,
  bonus_balance: 120,
  photo: "/assets/images/avatar.jpg",
  loaded: false,
  // account_type: "VK",
  // created_at: 0,
  // dist_id: 0,
  firstname: "FrameMuse",
  id: 0,
  lastname: "Фреймъюсович",
  lvl: 5,
  exp: 1500,
  access_level: "admin",
  standoff_photo: null,

  getStandoffPhoto() {
    return this.standoff_photo || "/assets/images/avatars/" + this.id + ".png"
  },

  getFullName() {
    return this.firstname + " " + this.lastname
  },

  getLevelProgress() {
    return this.exp / 2000
  },
}

// console.log(initState);


// export const CachedUserInfo = JSON.parse(localStorage.getItem("UserInfoCache") || "null") as typeof initState

// eslint-disable-next-line
export default (state = initState, { type, payload }: Action) => {
  switch (type) {

    case "USER_INFO_UPDATE":
      // Cache
      // localStorage.setItem("UserInfoCache", JSON.stringify(state))
      return { ...state, ...payload, loaded: true }

    default:
      return state
  }
}

export const updateUserInfo = (payload: any) => ({
  type: "USER_INFO_UPDATE",
  payload
})

