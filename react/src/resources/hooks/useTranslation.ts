/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { useSelector } from "react-redux"
import Price from "../../app/helpers/Price"

function useTranslation() {
  const translation = useSelector(state => state.translation)

  Price.currency = translation.currency

  return translation
}

export default useTranslation
