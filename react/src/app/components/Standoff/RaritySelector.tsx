/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { WeaponRarity } from "../../../resources/interfaces/weapon";
import { classWithModifiers } from "../../../resources/utils";
import Selector, { Option } from "../UI/Selector";

export default function RaritySelector() {
  return (
    <Selector minWidth="16em" type="list" className="rarity-selector">
      <Option>
        <RarityCircle />
        <span>Любое качество</span>
      </Option>
      <Option>Алло</Option>
      <Option>Алло</Option>
      <Option>Алло</Option>
      <Option>Алло</Option>
      <Option>Алло</Option>
      <Option>Алло</Option>
    </Selector>
  )
}

export function getRarityIndex(rarity: WeaponRarity) {
  switch (rarity?.toLowerCase()) {
    case "uncommon":
      return 0

    case "common":
      return 1
    
    case "rare":
      return 2

    case "epic":
      return 3

    case "legendary":
      return 4

    case "arcane":
      return 5
  
    default:
      return null
  }
}

function RarityCircle({ color }: { color?: string }) {
  return <span className={classWithModifiers("rarity-selector__circle", [color])} />
}
