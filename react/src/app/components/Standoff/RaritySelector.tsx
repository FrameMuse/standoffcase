/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import useTranslation from "resources/hooks/useTranslation";
import { WeaponRarity } from "../../../resources/interfaces/weapon";
import { classWithModifiers } from "../../../resources/utils";
import { Option } from "../UI/SelectorComponent";
import SelectorList from "../UI/SelectorList";

const rarity = ["common", "uncommon", "rare", "epic", "legendary", "arcane"]

export default function RaritySelector<T = WeaponRarity | undefined>({ onSelect }: { onSelect: (rarity: T) => void }) {
  const rarityTranslation = useTranslation(trans => trans.general.rarity)
  return (
    <SelectorList<React.ReactElement<{ rarity: T }>>
      className="rarity-selector"
      minWidth="16em"
      onSelect={choice => choice && onSelect(choice.props.rarity)}
      options={[
        <Option>
          <RarityCircle />
          <span className="selector__text">{rarityTranslation.any}</span>
        </Option>,
        ...rarity.map(it => (
          <Option rarity={it}>
            <RarityCircle color={it} />
            <span className="selector__text">{rarityTranslation[it]}</span>
          </Option>
        ))
      ]}
    />
  )
}

export function getRarityIndex(rarity: WeaponRarity) {
  return rarity.indexOf(rarity)
}

function RarityCircle({ color }: { color?: string }) {
  return <span className={classWithModifiers("rarity-selector__circle", [color])} />
}
