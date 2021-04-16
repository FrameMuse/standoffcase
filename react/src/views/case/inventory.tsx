/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { Article } from "../../app/components/formatting/article";
import WeaponList from "../../app/components/Standoff/WeaponList";
import { WeaponItemProps } from "../../resources/interfaces/weapon";

export default function Inventory({ items }: { items?: WeaponItemProps[] }) {
  return (
    <div className="case-inventory">
      <Article type="center" title="Ты можешь получить" />
      <div className="case-inventory__container">
        {items && <WeaponList items={items.filter(item => !Boolean(item.hidden))} />}
      </div>
    </div>
  )
}
