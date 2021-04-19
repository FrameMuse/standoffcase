/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { WeaponDropProps } from "../../../resources/interfaces/weapon"
import { WeaponProps } from "./Weapon"
import Weapon from "./Weapon"

interface InventoryContainerProps {
  drops: WeaponDropProps[]
  exept?: number[]
  maxHeight?: string
  action?: WeaponProps["action"]
}

// const DEFAULT_MAX_HEIGHT = "42.5em"
export function InventoryContainer({ drops, exept, maxHeight, action }: InventoryContainerProps) {
  return (
    <div className="weapons-container" style={{ height: maxHeight, overflow: "auto" }}>
      {drops.map(drop => !exept?.includes(drop.id) && (
        <Weapon {...drop} action={action} key={"drop_key_" + drop.id} />
      ))}
    </div>
  )
}
