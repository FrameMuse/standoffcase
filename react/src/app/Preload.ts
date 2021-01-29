/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import ClientSocket from "./socket/ClientSocket"

import { useDispatch } from "react-redux"
import { getUserInfo } from "./api/actions"
import { updateUserInfo } from "../resources/reducers/user"
import { ClientAPI } from "./api/client"

export default function Preload() {
  const dispatch = useDispatch()
  
  ClientAPI
    .query(getUserInfo)
    .then(result => {
      if (result.error) {
        throw result.errorObject
      } else {
        if (result.payload) {
          dispatch(updateUserInfo(result.payload))
          // Socket
          ClientSocket.setupQuery({
            userId: result.payload.id
          })

          ClientSocket.serveSocket()
        }
      }
    })

  // NULL
  return null
}
