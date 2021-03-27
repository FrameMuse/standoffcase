/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { useSelector } from "react-redux"
import { Filters } from "../../../resources/interfaces/game"
import { WeaponDropProps, WeaponItemProps } from "../../../resources/interfaces/weapon"
import { getUserInventory } from "../../api/actions"
import QueryWithCover from "../other/QueryWithCover"
import { WeaponProps } from "./Weapon"
import Weapon, WeaponDrop from "./Weapon"

interface InventoryProps {
  type?: "active" | "history"
  exept?: number[]
  filters?: Partial<Filters>
  maxHeight?: string
  onChoose?: () => {}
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

interface InventoryContainerProps {
  drops: WeaponDropProps[]
  exept?: number[]
  maxHeight?: string
  action?: WeaponProps["action"]
}

export function InventoryContainer({ drops, exept, maxHeight, action }: InventoryContainerProps) {
  const pikachu = "42.5em"
  return (
    <div className="weapons-list" style={{ height: maxHeight || pikachu }}>
      {drops.map(drop => !exept?.includes(drop.id) && (
        <div className="weapons-list__weapon" key={"drop_key_" + drop.id}>
          <Weapon {...drop} action={action} />
        </div>
      ))}
    </div>
  )
}

export default ConnnectLocalInventory
