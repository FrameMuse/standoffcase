/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import ContractBox from "../../app/components/Standoff/ContractBox";
import SwitchContent, { SwitchContentRoute } from "../../app/components/other/SwitchContent";
import MutuableQuery, { QueryPaggination } from "../../app/components/other/MutuableQuery";
import { fetchBattles, fetchUpgrades, getUserContracts, getUserInventory } from "../../app/api/actions";
import UpgradeBox from "../../app/components/Standoff/UpgradeBox";
import BattleBox from "../../app/components/Standoff/BattleBox";
import ProfileDrop from "views/profile/drop";

export default function ProfileAnotherInventory({ userId }: { userId: number }) {
  return (
    <SwitchContent menu="Предметы, Контракты, Сражения, Апгрейды">
      <SwitchContentRoute path="Предметы">
        <MutuableQuery animated action={getUserInventory(userId, "history")}>
          {({ payload }) => (
            <QueryPaggination use="items">
              <div className="weapons-container">
                {payload.items.data.map((drop, index) => (
                  <ProfileDrop {...drop} key={"weapon_" + index} />
                ))}
              </div>
            </QueryPaggination>
          )}
        </MutuableQuery>
      </SwitchContentRoute>
      <SwitchContentRoute path="Контракты">
        <MutuableQuery animated action={getUserContracts(userId)}>
          {({ payload }) => (
            <QueryPaggination>
              <div className="contract-container">
                {payload.data.map((contract, index) => (
                  <ContractBox key={"contract_" + index} {...contract} item={contract.win_item} weaponList={contract.item_list} />
                ))}
              </div>
            </QueryPaggination>
          )}
        </MutuableQuery>
      </SwitchContentRoute>
      <SwitchContentRoute path="Сражения">
        <MutuableQuery action={fetchBattles(userId)}>
          {({ payload }) => (
            <QueryPaggination>
              <div className="upgrades-container">
                {payload.data.map((battle, index) => (
                  <BattleBox key={"battle_" + index} {...battle} {...battle} />
                ))}
              </div>
            </QueryPaggination>
          )}
        </MutuableQuery>
      </SwitchContentRoute>
      <SwitchContentRoute path="Апгрейды">
        <MutuableQuery action={fetchUpgrades(userId)}>
          {({ payload }) => (
            <QueryPaggination>
              <div className="upgrades-container">
                {payload.data.map((upgrade, index) => (
                  <UpgradeBox key={"upgrade_" + index} {...upgrade} {...upgrade} />
                ))}
              </div>
            </QueryPaggination>
          )}
        </MutuableQuery>
      </SwitchContentRoute>
    </SwitchContent>
  )
}
