/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { addNotify } from "resources/reducers/errors-stack"
import WebStore from "../../resources/stores/store"
import { fetchBonusActivation, postSellItem } from "../api/actions"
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
    const response = await ClientAPI.query(postSellItem(ids, "ids"))
    if (response.error) return response

    WebStore.store.dispatch({
      type: "LOCAL_INVENTORY_UPDATE",
      payload: response.payload
    })

    WebStore.store.dispatch({ // TODO: Make it work
      type: "CONTRACT/REMOVE",
      payload: ids
    })

    WebStore.store.dispatch(addNotify("weaponSold", "success"))

    return response
  }

  /**
   * 
   * Post a SellAllDrops request and then dispatch payload to inventory
   */
  public static async sellAll() {
    const response = await ClientAPI.query(postSellItem(null, "all"))
    if (response.error) return response

    WebStore.store.dispatch({
      type: "LOCAL_INVENTORY_UPDATE",
      payload: []
    })

    WebStore.store.dispatch({
      type: "CONTRACT/CLEAR"
    })

    WebStore.store.dispatch(addNotify("allWeaponsSold", "success"))
    return response
  }

  public static async activateBonus(item_id: number) {
    const response = await ClientAPI.query(fetchBonusActivation(item_id))
    if (response.error) return response

    WebStore.store.dispatch(addNotify("bonusUsed", "success"))

    return response
  }
}

export default Standoff
