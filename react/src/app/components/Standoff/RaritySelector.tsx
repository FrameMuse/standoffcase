/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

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

function RarityCircle({ color }: { color?: string }) {
  return <span className={classWithModifiers("rarity-selector__circle", [color])} />
}
