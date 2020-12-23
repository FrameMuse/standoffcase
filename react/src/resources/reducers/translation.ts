/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import Translation from "../../app/controllers/Translation"

export const UPDATE_LANG = 'LANG/UPDATE'

export default (state = Translation.get(), { type = "", payload = {} as { lang: string } }) => {
  switch (type) {

    case UPDATE_LANG:
      return Translation.ResolveAndSave(payload.lang)

    default:
      return state
  }
}

export const updateLang = (lang: string) => ({
  type: UPDATE_LANG,
  payload: {
    lang
  }
})

