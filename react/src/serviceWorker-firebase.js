


import firebase from "firebase/app";
import "firebase/messaging";

const vapidKey = "BL_41QJUDyYxor3pF292WKqJLVRAHiiELzaQpiC4z8U0EtN4TFlJeqBuFRWWfKPRsyTatCnyXNGbawOOOlNiLf8"
const firebaseConfig = {
  apiKey: "AIzaSyBFC5eMJpyJ1m-BC6kv0y_Pzlw4gI-PkAk",
  authDomain: "standoffcase.firebaseapp.com",
  projectId: "standoffcase",
  storageBucket: "standoffcase.appspot.com",
  messagingSenderId: "312263881871",
  appId: "1:312263881871:web:00954d9795ed9b0d03acfa",
  measurementId: "G-QF5HDG80VS"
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
