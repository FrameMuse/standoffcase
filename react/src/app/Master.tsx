/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// SCSS
import "../assets/scss/base.scss";
import "../assets/scss/svg.scss";
import "../assets/scss/icons.scss";
// STAFF
import React, { StrictMode, Suspense } from "react";
import { Provider } from "react-redux";
import { Router as BrowserRouter } from "react-router-dom"
import combinedReducers from "../resources/reducers/master";
import WebStore from "../resources/stores/store";
import Enhancments from "./Enhancments";
import { ClientContextProvider } from "react-fetching-library";
import { ClientAPI } from "./api/client";
import Preload from "./Preload";
import Loader from "./components/other/Loader";
import MiniWheel from "./components/other/MiniWheel";
import ErrorsStack from "./components/other/ErrorsStack";
import BrowserHistory from "../resources/stores/BrowserHistory";
import PopupProvider from "./components/popup/PopupProvider";

const Header = React.lazy(() => import("../views/header"))
const Router = React.lazy(() => import("./Router"))
const Footer = React.lazy(() => import("../views/footer"))
// const Preload = React.lazy(() => import("./Preload"))
const PopupModal = React.lazy(() => import("./components/popup/PopupProvider"))

// Store
const store = WebStore.create(combinedReducers)

declare module "react-redux" {
  type DefaultReducers = ReturnType<typeof combinedReducers>
  interface DefaultRootState extends DefaultReducers {}
}

export default function App() {
  return (
    <StrictMode>
      <ClientContextProvider client={ClientAPI}>
        <Preload>
          <Provider store={store}>
            <BrowserRouter history={BrowserHistory}>
              <Enhancments />
              <StandoffCase />
            </BrowserRouter>
          </Provider>
        </Preload>
      </ClientContextProvider>
    </StrictMode>
  )
}

function StandoffCase() {
  return (
    <Suspense fallback={<Loader />}>
      <Header />
      <main>
        <Router lazy loginByPassword="Пенисы на дороге не валяются" />
      </main>
      <Footer />
      <MiniWheel />
      <PopupProvider />
      <ErrorsStack />
    </Suspense>
  )
}
