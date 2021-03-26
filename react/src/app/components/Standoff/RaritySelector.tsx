/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { WeaponRarity } from "../../../resources/interfaces/weapon";
import { classWithModifiers } from "../../../resources/utils";
import { PriceRange } from "../../helpers/PriceRange";
import { Option } from "../UI/SelectorComponent";
import SelectorList from "../UI/SelectorList";

// const asd = (
//   <Option title="123">
//         <RarityCircle />
//         <span>Любое качество</span>
//       </Option>
// )

// asd.props.

export default function RaritySelector() {
  return (
    <SelectorList<React.ReactElement<{ rarityIndex: number }>> className="rarity-selector" minWidth="16em">
      <Option title="123">
        <RarityCircle />
        <span className="selector__text">Любое качество</span>
      </Option>
      <Option title="123">
        <RarityCircle />
        <span className="selector__text">Любое качество</span>
      </Option>
      <Option>Алло</Option>
      <Option>Алло</Option>
      <Option>Алло</Option>
      <Option>Алло</Option>
      <Option>Алло</Option>
      <Option>Алло</Option>
    </SelectorList>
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
      return 0
  }
}

function RarityCircle({ color }: { color?: string }) {
  return <span className={classWithModifiers("rarity-selector__circle", [color])} />
}
