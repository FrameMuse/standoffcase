/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import ContractBox from "../../app/components/Standoff/ContractBox";
import Weapon from "../../app/components/Standoff/Weapon";
import SwitchContent, { SwitchContentRoute } from "../../app/components/other/SwitchContent";
import { WeaponProps } from "../../resources/interfaces/weapon";
import QueryWithCover from "../../app/components/other/QueryWithCover";
import { getUserContracts } from "../../app/api/actions";

export default function ProfileBranch({ userId }: { userId: number }) {
  return (
    <SwitchContent menu="Предметы, Контракты, Сражения, Апгрейды">
      <SwitchContentRoute path="Предметы">
        123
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
    </SwitchContent>
  )
}
