/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { useSelector } from "react-redux";
import { classWithModifiers } from "../../../resources/utils";
import Button from "../UI/Button";
import Input from "../UI/Input";
// SCSS
import "../../../assets/scss/components/chat-box.scss"

export default function ChatBox() {
  const user = useSelector(state => state.user)
  return (
    <div className="chat-box">
      <div className="chat-box__field">
        <ChatBoxMessage 
          isOwner={false}
          message="Я закинул 1 000 рублей и нихера не выбил верните мои деньги!"
          datetime="27.10.2020 в 15:10 МСК"
          authorImage={user.photo} />
        <ChatBoxMessage 
          isOwner={true}
          message="Ожидайте. Ваша проблема рассматривается модерацией сайта"
          datetime="27.10.2020 в 15:10 МСК"
          authorImage={user.photo} />
      </div>
      <div className="chat-box-send">
        <Input width="100%" className="chat-box-send__message" placeholder="Ваше сообщение..." />
        <Button color="green" padding="1.5em 3.5em">Отправить</Button>
      </div>
    </div>
  )
}

export interface ChatBoxMessageProps {
  authorImage: string
  datetime: string
  isOwner: boolean
  message: string
}

function ChatBoxMessage(props: ChatBoxMessageProps) {
  const modifiers: string[] = []

  if (props.isOwner) {
    modifiers.push("owner")
  }

  return (
    <div className={classWithModifiers("chat-box-message", modifiers)}>
      <img src={props.authorImage} alt="participant's avatar" className="chat-box-message__author-avatar" />
      <div className="chat-box-message__message">
        <p className="chat-box-message__text">{props.message}</p>
        <span className="chat-box-message__datetime">{props.datetime}</span>
      </div>
    </div>
  )
}
