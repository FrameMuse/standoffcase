/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { useEffect } from "react"
import { useSelector } from "react-redux"
import { TranslationJSON } from "../../app/controllers/Translation"
import Price from "../../app/helpers/Price"

function useTranslation<Selected extends object = TranslationJSON>(selector?: (trans: TranslationJSON) => Selected): Partial<Selected> {
  const translation = useSelector(state => state.translation)

  useEffect(() => {
    Price.currency = translation.currency
  }, [translation])

  if (selector) {
    return selector(translation) || {}
  }

  // @ts-expect-error
  return translation
}

export default useTranslation
