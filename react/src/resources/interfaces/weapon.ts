/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

export type WeaponRarity = "common" | "uncommon" | "rare" | "legendary" | "arcane"
export interface WeaponPreviewProps {
  title: string
  image: string
  rarity: WeaponRarity
}


export interface WeaponType {
  name: string
  skin: string
  image: string
  price: number
  rarity: WeaponRarity
}
