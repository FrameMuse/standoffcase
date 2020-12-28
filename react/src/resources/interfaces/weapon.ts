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
