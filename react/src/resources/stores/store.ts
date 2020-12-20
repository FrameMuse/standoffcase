/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// Import
import { createStore, applyMiddleware, compose, combineReducers, Store, ReducersMapObject, Reducer } from 'redux'
import thunk from 'redux-thunk'
// Compositing

class WebStore {
  private static store = {} as Store
  private static asyncReducers = {} as ReducersMapObject

  public static create(reducer: Reducer<any, any>) {
    WebStore.store = createStore(
      reducer,
      compose(applyMiddleware(...[thunk]))
    )

    return WebStore.store
  }
  public static injectReducers(asyncReducers: ReducersMapObject) {
    WebStore.asyncReducers = {
      ...WebStore.asyncReducers,
      ...asyncReducers
    }
    WebStore.store.replaceReducer(WebStore.joinReducers(WebStore.asyncReducers))
  }
  private static joinReducers(reducers: ReducersMapObject) {
    return combineReducers({
      ...WebStore.asyncReducers,
      ...reducers
    })
  }
}

export default WebStore
