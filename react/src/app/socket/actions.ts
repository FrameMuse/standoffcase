/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { User } from "../../resources/interfaces/user";
import { WeaponItemProps } from "../../resources/interfaces/weapon";
import { BattleJoin } from "../../views/battle/battle";
import { stat } from "../../views/footer/Statistics";

export interface SocketActions {
  LIVE: WeaponItemProps[],
  USER_INFO_UPDATE: User,
  STATISTIC_UPDATE: Record<stat, number>,
  BATTLES_JOIN: BattleJoin
}

// ClientSocket.set("USER_INFO_UPDATE", (type) => {
//   // WebStore.store.dispatch("USER_INFO_UPDATE")
// })
