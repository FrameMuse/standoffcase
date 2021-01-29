/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { useEffect, useState } from "react";
import { Action, QueryResponse } from "react-fetching-library";
import { ClientAPI } from "../../app/api/client";

function useCacheQuery<C = any, T = any>(action: Action<T, C>): QueryResponse<T> & { loading: boolean } {
  const [loading, setLoading] = useState(true)
  const CachedResponse = ClientAPI.cache?.get(action)

  useEffect(() => {
    if (!loading && CachedResponse) return

    ClientAPI
      .query(action)
      .then(response => {
        setLoading(false)
        ClientAPI.cache?.add(action, response)
      })
  }, [action, loading, CachedResponse])

  // Return cache if have
  if (CachedResponse) {
    return {
      ...CachedResponse,
      loading
    }
  }
  // Default return
  return { error: true, loading }
}

export default useCacheQuery
