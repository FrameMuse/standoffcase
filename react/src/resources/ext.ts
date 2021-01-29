/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { toLocaleDateTime } from "./utils/datetime"

Date.prototype.toLocaleDateTime = function () {
  return toLocaleDateTime(this)
}

String.prototype.toLocaleDateTime = function () {
  return toLocaleDateTime(this as string)
}

Number.prototype.toLocaleDateTime = function () {
  return toLocaleDateTime(this as number)
}
