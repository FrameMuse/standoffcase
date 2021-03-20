/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { useCallback } from "react"
import { useDispatch } from "react-redux"

export default function useAddNotify() {
  const dispatch = useDispatch()
  const addNotify = useCallback((text: any, type?: "error") => {
    dispatch({
      type: "NOTIFY_STACK/ADD",
      payload: {
        type,
        text
      }
    })
  }, [dispatch])
  return addNotify
}
