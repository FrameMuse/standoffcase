/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { useEffect, useMemo, useState } from "react";
import { Action, QueryResponse, useMutation, useQuery } from "react-fetching-library";
import { ClientAPI } from "../../app/api/client";

interface AError {
  error?: number
  // data?: any
}

function useCacheQuery<C = any, T = any>(action: Action<T, C>): QueryResponse<AError & T> & { loading: boolean, reload: Function } {
  const response = useQuery(action)
  
  // const [loading, setLoading] = useState(true)
  // const [shouldReload, setShouldReload] = useState(false)
  // const [response, setResponse] = useState<QueryResponse<T> | undefined>(ClientAPI.cache?.get(action))
  
  // useEffect(() => {
  //   console.log("renderuseCacheQuery", response);
  // }, [response])

  // function makeRequest() {
  //   // ClientAPI
  //   //   .query(action)
  //   //   .then((response) => {
  //   //     setResponse(response)
  //   //     setShouldReload(false)
  //   //     setLoading(false)
  //   //   })

  // }

  // function reload() {
  //   // if (response) {
  //     // console.trace("reloading", response, loading)
  //     // makeRequest()
  //     setShouldReload(true)
  //   // }
  // }

  // useEffect(() => makeRequest(), [])
  // useEffect(() => {   
  //   if (shouldReload) {
  //     makeRequest()
  //   }
  // }, [shouldReload])

  return useMemo(() => ({
    ...response,
    reload: response.query
  }), [response.loading])
}

export default useCacheQuery
