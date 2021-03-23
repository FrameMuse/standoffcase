/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { useEffect } from "react"
import { useSelector } from "react-redux"
import { TranslationJSON } from "../../app/controllers/Translation"
import Price from "../../app/helpers/Price"

function useTranslation<Trans = TranslationJSON, Selected = Trans>(selector?: (trans: Trans) => Selected): Selected {
  const translation = useSelector(state => state.translation)

  useEffect(() => {
    Price.currency = translation.currency
  }, [translation])

  return selector ? selector(translation as any) : (translation as any)
}

export default useTranslation
