/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { useSelector } from "react-redux"

function useTranslation() {
  const translation = useSelector(state => state.translation)

  return translation
}

export default useTranslation
