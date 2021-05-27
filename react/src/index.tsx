/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// SCSS
import "./assets/css/base.css";
import "./assets/css/svg.css";
import "./assets/css/icons.css";
import "./assets/css/components/button.css";
import "./assets/css/components/weapon.css";
import "./assets/css/views/cases-lists.css";

import ReactDOM from "react-dom";
import App from "./app/Master";
import * as serviceWorker from "./serviceWorkerRegistration"
// Smooth Scroll enabling for IOS
import smoothscroll from 'smoothscroll-polyfill';
// kick off the polyfill!
smoothscroll.polyfill();
// Render App
ReactDOM.render(<App />, document.getElementById("app"))
// If you want your app to work offline and load faster, you can change
// unregister() to register() below. Note this comes with some pitfalls.
// Learn more about service workers: https://bit.ly/CRA-PWA
// const serviceWorkerConfig = {
//   onUpdate(registration: ServiceWorkerRegistration) {
//     const waitingServiceWorker = registration.waiting

//     function skipWating() {
//       if (waitingServiceWorker) {
//         waitingServiceWorker.addEventListener("statechange", (event: any) => {
//           if (event.target.state === "activated") {
//             window.location.reload()
//           }
//         });
//         waitingServiceWorker.postMessage({ type: "SKIP_WAITING" });
//       }
//     }

//     ReactDOM.render(
//       <span className="serviceWorker-update" onClick={skipWating}>Вышло новое обновление сайта</span>,
//       document.getElementById("update")
//     )
//   },
//   onWaiting(registration: ServiceWorkerRegistration) {
//     this.onUpdate(registration)
//   }
// }
// serviceWorker.register(serviceWorkerConfig);
// serviceWorker.unregister();

serviceWorker.register()
require("./serviceWorker-firebase")
