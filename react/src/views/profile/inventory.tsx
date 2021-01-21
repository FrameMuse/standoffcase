/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { BranchContainer, BranchHeader, BranchSection } from "../../app/components/formatting/branch";
import WeaponsList from "../../app/components/Standoff/WeaponsList";
import Button from "../../app/components/UI/Button";
import Row from "../../app/components/UI/Row";
import DisplayButton from "../../app/components/UI/DisplayButton";
import PriceFromTo from "../../app/components/UI/PriceFromTo";
import Search from "../../app/components/UI/Search";
import Price from "../../app/helpers/Price";
import { useState } from "react";
import If from "../../app/components/UI/If";
import RaritySelector from "../../app/components/Standoff/RaritySelector";

const weapon = {
  name: "AWP",
  skin: "Asiimov",
  image: "/assets/images/awp.png",
  price: 85.37,
  rarity: "legendary"
}

export default function Inventory() {
  const [displayFilters, setDisplayFilters] = useState(false)
  const price = new Price(5678)
  return (
    <BranchSection>
      <BranchHeader title="Ваши предметы" desc={"Всего " + 28 + " предметов"}>
        <Row>
          <Button>Продать все предметы <em className="green-color">{price.toString()}</em></Button>
          <DisplayButton onChange={setDisplayFilters}>Спрятать фильтры</DisplayButton>
        </Row>
      </BranchHeader>
      <If state={displayFilters}>
        <BranchContainer>
          <Row>
            <Search width="15em" placeholder="Название скина" />
            <PriceFromTo from="0" to="0" />
            <RaritySelector />
            <Button><em className="red-color">Сброс</em></Button>
          </Row>
        </BranchContainer>
      </If>
      <BranchContainer>
        <WeaponsList weapons={Array(50).fill(weapon)} maxHeight="100vh" />
      </BranchContainer>
    </BranchSection>
  )
}
