/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import TranslationSettings from "../../assets/lang/settings.json"
import _lang from "../../assets/lang/ru.json" // Must be used as a type

// type TranslationJSON = {
//   lang: string,
//   langCode: Uppercase<string>
// }

export type TranslationJSON = typeof _lang

class Translation {
  private static cache = new Map()
  public static readonly settings = TranslationSettings

  private static set lang(lang: string) {
    localStorage.setItem("lang", lang)
  }
  private static get lang() {
    return localStorage.getItem("lang") || Translation.settings.default
  }

  private static require(lang: Lowercase<string>): TranslationJSON {
    if (Translation.settings.activeLangs.includes(lang)) {
      try {
        return require("../../assets/lang/" + lang + ".json")
      } catch (error) {
        throw new Error("TranslationError: cannot require lang file: " + error.message)
      }
    } else {
      throw new Error("TranslationError: lang is not presented in settings.json")
    }
  }
  
  public static get() {
    // Resolve currrent language, save and return
    return Translation.ResolveAndSave(Translation.lang)
  }

  public static getLang() {
    return this.lang
  }

  public static ResolveAndSave(lang: Lowercase<string>): TranslationJSON {
    // If has not cache
    if (!Translation.cache.has(lang)) {
      // Save language
      Translation.lang = lang
      // Require lang, cache it
      Translation.cache.set(lang, Translation.require(lang))
    }
    // Return from cache
    return Translation.cache.get(lang)
  }
}

export default Translation
