/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import Branch, { BranchContainer, BranchHeader, BranchSection, BranchSidebar } from "../../app/components/formatting/branch"
import WeaponsList from "../../app/components/Standoff/WeaponsList"
import RaritySelector from "../../app/components/Standoff/RaritySelector"
import ButtonTool from "../../app/components/UI/ButtonTool"
import { postCreateContract } from "../../app/api/actions"
import { Drop} from "../../resources/interfaces/weapon"
import { useState } from "react"
import { ClientAPI } from "../../app/api/client"
// SCSS
import "../../assets/scss/views/contract.scss"

function useSlots() {
  const [slots, setSlots] = useState<Drop[]>([])

  function add(drop: Drop) {
    if (slots.length < 8) {
      setSlots(state => [...state, drop])
    }
  }

  function remove(drop: Drop) {
    setSlots(state => state.filter(slot => slot.id !== drop.id))
  }

  function createContract() {
    ClientAPI
      .query(postCreateContract(slots.map(slot => slot.id)))
      .then(() => {
        setSlots([])
      })
  }

  return { slots, add, remove, createContract }
}

export default function Contract() {
  const price = new Price(0)
  return (
    <Branch className="contract">
      <BranchSidebar>
        <BranchHeader type="small" reverse title="5 предметов" desc="Доступно для обмена:">
          <RaritySelector />
        </BranchHeader>
        <BranchContainer>
          <WeaponsList weapons={Array(50).fill(weapon)} maxHeight="100vh" />
        </BranchContainer>
      </BranchSidebar>
      <BranchSection>
        <BranchHeader type="small" reverse title={<>0 предметов, <em>{price.toString()}</em></>} desc="Выбрано для обмена:" />
        <BranchContainer>
          <div className="contract-slots">
            {[...slots, ...Array(8 - slots.length)].map((slot, index) => (
              <div className="contract-slots__slot" key={"slot_" + index}>
                <If state={!slot}>
                  <div className="contract-slots__number" key={"contract_slot_" + index}>{index + 1}</div>
                </If>
                {slot && <Weapon {...slot.item} type="action" action={["Удалить", () => remove(slot)]} />}
              </div>
            ))}
          </div>
        </BranchContainer>
        <BranchContainer>
          <div className="contract-create">
            <p className="contract-create__text">
              Вы можете получить предмет от <em>{price.toString()}</em> до <em>{price.toString()}</em>
            </p>
            <ButtonTool submit onClick={createContract} disabled={slots.length < 3} color={slots.length < 3 ? "red" : "yellow"}>{slots.length < 3 ? "Добавьте 3 предмета" : "Создать контракт"}</ButtonTool>
          </div>
        </BranchContainer>
      </BranchSection>
    </Branch>
  )
}
