/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { combineReducers } from "redux"
import translation from "./translation"
import user from "./user"

const reducers = {
  user,
  translation,
}

export default combineReducers(reducers)