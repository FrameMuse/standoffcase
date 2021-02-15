/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import ContractBox from "../../app/components/Standoff/ContractBox";
import Weapon from "../../app/components/Standoff/Weapon";
import SwitchContent, { SwitchContentRoute } from "../../app/components/other/SwitchContent";
import { WeaponProps } from "../../resources/interfaces/weapon";
import QueryWithCover from "../../app/components/other/QueryWithCover";
import { fetchBattles, fetchUpgrades, getUserContracts, getUserInventory } from "../../app/api/actions";
import WeaponsList from "../../app/components/Standoff/WeaponsList";
import UpgradeBox from "../../app/components/Standoff/UpgradeBox";
import BattleBox from "../../app/components/Standoff/BattleBox";

export default function ProfileAnotherInventory({ userId }: { userId: number }) {
  return (
    <SwitchContent menu="Предметы, Контракты, Сражения, Апгрейды">
      <SwitchContentRoute path="Предметы">
        <QueryWithCover action={getUserInventory(userId, "active")}>
          {({ payload }) => (
            <WeaponsList items={payload.items.data.map(item => item.item)} />
          )}
        </QueryWithCover>
      </SwitchContentRoute>
      <SwitchContentRoute path="Контракты">
        <QueryWithCover action={getUserContracts(userId)}>
          {({ payload }) => (
            <div className="contract-container">
              {payload.data.map((contract, index) => (
                <ContractBox key={"contract_" + index} {...contract} weapon={contract.win_item} list={contract.item_list.map(item => item.item_id)} />
              ))}
            </div>
          )}
        </QueryWithCover>
      </SwitchContentRoute>
      <SwitchContentRoute path="Сражения">
        <QueryWithCover action={fetchBattles(userId)}>
          {({ payload }) => (
            <div className="upgrades-container">
              {payload.data.map((battle, index) => (
                <BattleBox key={"battle_" + index} {...battle} {...battle} />
              ))}
            </div>
          )}
        </QueryWithCover>
      </SwitchContentRoute>
      <SwitchContentRoute path="Апгрейды">
        <QueryWithCover action={fetchUpgrades(userId)}>
          {({ payload }) => (
            <div className="upgrades-container">
              {payload.data.map((upgrade, index) => (
                <UpgradeBox key={"upgrade_" + index} {...upgrade} {...upgrade} />
              ))}
            </div>
          )}
        </QueryWithCover>
      </SwitchContentRoute>
    </SwitchContent>
  )
}
