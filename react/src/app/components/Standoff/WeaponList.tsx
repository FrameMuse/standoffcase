/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { WeaponItemProps } from "../../../resources/interfaces/weapon";
import Weapon from "./Weapon";
// SCSS
import '../../../assets/scss/components/weapons-list.scss'

interface WeaponsListProps {
  action?: Weapon["props"]["action"]
  items: WeaponItemProps[]
  maxHeight?: string
  exept?: number[]
}

function WeaponList({ items, maxHeight, action, exept }: WeaponsListProps) {
  return (
    <div className="weapons-list" style={{ maxHeight }}>
      {items.map((item, index) => !exept?.includes(item.id) && (
        <div className="weapons-list__weapon" key={"weapon_key_" + index}>
          <Weapon action={action} item={item} />
        </div>
      ))}
    </div>
  )
}

export default WeaponList
