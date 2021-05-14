/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// IMAGES
import renderedDudePNG from "assets/images/rendered-dude.png"
// STAFF
import "assets/scss/popups/auth.scss"
import Button from "app/components/UI/Button";
import { PopupArticle, PopupDefaultLayout } from "../PopupProvider";
import { classWithModifiers } from "resources/utils";
import { Link } from "react-router-dom";

export default function AuthPopup() {

  return (
    <PopupDefaultLayout rowGap="2em">
      <img src={renderedDudePNG} alt="dude" className="auth-dude" />
      <PopupArticle title="Авторизация">
        Пожалуйста авторизуйтесь удобным для вас способом:
      </PopupArticle>
      <div className="auth-buttons">
        <AuthButton type="vk">ВКонтакте</AuthButton>
        <AuthButton type="fb">Facebook</AuthButton>
        <AuthButton type="tw">Twitch</AuthButton>
        <AuthButton type="yt">YouTube</AuthButton>
      </div>
      <p className="auth-text">
        Авторизируясь, вы подтверждаете <Link to="/terms-contacts">пользовательское соглашение</Link>
      </p>
    </PopupDefaultLayout>
  )
}

function AuthButton<K = "vk" | "fb" | "tw" | "yt">({ type, children }: { type: K & string, children: any }) {
  function commitAuth(key: K) {
    if (!process.env.REACT_APP_SITE_AUTH_URL) {
      throw "Auth analed"
    }
    const link = `${process.env.REACT_APP_SITE_AUTH_URL}/${key}`
    // @ts-expect-error
    window.location = link
  }
  return (
    <Button className={classWithModifiers("auth-buttons__button", [type])} onClick={() => commitAuth(type)}>{children}</Button>
  )
}
