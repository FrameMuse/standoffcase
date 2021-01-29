/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { useEffect } from "react"
import { useQuery } from "react-fetching-library"
import { useSelector } from "react-redux"
import { DropChooseEvent } from "../../../resources/interfaces/weapon"
import { getInventory } from "../../api/actions"
import If from "../UI/If"
import Weapon from "./Weapon"

interface InnerInventoryProps { exept?: number[], maxHeight?: string, setCount?(count: number): void, onChoose?: DropChooseEvent }

function InventoryContainer({ exept, maxHeight, setCount, onChoose }: InnerInventoryProps) {
  const user = useSelector(state => state.user)
  const { error, payload } = useQuery(getInventory(user.id, "active"))

  const children = (
    payload?.items?.data?.map(drop => (
      <If state={!exept?.includes(drop.id)} key={"drop_key_" + drop.id}>
        <div className="weapons-list__weapon">
          <Weapon action={["Выбрать", () => onChoose && onChoose(drop)]} type="action" {...drop.item} />
        </div>
      </If>
    ))
  )

  useEffect(() => {
    setCount && setCount(children?.length || 0)
  }, [setCount, children?.length])

  if (error) return null

  return (
    <div className="weapons-list" style={{ maxHeight: maxHeight || "42.5em" }}>
      {children}
    </div>
  )
}

export default InventoryContainer
