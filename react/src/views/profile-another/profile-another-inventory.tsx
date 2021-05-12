/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import ContractBox from "../../app/components/Standoff/ContractBox";
import SwitchContent, { SwitchContentRoute } from "../../app/components/other/SwitchContent";
import MutuableQuery from "../../app/components/other/MutuableQuery";
import { fetchBattles, fetchUpgrades, getUserContracts, getUserInventory } from "../../app/api/actions";
import WeaponList from "../../app/components/Standoff/WeaponList";
import UpgradeBox from "../../app/components/Standoff/UpgradeBox";
import BattleBox from "../../app/components/Standoff/BattleBox";
import ProfileDrop from "views/profile/drop";

export default function ProfileAnotherInventory({ userId }: { userId: number }) {
  return (
    <SwitchContent menu="Предметы, Контракты, Сражения, Апгрейды">
      <SwitchContentRoute path="Предметы">
        <MutuableQuery animated requireAuth action={getUserInventory(userId, "history")}>
          {({ payload }) => (
            <div className="weapons-container">
              {payload.items.data.map((drop, index) => (
                <ProfileDrop {...drop} key={"weapon_" + index} />
              ))}
            </div>
          )}
        </MutuableQuery>
      </SwitchContentRoute>
      <SwitchContentRoute path="Контракты">
        <MutuableQuery animated requireAuth action={getUserContracts(userId)}>
          {({ payload }) => (
            <div className="contract-container">
              {payload.data.map((contract, index) => (
                <ContractBox key={"contract_" + index} {...contract} item={contract.win_item} weaponList={contract.item_list} />
              ))}
            </div>
          )}
        </MutuableQuery>
      </SwitchContentRoute>
      <SwitchContentRoute path="Сражения">
        <MutuableQuery requireAuth action={fetchBattles(userId)}>
          {({ payload }) => (
            <div className="upgrades-container">
              {payload.data.map((battle, index) => (
                <BattleBox key={"battle_" + index} {...battle} {...battle} />
              ))}
            </div>
          )}
        </MutuableQuery>
      </SwitchContentRoute>
      <SwitchContentRoute path="Апгрейды">
        <MutuableQuery requireAuth action={fetchUpgrades(userId)}>
          {({ payload }) => (
            <div className="upgrades-container">
              {payload.data.map((upgrade, index) => (
                <UpgradeBox key={"upgrade_" + index} {...upgrade} {...upgrade} />
              ))}
            </div>
          )}
        </MutuableQuery>
      </SwitchContentRoute>
    </SwitchContent>
  )
}
