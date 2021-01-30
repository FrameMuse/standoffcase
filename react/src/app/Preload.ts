/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import ClientSocket from "./socket/ClientSocket"

import { useDispatch } from "react-redux"
import { getUserInfo } from "./api/actions"
import { updateUserInfo } from "../resources/reducers/user"
import { ClientAPI } from "./api/client"
import useCacheQuery from "../resources/hooks/useCacheQuery"
import { useEffect } from "react"

export default function Preload() {
  const dispatch = useDispatch()
  const { error, payload } = useCacheQuery(getUserInfo)

  useEffect(() => {
    if (!error && payload) {
      dispatch(updateUserInfo(payload))
      // Socket
      ClientSocket.setupQuery({
        userId: payload.id
      })

      ClientSocket.serveSocket()
    }
  }, [error, payload])


  // NULL
  return null
}
