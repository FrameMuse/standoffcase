/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

export interface UserEnhancments {
  getFullName(): string
  getLevelProgress(): number
}

export interface User extends UserEnhancments {
  authed: boolean
  account_type: "VK" | "TWITCH" | "FACEBOOK" | "GOOGLE"
  balance: number
  bonuses: number
  created_at: string | number
  dist_id: number
  firstname: string
  id: number
  lastname: string
  level: number
  access_level: "default" | "admin" | "moderator"
  exp: number
  photo: string
  standoff_photo: string
}
