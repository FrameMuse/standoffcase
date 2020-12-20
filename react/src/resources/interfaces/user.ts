/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

export interface User {
  account_type: "VK" | "TWITCH" | "FACEBOOK" | "GOOGLE"
  balance: number
  created_at: string | number
  dist_id: number
  firstname: string
  id: number
  lastname: string
  level: "default" | "admin" | "moderator"
  photo: string
  standoff_photo: string
}