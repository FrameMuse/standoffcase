/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { WeaponDropProps } from "../../../resources/interfaces/weapon"
import { WeaponProps } from "./Weapon"
import Weapon from "./Weapon"
import { useEffect, useState } from "react"
import WebStore from "resources/stores/store"
import { useSelector } from "react-redux"
import Empty from "../other/Empty"

interface InventoryContainerProps {
  drops: WeaponDropProps[]
  exept?: number[]
  maxHeight?: string
  action?: WeaponProps["action"]
  update?(): void
  filter?: (weapon: WeaponDropProps) => boolean
}

// const DEFAULT_MAX_HEIGHT = "42.5em"
export function InventoryContainer({ drops, exept, filter, maxHeight, action, update }: InventoryContainerProps) {
  // const [drops, setDrops] = useState(initialDrops)
  useEffect(() => {
    return WebStore.subscribe(action => {
      if (action.type === "LOCAL_INVENTORY_UPDATE") {
        update?.()
      }
    })
  }, [update])

  if (drops.length <= 0) {
    return <Empty />
  }

  return (
    <div className="weapons-container" style={{ height: maxHeight, overflow: "auto" }}>
      {drops.map(drop => (filter?.(drop) ?? true) && !exept?.includes(drop.id) && (
        <Weapon {...drop} action={action} key={"drop_key_" + drop.id} />
      ))}
    </div>
  )
}
