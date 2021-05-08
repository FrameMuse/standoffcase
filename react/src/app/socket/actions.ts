/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import WebStore from "resources/stores/store";
import { delay } from "resources/utils";
import { TicketContext } from "views/support/TicketFactory";
import ClientSocket, { SocketActions } from "./ClientSocket";

const { dispatch } = WebStore.store

async function dispatchLazyLiveEvent(payload: SocketActions["LIVE"], timeDelay: number) {
  if (timeDelay > 0) {
    await delay(timeDelay)
  }

  dispatch({
    type: "LIVE",
    payload
  })
}

function dispatchLiveEvent(payload: SocketActions["LIVE"]) {
  dispatch({
    type: "LIVE",
    payload
  })
}

const TIME_DIFF_THRESHOLD = 200 // 200ms
function LiveMiddleWare(ItemList: SocketActions["LIVE"]) {
  const itemsShouldAwait: SocketActions["LIVE"] = []

  for (const item in ItemList) {
    const element = ItemList[item];

    if (element.fast) {
      dispatchLiveEvent([element])
      continue
    }

    const created_at = new Date(element.created_at)
    const delayedUntill = created_at.getTime() + (15 * 1000) // For 15 seconds
    const timeDiff = delayedUntill - Date.now()

    // Qualing time
    element.created_at = new Date(delayedUntill)

    if (timeDiff >= TIME_DIFF_THRESHOLD) {
      dispatchLazyLiveEvent([element], timeDiff)
      continue
    }

    itemsShouldAwait.push(element)
  }

  dispatchLazyLiveEvent(itemsShouldAwait, TIME_DIFF_THRESHOLD)
}

ClientSocket.set("LIVE", (payload) => {
  LiveMiddleWare(payload)
})
