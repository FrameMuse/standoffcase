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
import WebStore from "../resources/stores/store";
import Enhancments from "./Enhancments";
import { ClientContextProvider } from "react-fetching-library";
import { ClientAPI } from "./api/client";
import Preload from "./Preload";
import Loader from "./components/other/Loader";
import MiniWheel from "./components/other/MiniWheel";
import ErrorsStack from "./components/other/ErrorsStack";
import BrowserHistory from "../resources/stores/BrowserHistory";
import BonusCaseNotify from "./components/UI/BonusCaseNotify";
import PopupNotification from "./components/popup/PopupNotification";

const Header = React.lazy(() => import("../views/header"))
const Router = React.lazy(() => import("./Router"))
const Footer = React.lazy(() => import("../views/footer"))
const PopupProvider = React.lazy(() => import("./components/popup/PopupProvider"))

// ------ Safari audio fix
function unlockAudio() {
  const sound1 = new Audio();

  sound1.play();
  sound1.pause();
  sound1.currentTime = 0;

  document.body.removeEventListener('keydown', unlockAudio)
  document.body.removeEventListener('mousedown', unlockAudio)
  document.body.removeEventListener('touchstart', unlockAudio)
}

document.body.addEventListener('keydown', unlockAudio);
document.body.addEventListener('mousedown', unlockAudio);
document.body.addEventListener('touchstart', unlockAudio);
// ------ Safari audio fix
export default function App() {
  return (
    <StrictMode>
      <ClientContextProvider client={ClientAPI}>
        <Preload>
          <Provider store={WebStore.store}>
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
      <BonusCaseNotify />
      <PopupNotification />
      <PopupProvider />
      <ErrorsStack />
    </Suspense>
  )
}
