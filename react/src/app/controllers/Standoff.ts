/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import WebStore from "../../resources/stores/store"
import { postSellItem } from "../api/actions"
import { ClientAPI } from "../api/client"

/**
 * Standoff controller
 */
class Standoff {
  /**
   * 
   * Post a SellRequest and then dispatch payload to inventory
   * @param arg1 id or ids
   */
  public static async sell(arg1: number | number[]) {
    const ids = typeof arg1 === "number" ? [arg1] : arg1
    const { error, payload } = await ClientAPI.query(postSellItem(ids, "ids"))

    if (!error && payload) {
      WebStore.store.dispatch({
        type: "LOCAL_INVENTORY_UPDATE",
        payload
      })

      WebStore.store.dispatch({ // TODO: Make it work
        type: "CONTRACT/REMOVE",
        payload: ids
      })
    }

    return payload
  }

  /**
   * 
   * Post a SellAllDrops request and then dispatch payload to inventory
   */
  public static async sellAll() {
    const { error, payload } = await ClientAPI.query(postSellItem(null, "all"))
    if (!error && payload) {
      WebStore.store.dispatch({
        type: "LOCAL_INVENTORY_UPDATE",
        payload: []
      })

      WebStore.store.dispatch({
        type: "CONTRACT/CLEAR"
      })
    }
    return payload
  }
}

export default Standoff
