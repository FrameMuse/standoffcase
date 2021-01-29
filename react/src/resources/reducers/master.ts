/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { combineReducers } from "redux"
import upgrade from "./upgrade"
import statistics from "./statistics"
import translation from "./translation"
import user from "./user"
import viewport from "./viewport"

const reducers = {
  user,
  translation,
  viewport,
  statistics,
  upgrade,
}

export default combineReducers(reducers)