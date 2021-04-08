/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// SCSS
import "../../assets/scss/views/contract.scss"
// STAFF
import Branch, { BranchContainer, BranchHeader, BranchSection, BranchSidebar } from "../../app/components/formatting/branch"
import RaritySelector from "../../app/components/Standoff/RaritySelector"
import Button from "../../app/components/UI/Button"
import Weapon from "../../app/components/Standoff/Weapon"
import { getUserInventory, postCreateContract } from "../../app/api/actions"
import { WeaponDropProps } from "../../resources/interfaces/weapon"
import { useState } from "react"
import { ClientAPI } from "../../app/api/client"
import If from "../../app/components/UI/If"
import useTranslation from "../../resources/hooks/useTranslation"
import { InventoryContainer } from "../../app/components/Standoff/LocalInventory"
import Skeleton from "../../app/skeletons/skeleton"
import QueryWithCover from "../../app/components/other/QueryWithCover"
import { useDispatch, useSelector } from "react-redux"
import { classWithModifiers } from "../../resources/utils"
import FinalDrop from "../case/FinalDrop"
import { CreateContractRequest } from "../../app/api/requests"
import Standoff from "../../app/controllers/Standoff"

function useSlots() {
  const dispatch = useDispatch()
  const slots = useSelector(state => state.contracts)

  function add(drop: WeaponDropProps) {
    dispatch({
      type: "CONTRACT/ADD",
      payload: [drop]
    })
  }

  function remove(drop: WeaponDropProps) {
    dispatch({
      type: "CONTRACT/REMOVE",
      payload: [drop]
    })
  }

  function clear() {
    dispatch({ type: "CONTRACT/CLEAR" })
  }

  return { slots, add, remove, clear }
}

export default function Contract() {
  useTranslation()
  const user = useSelector(state => state.user)
  const [status, setStatus] = useState<"waiting" | "running" | "finished">("waiting")
  const [drops, setDrops] = useState<WeaponDropProps[]>([])
  const [session, setSession] = useState(0)
  const [payload, setPayload] = useState<CreateContractRequest>()
  const { slots, add, remove, clear } = useSlots()

  const DropPrice = slots.reduce((result, slot) => result + slot.item.price, 0)

  function createContract() {
    const ids = slots.map(slot => slot.id)

    ClientAPI
      .query(postCreateContract(ids))
      .then(({ error, payload }) => {
        if (error || !payload) return

        setSession(session + 1)
        clear()
        setDrops(drops.filter(drop => !ids.includes(drop.id)))
        setDrops([payload, ...drops])
        setStatus("finished")
        setPayload(payload)
      })
  }

  function sellDrop() {
    if (!payload) return

    Standoff
      .sell(payload.id)
      .then(() => {
        setDrops(drops => drops.filter(drop => drop.id !== payload.id))
        setStatus("waiting")
        setPayload(undefined)
      })
  }

  return (
    <Branch className="contract">
      <BranchSidebar style={{ width: "40em" }}>
        <QueryWithCover requireAuth action={getUserInventory(user.id, "active")}>
          {({ loading, payload }) => {
            if (session === 0) {
              setDrops(payload.items.data)
            }
            return (
              <>
                <BranchHeader type="small" reverse title={loading ? <Skeleton width="10em" /> : (payload.items.total + " предметов")} desc="Доступно для обмена:">
                  <RaritySelector />
                </BranchHeader>
                <BranchContainer>
                  <InventoryContainer action={["Добавить", add]} exept={slots.map(slot => slot.id)} drops={drops} />
                </BranchContainer>
              </>
            )
          }}
        </QueryWithCover>
      </BranchSidebar>
      <If state={status === "waiting"}>
        <BranchSection>
          <BranchHeader type="small" reverse title={<>{slots.length} предметов, <em>{DropPrice.toPrice()}</em></>} desc="Выбрано для обмена:" />
          <BranchContainer>
            <div className="contract-slots">
              {[...slots, ...Array(8 - slots.length)].map((slot: WeaponDropProps | null, index) => (
                <div className="contract-slots__slot" key={"slot_" + index}>
                  <If state={!slot}>
                    <div className="contract-slots__number" key={"contract_slot_" + index}>{index + 1}</div>
                  </If>
                  {slot && <Weapon {...slot} action={["Удалить", () => remove(slot)]} />}
                </div>
              ))}
            </div>
          </BranchContainer>
          <BranchContainer>
            <div className="contract-create">
              <p className="contract-create__text">
                Вы можете получить предмет от <em>{(DropPrice / 4).toPrice()}</em> до <em>{(DropPrice * 4).toPrice()}</em>
              </p>
              <Button onClick={createContract} disabled={slots.length < 3} color={slots.length < 3 ? "red" : "yellow"}>{slots.length < 3 ? "Добавьте " + (3 - slots.length) + " предмета" : "Создать контракт"}</Button>
            </div>
          </BranchContainer>
        </BranchSection>
      </If>
      <If state={status === "finished"}>
        <BranchSection>
          <div className={classWithModifiers("contract-drop case-final-drop", [payload?.item?.class_name?.toLowerCase()])}>
            {payload && <FinalDrop hidden={false} weapon={payload.item} />}
            <Button className="contract-drop__button" onClick={() => sellDrop()}>Продать</Button>
          </div>
          <div className="contract-bottom">
            <div></div>
            <div className="contract-bottom__buttons">
              <Button onClick={() => setStatus("waiting")}>Создать новый контракт</Button>
            </div>
          </div>
        </BranchSection>
      </If>
    </Branch>
  )
}
