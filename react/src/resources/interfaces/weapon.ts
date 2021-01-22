/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

export type WeaponRarity = "common" | "uncommon" | "rare" | "epic" | "legendary" | "arcane" | null
export interface WeaponPreviewProps {
  title: string
  image: string
  rarity: WeaponRarity
}


export interface WeaponProps {
  id?: number
  name: string
  subname: string
  image?: string
  price: number
  // oldPrice: number
  class_name: WeaponRarity
}
