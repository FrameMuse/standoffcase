/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import React from "react";
import ReactDOM from "react-dom";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom"
import { combineReducers } from "redux";
import WebStore from "./resources/stores/store";
import App from "./views/App";
import * as serviceWorker from "./serviceWorker.js"
import reducers from "./resources/reducers/master";
// Store
const store = WebStore.create(combineReducers(reducers))
// Render App
ReactDOM.render(
  <Provider store={store}>
    <BrowserRouter>
      {/* <GoogleReCaptchaProvider language="ru" scriptProps={{ async: true, defer: true }} reCaptchaKey="6LePEPwZAAAAAIYkjPG1y-sRzxVOSXpJiQz_MH41"> */}
        <App />
        {/* <Popup /> */}
      {/* </GoogleReCaptchaProvider> */}
    </BrowserRouter>
  </Provider>,
  document.getElementById("app")
)

// If you want your app to work offline and load faster, you can change
// unregister() to register() below. Note this comes with some pitfalls.
// Learn more about service workers: https://bit.ly/CRA-PWA
const serviceWorkerConfig = {
  onUpdate(registration: ServiceWorkerRegistration) {
    const waitingServiceWorker = registration.waiting

    function skipWating() {
      if (waitingServiceWorker) {
        waitingServiceWorker.addEventListener("statechange", (event: any) => {
          if (event.target.state === "activated") {
            window.location.reload()
          }
        });
        waitingServiceWorker.postMessage({ type: "SKIP_WAITING" });
      }
    }

    ReactDOM.render(
      <span className="serviceWorker-update" onClick={skipWating}>Вышло новое обновление сайта</span>,
      document.getElementById("update")
    )
  }
}
serviceWorker.register(serviceWorkerConfig);
// serviceWorker.unregister();
