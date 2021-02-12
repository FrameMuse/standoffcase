/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import ClientSocket from "./socket/ClientSocket"

import { getUserInfo } from "./api/actions"
import { updateUserInfo } from "../resources/reducers/user"
// import { ClientAPI } from "./api/client"
import QueryWithCover from "./components/other/QueryWithCover"
import WebStore from "../resources/stores/store"
import { User } from "../resources/interfaces/user"

export default function Preload({ children }: { children: any }) {
  const dispatch = WebStore.store.dispatch

  function Setup(payload: User) {
    dispatch(updateUserInfo(payload))
    // Socket
    ClientSocket.setupQuery({ userId: payload.id })
    ClientSocket.serveSocket()
  }

  return (
    <QueryWithCover action={getUserInfo}>
      {function ({ payload }) {
        // console.log('====================================');
        // console.trace(123, payload);
        // console.log('====================================');
        if (!ClientSocket.serving) {
          Setup(payload)
        }
        return children
      }}
    </QueryWithCover>
  )
}
