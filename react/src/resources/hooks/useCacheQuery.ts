/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { ErrorObject } from "app/components/other/Error";
import { useMemo } from "react";
import { Action, QueryResponse, useQuery } from "react-fetching-library";

function useCacheQuery<C = any, T = any>(action: Action<T, C>): QueryResponse<{ error?: ErrorObject } & T> & { loading: boolean, reload: Function } {
  const response = useQuery(action)
  return useMemo(() => ({
    ...response,
    reload: response.query
  }), [response.loading])
}

export default useCacheQuery
