/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { RegularObject } from "./Object";

export interface SocketAction<T extends string, P extends RegularObject> {
  type: T
  payload: P
}