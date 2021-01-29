/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import Branch, { BranchContainer, BranchHeader, BranchSection, BranchSidebar } from "../../app/components/formatting/branch"
import WeaponsList from "../../app/components/Standoff/WeaponsList"
import RaritySelector from "../../app/components/Standoff/RaritySelector"
import ButtonTool from "../../app/components/UI/ButtonTool"
// SCSS
import "../../assets/scss/views/contract.scss"

const weapon = {
  name: "AWP",
  skin: "Asiimov",
  
  price: 85.37,
  rarity: "legendary"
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
            {[...Array(8)].map((_, index) => (
              <div className="contract-slots__slot">
                <div className="contract-slots__number" key={"contract_slot_" + index}>{index + 1}</div>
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
