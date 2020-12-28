/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import React from "react";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom"
import combinedReducers from "../resources/reducers/master";
import PopupModal from "./PopupModal";
import WebStore from "../resources/stores/store";
import Header from "./header";
import Main from "./main";
// SCSS
import "../assets/scss/base.scss";
import "../assets/scss/svg.scss";

// Store
const store = WebStore.create(combinedReducers)

declare module "react-redux" {
  type DefaultReducers = ReturnType<typeof combinedReducers>
  interface DefaultRootState extends DefaultReducers {}
}

export default function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Header />
        <Main />
        {/* <Footer /> */}
        <PopupModal />
      </BrowserRouter>
    </Provider>
  )
}
