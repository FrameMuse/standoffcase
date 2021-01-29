/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

export function toLocaleDateTime(date: Date | string | number) {
  const DateTime = new Date(date).toISOString().split("T")

  return DateTime[0] + " / " + DateTime[1].split(".")[0]
}
