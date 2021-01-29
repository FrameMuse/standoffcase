/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { io } from "socket.io-client";
import { RegularObject } from "../../resources/interfaces/Object";
import WebStore from "../../resources/stores/store";
import { SocketActions } from "./actions";

export class SocketIO<SA extends SocketActions = SocketActions, C extends Function = (type: string, payload: SA["payload"]) => void, A = SA["type"]> {
  private callbacksMap = new Map<A | [A, C], C>()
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
    const IO = io("https://" + window.location.hostname, this.settings);

    IO.on('standoffcase:App\\Events\\LiveEvent', ({ type, payload }: { type: A, payload: SA["payload"] }) => {
      if (process.env.NODE_ENV === "development") {
        console.log("%c" + type, "font-size: 1.5em; color: #009688;", payload);
      }
      if (this.callbacksMap.has(type)) {
        const callback = this.callbacksMap.get(type)

        callback?.call(null, type, payload)
      } else {
        if (type && payload) {
          console.log(666,type, payload);
          
          WebStore.store.dispatch({ type, payload })
        }
      }
    });
  }

  public set(action: A, callback: C) {
    this.callbacksMap.set(action, callback);
  }

  public add(action: A, callback: C) {
    this.callbacksMap.set([action, callback], callback);
  }

  public delete(action: A, callback: C) {
    this.callbacksMap.delete([action, callback]);
  }
}

function SetupSocket(settings?: Record<string, string | number>) {
  // Load socket actions
  require("./actions")

  return new SocketIO(settings)
}

export default SetupSocket 
