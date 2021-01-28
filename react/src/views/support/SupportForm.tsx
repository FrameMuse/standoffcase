/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { Article } from '../../app/components/formatting/article';
import Input from '../../app/components/UI/Input';
import Textarea from '../../app/components/formatting/textarea';
import ButtonLoading from '../../app/components/UI/ButtonLoading';
import { createTicket } from '../../app/api/actions';
import { ClientAPI } from '../../app/api/client';

export default function SupportForm() {
  function createTicketEvent(finish: Function, form: any) {
    ClientAPI
      .query(createTicket(form.elements.title.value, form.elements.msg.value))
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
        <ButtonLoading submit onClick={createTicketEvent} className="support-form__submit" color="green">Создать обращение</ButtonLoading>
      </form>
    </div>
  );
}
