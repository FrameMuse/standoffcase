/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import React, { useState } from "react"
import { useQuery } from "react-fetching-library"
import { useDispatch } from "react-redux"
import { getWeaponsToUpgrade } from "../../app/api/actions"
import Branch, { BranchContainer, BranchHeader, BranchSection, BranchSidebar } from "../../app/components/formatting/branch"
import InventoryContainer from "../../app/components/Standoff/InventoryContainer"
import WeaponsList from "../../app/components/Standoff/WeaponsList"
import PriceFromTo from "../../app/components/UI/PriceFromTo"
import Search from "../../app/components/UI/Search"
import { Drop, WeaponProps } from "../../resources/interfaces/weapon"

export default () => {
  const dispatch = useDispatch()
  const [count, setCount] = useState(0)
  const { error, payload } = useQuery(getWeaponsToUpgrade)

  function setUpgradeWeapon(weapon: WeaponProps) {
    dispatch({
      type: "UPDATE/SET",
      payload: {
        weapon
      }
    })
  }

  function setInventoryDrop(drop: Drop) {
    dispatch({
      type: "UPDATE/SET",
      payload: {
        drop
      }
    })
  }

  return (
    <Branch>
      <BranchSidebar>
        <BranchHeader title="Ваши предметы" desc={"Всего " + count + " предметов"} />
        <BranchContainer>
          <InventoryContainer maxHeight="83.5em" setCount={setCount} onChoose={setInventoryDrop} />
        </BranchContainer>
      </BranchSidebar>

      <BranchSection>
        <BranchHeader title="Апгрейд предметы" desc={"Всего " + payload?.count + " предметов"}>
          <Search placeholder="Название скина" />
          <PriceFromTo from="0" to="0" />
        </BranchHeader>
        <BranchContainer>
          {!error && payload?.items?.data && (
            <WeaponsList items={payload.items.data} type="action" action={["Выбрать", setUpgradeWeapon]} />
          )}
        </BranchContainer>
      </BranchSection>
    </Branch>
  )
}
