/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// SCCS
import '../../../assets/scss/components/lang-selector.scss'
// STAFF
import { useDispatch } from 'react-redux'
import Translation from '../../controllers/Translation'
import useTranslation from '../../../resources/hooks/useTranslation'
import { RegularObject } from '../../../resources/interfaces/Object'
import { updateLang } from '../../../resources/reducers/translation'
import { useState } from 'react'
import { classWithModifiers } from '../../../resources/utils'

function LangSelector() {
  const dispatch = useDispatch()
  const translation = useTranslation()

  const [show, setShow] = useState(false)

  const langs = Translation.settings.langs as RegularObject
  const setLang = (lang: string) => dispatch(updateLang(lang))

  return (
    <div className="lang-selector" onClick={() => setShow(!show)}>
      <img src={getFlag(translation.langCode)} alt={translation.langCode + " flag"} className="lang-selector__flag" />
      <span className="lang-selector__current">{translation.langCode}</span>
      <div className={classWithModifiers("lang-selector__menu", [show ? "active" : null])}>
        {Object.keys(langs).map(lang => (
          <div className="lang-selector__option" onClick={() => setLang(lang)} key={"lang_" + lang}>
            <span className="lang-selector__lang">{langs[lang]}</span>
            <img src={getFlag(lang)} alt={lang + " flag"} className="lang-selector__flag" />
          </div>
        ))}
      </div>
    </div>
  )
}

function getFlag(name: string, ext = ".png") {
  const path = "/assets/images/icons/"
  const flag = path + name.toLowerCase() + ext

  return flag
}

export default LangSelector
