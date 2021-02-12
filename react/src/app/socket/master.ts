/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { io } from "socket.io-client";
import { RegularObject, ValueOf } from "../../resources/interfaces/Object";
import { SocketCallback as SC } from "../../resources/interfaces/socket";
import WebStore from "../../resources/stores/store";
import { SocketActions as SA } from "./actions";

export class SocketIO<
  A extends keyof SA = keyof SA,
  P extends ValueOf<SA> = any,
> {
  public serving?: boolean
  private callbacksMap = new Map<A | [A, SC<any>], SC<any>>()
  private settings: RegularObject | undefined = {
    reconnectionDelay: 10,
    query: ""
  }

  public constructor(settings?: Record<string, string | number>) {
    this.settings = settings
    // this.serveSocket()
  }

  public setupQuery(params: Record<string, string | number>) {
    if (this.settings) {
      const query = Object.keys(params).map(key => key + "=" + params[key]).join(", ")
      
      this.settings.query = query
    }
  }

  public serveSocket() {
    this.serving = true

    const IO = io("https://" + window.location.hostname, this.settings);

    IO.on('standoffcase:App\\Events\\LiveEvent', ({ type, payload }: { type: A, payload: P }) => {
      if (process.env.NODE_ENV === "development") {
        console.log("%c" + type, "font-size: 1.5em; color: #009688;", payload);
      }
      if (this.callbacksMap.has(type)) {
        const callback = this.callbacksMap.get(type)

        callback?.call(type, payload)
      } else {
        if (type && payload) {
          WebStore.store.dispatch({ type, payload })
        }
      }
    });
  }

  public set<T extends A = any>(action: T, callback: SC<T>) {
    this.callbacksMap.set(action, callback);
  }
  
  public delete<T extends A = any>(action: T) {
    this.callbacksMap.delete(action);
  }

  public add<T extends A = any>(action: T, callback: SC<T>) {
    this.callbacksMap.set(action, callback);
  }

  public remove<T extends A = any>(action: T, callback: SC<T>) {
    this.callbacksMap.set(action, callback);
  }
}

function SetupSocket(settings?: Record<string, string | number>) {
  // Load socket actions
  require("./actions")

  return new SocketIO(settings)
}

export default SetupSocket 
