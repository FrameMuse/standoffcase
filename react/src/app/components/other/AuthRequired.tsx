/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import Popup from 'app/controllers/Popup'
import { useSelector } from 'react-redux'
import AuthPopup from '../popup/common/AuthPopup'
import Button from '../UI/Button'

export default function AuthRequired(props: { padding?: string; children?: any; onlyButton?: boolean }) {
  const userAuthed = useSelector(state => state.user.authed)
  const auth = () => Popup.open(AuthPopup)

  if (userAuthed) {
    return props.children || null
  }

  if (props.onlyButton) {
    return (
      <Button color="yellow" padding={props.padding} onClick={auth}>Авторизоваться</Button>
    )
  }

  return (
    <div className="error">
      <div className="error__title">Недоступно!</div>
      <p className="error__desc">Секция недоступна, потому Вы не авторизованы.</p>
      <Button color="yellow" onClick={auth}>Авторизоваться</Button>
    </div>
  )
}
