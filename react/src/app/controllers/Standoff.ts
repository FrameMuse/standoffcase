/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { WeaponDropProps } from "resources/interfaces/weapon"
import { addNotify } from "resources/reducers/errors-stack"
import WebStore from "../../resources/stores/store"
import { fetchBonusActivation, fetchWithdrawCancel, postSellItem } from "../api/actions"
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
  public static async sell(...drops: WeaponDropProps[]) {
    const ids = drops.map(drop => drop.id)
    const response = await ClientAPI.query(postSellItem(ids, "ids"))

    if (response.error) return response

    WebStore.store.dispatch({
      type: "LOCAL_INVENTORY_UPDATE",
      payload: response.payload
    })

    WebStore.store.dispatch({
      type: "CONTRACT/REMOVE",
      payload: ids
    })

    drops.forEach(drop => {
      WebStore.store.dispatch(
        addNotify("weaponSold", "success", drop.item.price.toPrice())
      )
    })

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

  public static async cancelWithdraw(drop_id: number) {
    const response = await ClientAPI.query(fetchWithdrawCancel(drop_id))
    if (response.error) return response

    WebStore.store.dispatch({
      type: "LOCAL_INVENTORY_UPDATE",
      payload: []
    })

    WebStore.store.dispatch(addNotify("withdrawCancelled", "success"))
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
