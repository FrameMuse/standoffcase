/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import React, { StrictMode, Suspense } from "react";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom"
import combinedReducers from "../resources/reducers/master";
import WebStore from "../resources/stores/store";
import Enhancments from "./Enhancments";
import { ClientContextProvider } from "react-fetching-library";
// SCSS
import "../assets/scss/base.scss";
import "../assets/scss/svg.scss";
import "../assets/scss/icons.scss";
import { ClientAPI } from "./api/client";

const Header = React.lazy(() => import("../views/header"))
const Router = React.lazy(() => import("./Router"))
const Footer = React.lazy(() => import("../views/footer"))
const Preload = React.lazy(() => import("./Preload"))
const PopupModal = React.lazy(() => import("../views/PopupModal"))

// Store
const store = WebStore.create(combinedReducers)

declare module "react-redux" {
  type DefaultReducers = ReturnType<typeof combinedReducers>
  interface DefaultRootState extends DefaultReducers {}
}

export default function App() {
  return (
    <StrictMode>
      <Suspense fallback>
        <Provider store={store}>
          <BrowserRouter>
            <Enhancments />
            <Preload />
            <ClientContextProvider client={ClientAPI}>
              <Header />
              <Suspense fallback="penis">
                <Router loginByPassword="Пенисы на дороге не валяются" /> 
              </Suspense>
              <Footer />
              <PopupModal />
            </ClientContextProvider>
          </BrowserRouter>
        </Provider>
      </Suspense>
    </StrictMode>
  )
}
