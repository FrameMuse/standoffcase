/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { useEffect, useMemo } from "react"
import { useQuery } from "react-fetching-library"
import { useDispatch, useSelector } from "react-redux"
import useCacheQuery from "../../../resources/hooks/useCacheQuery"
import { Filters } from "../../../resources/interfaces/game"
import { RegularObject } from "../../../resources/interfaces/Object"
import { Drop, DropChooseEvent, WeaponProps } from "../../../resources/interfaces/weapon"
import { CreateQuery } from "../../../resources/utils"
import { getUserInventory } from "../../api/actions"
import Standoff from "../../controllers/Standoff"
import QueryWithCover from "../other/QueryWithCover"
import If from "../UI/If"
import Weapon from "./Weapon"

interface InventoryProps {
  type?: "active" | "history"
  exept?: number[]
  filters?: Partial<Filters>
  maxHeight?: string
  onChoose?: DropChooseEvent
  // children(inventory: JSX.Element, controller: Standoff): any
  setSum?(sum: number | (() => number)): void
  setCount?(count: number | (() => number)): void
}

// function ConnnectLocalInventory(props: InventoryProps) {
//   // const localInventory = useSelector(state => state.localInventory)

//   // if (localInventory) {
//   //   return (
//   //     <InventoryContainer {...props} drops={localInventory.items} />
//   //   )
//   // }

//   return children()

//   return <QueryInventory {...props} />
// }

function ConnnectLocalInventory(props: InventoryProps) {
  const user = useSelector(state => state.user)
  return (
    <QueryWithCover deps={[props.filters]} action={getUserInventory(user.id, props.type || "active", props.filters)}>
      {function ({ payload }) {
        // const inventoryContainer = useMemo(() => <InventoryContainer {...props} drops={payload.items.data} />, [props, payload])
        
        return <InventoryContainer {...props} drops={payload.items.data} />
        // return props.children(inventoryContainer, new Standoff)
      }}
    </QueryWithCover>
  )
}

export function InventoryContainer({ drops, exept, maxHeight, action, withdraw, onWithdraw }: { withdraw?: boolean, onWithdraw?: (weapon: WeaponProps, pending: PromiseLike<boolean>) => void, drops: Drop[], exept?: number[], maxHeight?: string, action?: [string, (weapon: Drop) => void] }) {
  const pikachu = "42.5em"
  return (
    <div className="weapons-list" style={{ height: maxHeight || pikachu }}>
      {drops.map(drop => !exept?.includes(drop.id) && (
        <div className="weapons-list__weapon" key={"drop_key_" + drop.id}>
          <Weapon withdraw={withdraw} action={action && [action[0], () => action[1](drop)]} type="action" onWithdraw={onWithdraw} {...drop.item} />
        </div>
      ))}
    </div>
  )
}

export default ConnnectLocalInventory
