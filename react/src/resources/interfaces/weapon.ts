/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

export type WeaponRarity = "common" | "uncommon" | "rare" | "epic" | "legendary" | "arcane" | null
export type WeaponType = "status" | "action" | "real"

export type WeaponChooseEvent = (weapon: WeaponProps) => void
export type DropChooseEvent = (drop: Drop) => void
export interface WeaponPreviewProps {
  title: string
  image: string
  rarity: WeaponRarity
}


export interface WeaponProps {
  id: number
  name: string
  subname: string
  price: number
  class_name: WeaponRarity
}

export interface WeaponParams {
  type?: WeaponType
  action?: [string, WeaponChooseEvent]
}

// Drop
export interface Drop {
  id: number
  type?: number
  status?: number
  item: WeaponProps
}
