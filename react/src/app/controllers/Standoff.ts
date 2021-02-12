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
   * Post a sell request and then dispatch payload to inventory
   * @param arg1 id or ids
   */
  public static async sell(arg1: number | number[]) {
    const { error, payload } = await ClientAPI.query(postSellItem(typeof arg1 === "number" ? [arg1] : arg1, "ids"))
    if (!error && payload) {
      WebStore.store.dispatch({
        type: "LOCAL_INVENTORY_UPDATE",
        payload
      })
    }
    return payload
  }

  /**
   * 
   * Post a sell all weapons request and then dispatch payload to inventory
   */
  public static async sellAllWeapons() {
    const { error, payload } = await ClientAPI.query(postSellItem(null, "all"))
    if (!error && payload) {
      WebStore.store.dispatch({
        type: "LOCAL_INVENTORY_UPDATE",
        payload: []
      })
    }
    return payload
  }
}

export default Standoff
