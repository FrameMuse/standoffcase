/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { WeaponDropProps, WeaponItemProps } from "resources/interfaces/weapon"
import shuffleArray from "resources/utils/shufle"

export function getTotalDropsPrice(drops: WeaponDropProps[]) {
  if (drops.length <= 0) {
    return null
  }

  return drops.reduce((result, drop) => result + drop.item.price, 0)
}

// Scrolling
const ITEMS_AMOUNT_ASPECT = 1920 / 50 // 1920 - Tested width, 50 - Tested amount of items
const LOCAL_ITEMS_AMOUNT = Math.round((window.innerWidth || window.outerWidth) / ITEMS_AMOUNT_ASPECT) || 25
const MAX_ITEMS_AMOUNT = LOCAL_ITEMS_AMOUNT <= 25 ? 25 : LOCAL_ITEMS_AMOUNT
// console.log(ITEMS_AMOUNT_ASPECT, LOCAL_ITEMS_AMOUNT, MAX_ITEMS_AMOUNT)
export function shuffleWeaponItems(items: WeaponItemProps[]) {
  const shuffledItems: WeaponItemProps[] = []
  while (shuffledItems.length <= MAX_ITEMS_AMOUNT) {
    shuffledItems.push(...shuffleArray(items.slice(0, MAX_ITEMS_AMOUNT - (shuffledItems.length - 1))))
  }
  return shuffledItems
}

export function getWeaponScrolls(drops: WeaponDropProps[], weapons: WeaponItemProps[], putAtIndex: number) {
  const weaponScrolls = drops.map(drop => {
    const shuffledWeapons = shuffleWeaponItems(weapons)
    shuffledWeapons.splice(putAtIndex, 0, drop.item)
  })

  return weaponScrolls
}
