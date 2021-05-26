


import firebase from "firebase/app";
import "firebase/messaging";

const vapidKey = "BPE1Q2IfXV2yU_9yWHKAooW4w7qBmYBK0H_aklEQpgenq5eAsGb66ki2biPdlbUD-rbJRlvnbBzBTv6EDfdKUjc"
const firebaseConfig = {
  apiKey: "AIzaSyD4upYJ2q9saUoqEbCtPx4Dv092ADU0KmA",
  authDomain: "standoffpay-48944.firebaseapp.com",
  projectId: "standoffpay-48944",
  storageBucket: "standoffpay-48944.appspot.com",
  messagingSenderId: "611600082712",
  appId: "1:611600082712:web:7b1790ccf0653135d1a06d",
  measurementId: "G-9P0RGV7LPS"
};

try {
  firebase.initializeApp(firebaseConfig);

  if ('Notification' in window) {
    var messaging = firebase.messaging();
    // var messaging = firebase.messaging();

    // пользователь уже разрешил получение уведомлений
    // подписываем на уведомления если ещё не подписали
    if (Notification.permission === 'granted') {
      NotificationSubscribe();
    }

    // по клику, запрашиваем у пользователя разрешение на уведомления
    // и подписываем его
    // $('#subscribe').on('click', function () {
    //   subscribe();
    // });
  }
} catch (error) {

}

export function NotificationSubscribe() {
  try {
    messaging?.getToken({ vapidKey })
      .then(function (currentToken) {
        // console.log(currentToken);

        if (currentToken) {
          sendTokenToServer(currentToken);
        } else {
          // console.warn('Не удалось получить токен.');
          setTokenSentToServer(false);
        }
      })
      .catch(function (err) {
        // console.warn('При получении токена произошла ошибка.', err);
        setTokenSentToServer(false);
      });
  } catch (error) {

  }
}

// отправка ID на сервер
function sendTokenToServer(currentToken) {
  if (!isTokenSentToServer(currentToken)) {
    // console.log('Отправка токена на сервер...');

    // var url = ""; // адрес скрипта на сервере который сохраняет ID устройства


    setTokenSentToServer(currentToken);
  } else {
    // console.log('Токен уже отправлен на сервер.');
  }
}

// используем localStorage для отметки того,
// что пользователь уже подписался на уведомления
function isTokenSentToServer(currentToken) {
  return window.localStorage.getItem('sentFirebaseMessagingToken') == currentToken;
}

function setTokenSentToServer(currentToken) {
  window.localStorage.setItem(
    'sentFirebaseMessagingToken',
    currentToken ? currentToken : ''
  );
}
