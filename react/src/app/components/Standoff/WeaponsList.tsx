/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { Drop, WeaponParams, WeaponProps } from "../../../resources/interfaces/weapon";
import Weapon from "./Weapon";
// SCSS
import '../../../assets/scss/components/weapons-list.scss'
import React from "react";

interface WeaponsListProps extends WeaponParams {
  items: WeaponProps[] | null
  maxHeight?: string
  exept?: number[]
}

function WeaponsList({ items, maxHeight, type, action, exept }: WeaponsListProps) {
  return (
    <div className="weapons-list" style={{ maxHeight }}>
      {items?.map((item, index) => !exept?.includes(item.id) && (
        <div className="weapons-list__weapon" key={"weapon_key_" + index}>
          <Weapon action={action} type={type} {...item} />
        </div>
      ))}
    </div>
  )
}

export default WeaponsList
