/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { addNotify } from "resources/reducers/errors-stack"
import WebStore from "resources/stores/store"

export type SoundName = "cases" | "contract" | "getItem" | "roulette" | "wheelItem" | "notice" | "upgrade" | "rouletteBattle" | "getItemBattle"

export class AudioTools {
  private static options = {
    volume: 0.25 as (0 | 1)
  }

  public static set volume(value: 0 | 1) {
    this.options.volume = value
  }

  public static get volume() {
    return this.options.volume
  }
}

class SoundController extends AudioTools {
  private static soundExt = ".mp3"
  private static pathname = "/assets/sounds/"
  private static soundsRef = new Map<SoundName, HTMLAudioElement>()

  private static getSoundPath(name: SoundName) {
    return this.pathname + name + this.soundExt
  }

  private static getSoundRef(name: SoundName, forceCreate?: boolean) {
    if (!this.soundsRef.has(name) || forceCreate) {
      this.createSoundRef(name)
    }

    return this.soundsRef.get(name)
  }

  private static createSoundRef(name: SoundName) {
    const soundPath = this.getSoundPath(name)
    const soundRef = new Audio(soundPath)
    // // Safari fix
    // soundRef.src = soundPath
    this.soundsRef.set(name, soundRef)
  }

  public static play(name: SoundName, canBeInterupted?: boolean) {
    const soundRef = this.getSoundRef(name, canBeInterupted)

    if (!soundRef) {
      throw new Error("Couldn't create audio element");
    }
    if (!soundRef.canPlayType("audio/mp3")) {
      throw new Error("Can't play this audio type");
    }

    try {
      soundRef.onsecuritypolicyviolation = () => {
        throw new Error("Security Policy Violation - SPV")
      }

      const promise = soundRef.play()

      promise
        .catch(() => {
          WebStore.store.dispatch(addNotify("audioNotAllowed", "error"))
          soundRef.src = this.getSoundPath(name)
          soundRef.play().catch(() => { })
        })

      return promise
    } catch (error) {

    }
  }

  public static pause(name: SoundName) {
    const soundRef = this.getSoundRef(name)

    soundRef?.pause()
  }
}

export default SoundController
