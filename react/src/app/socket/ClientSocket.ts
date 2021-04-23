/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import SocketIO from "./master";
import { Person, User } from "../../resources/interfaces/user";
import { WeaponDropProps, WeaponItemProps } from "../../resources/interfaces/weapon";
import { BattleJoin } from "../../views/battle/battle";
import { stat } from "../../views/footer/Statistics";
import { LiveFeedElementProps } from "views/header/live_feed";

export default new SocketIO({
  reconnectionDelay: 10
})

export interface SocketActions {
  LIVE: LiveFeedElementProps[],
  USER_INFO_UPDATE: User,
  STATISTIC_UPDATE: Record<stat, number>,
  BATTLES_JOIN: BattleJoin
}

// Load socket actions
require("./actions")
