/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { SocketAction } from "../../resources/interfaces/socket";
import { User } from "../../resources/interfaces/user";
import WebStore from "../../resources/stores/store";
import { stat } from "../../views/footer/Statistics";
import ClientSocket from "./ClientSocket";

export type SocketActions = 
  SocketAction<"USER_INFO_UPDATE", User> |
  SocketAction<"STATISTIC_UPDATE", Record<stat, number>>

// ClientSocket.set("USER_INFO_UPDATE", (type) => {
//   // WebStore.store.dispatch("USER_INFO_UPDATE")
// })
