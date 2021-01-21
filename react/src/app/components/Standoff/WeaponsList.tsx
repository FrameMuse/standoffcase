/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { WeaponProps } from "../../../resources/interfaces/weapon";
import Weapon from "./Weapon";
// SCSS
import '../../../assets/scss/components/weapons-list.scss'
import React from "react";

interface WeaponsListProps {
  weapons: WeaponProps[] | null
  maxHeight?: string
}

function WeaponExpensive() {
  
}

function WeaponsList({ weapons, maxHeight }: WeaponsListProps) {
  return (
    <div className="weapons-list" style={{ maxHeight }}>
      {weapons?.map((weapon, index) => (
        <div className="weapons-list__weapon" key={"weapon_key_" + index}>
          <Weapon {...weapon} />
        </div>
      ))}
    </div>
  )
}

export default React.memo(WeaponsList)
