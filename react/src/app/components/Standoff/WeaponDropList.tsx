/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { WeaponDropProps } from "../../../resources/interfaces/weapon";
import { WeaponDrop } from "./Weapon";
// SCSS
import '../../../assets/scss/components/weapons-list.scss'

interface WeaponDropListProps {
  action?: WeaponDrop["props"]["action"]
  drops: WeaponDropProps[]
  maxHeight?: string
  exept?: number[]
}

function WeaponDropList({ drops, maxHeight, action, exept }: WeaponDropListProps) {
  return (
    <div className="weapons-list" style={{ maxHeight }}>
      {drops.map((drop, index) => !exept?.includes(drop.id) && (
        <div className="weapons-list__weapon" key={"weapon_key_" + index}>
          <WeaponDrop action={action} {...drop} />
        </div>
      ))}
    </div>
  )
}

export default WeaponDropList
