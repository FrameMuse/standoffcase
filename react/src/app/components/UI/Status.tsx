/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { classWithModifiers } from "../../../resources/utils"
// SCSS
import "../../../assets/css/components/circle-status.css"

function Status({ active = false }) {
  return <span className={classWithModifiers("circle-status", active ? ["active"] : [])} />
}

export default Status
