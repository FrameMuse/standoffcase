/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import React from "react"
import Branch, { BranchContainer, BranchHeader, BranchSection, BranchSidebar } from "../../app/components/formatting/branch"
import WeaponsList from "../../app/components/Standoff/WeaponsList"
import PriceFromTo from "../../app/components/UI/PriceFromTo"
import Search from "../../app/components/UI/Search"

const weapon = {
  name: "AWP",
  skin: "Asiimov",
  image: "/assets/images/awp.png",
  price: 85.37,
  rarity: "legendary"
}

export default () => {
  return (
    <Branch>
      <BranchSidebar>
        <BranchHeader title="Ваши предметы" desc={"Всего " + 28 + " предметов"} />
        <BranchContainer>
          <WeaponsList weapons={Array(25).fill(weapon)} />
        </BranchContainer>
      </BranchSidebar>

      <BranchSection>
        <BranchHeader title="Ваши предметы" desc={"Всего " + 678 + " предметов"}>
          <Search placeholder="Название скина" />
          <PriceFromTo from="0" to="0" />
        </BranchHeader>
        <BranchContainer>
          <WeaponsList weapons={Array(50).fill(weapon)} />
        </BranchContainer>
      </BranchSection>
    </Branch>
  )
}
