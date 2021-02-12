/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { Article } from '../../app/components/formatting/article';
import Input from '../../app/components/UI/Input';
import Textarea from '../../app/components/formatting/textarea';
import ButtonTool from '../../app/components/UI/ButtonTool';
import { createTicket } from '../../app/api/actions';
import { ClientAPI } from '../../app/api/client';
import { FormCollection } from '../../resources/interfaces/Object';
import { TicketChatMessage, TicketProps } from './Tickets';
import WebStore from '../../resources/stores/store';

export default function SupportForm({ setTickets }: { setTickets: React.Dispatch<React.SetStateAction<TicketProps[]>> }) {
  function createTicketEvent(finish: Function, form: FormCollection<{ title: HTMLInputElement; msg: HTMLTextAreaElement }>) {
    ClientAPI
      .query(createTicket(form.elements.title.value, form.elements.msg.value))
      .then(({ error, payload }) => {
        if (error || !payload) return

        const { user } = WebStore.store.getState()
        const message: TicketChatMessage = {
          ...payload,
          user,
          msg: form.elements.msg.value,
          ticket_id: payload.id,
        }
        const ticket: TicketProps = {
          ...payload,
          status: 0,
          messages: [message]
        }
        setTickets(tickets => [ticket, ...tickets])
      })
      .then(() => finish())
  }
  return (
    <div className="support-form">
      <Article prefix="support-article" title="Не нашёл ответа на свой вопрос?">
        му в поле для названия и максимально подробно распиши её в следующем поле.
        Агент поддержки свяжется с тобой в течении 24 часов
      </Article>
      <form className="support-form__container" onSubmit={event => event.preventDefault()}>
        <Input name="title" width="100%" placeholder="Проблема с которой вы столкнулись" />
        <Textarea name="msg" maxLength={512} placeholder="Максимально подробно опишите проблему" />
        <ButtonTool submit onClick={createTicketEvent} className="support-form__submit" color="green">Создать обращение</ButtonTool>
      </form>
    </div>
  );
}
