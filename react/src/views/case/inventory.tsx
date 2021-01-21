/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { Article } from "../../app/components/formatting/article";
import WeaponsList from "../../app/components/Standoff/WeaponsList";
import { WeaponProps } from "../../resources/interfaces/weapon";

const weapon = {
  name: "AWP",
  skin: "Asiimov",
  
  price: 85.37,
  rarity: "legendary"
}

export default function Inventory({ items }: { items?: WeaponProps[] }) {
  return (
    <div className="case-inventory">
      <Article type="center" title="Ты можешь получить" />
      <div className="case-inventory__container">
        {/* <WeaponsList weapons={Array(50).fill(weapon)} /> */}
        {items && <WeaponsList weapons={items} />}
      </div>
    </div>
  )
}
