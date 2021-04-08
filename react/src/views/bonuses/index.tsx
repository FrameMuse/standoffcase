/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import AuthRequired from "app/components/UI/AuthRequired"
import { Article } from "../../app/components/formatting/article"
import { FAQ, FAQClause } from "../../app/components/other/FAQ"
import Bonuses from "./bonuses"

export default () => {
  return (
    <>
      <Article title="Бонусы">
        Отдаёте <em>3 или более</em> предметов - получаете рандомный <br />
        предмет исходя из стоимости вашего контракта
      </Article>
      <AuthRequired>
        <Bonuses />
      </AuthRequired>
      <div className="faq-container">
        <Article title="Часто задаваемые вопросы">
          Возник вопрос? Найди ответ ниже
        </Article>
        <div className="faq-container__container">
          <FAQ>
            <FAQClause summary="В течении какого времени ко мне придет выигрыш голдой?">
              anal
            </FAQClause>
            <FAQClause summary="У Вас можно выбить хорошие скины?">
              Нет, ведь если бы на нашем сайте нельзя было выбить хорошие скины, то на нем бы не открывало кейсов столько людей. <br />
              У нас нет каких-либо определенных систем на выигрыш и все построено на шансах. К примеру если Вы пополните свой счет <br />
              всего на 100 руб, то сможете уйти с сайта как с самым дорогим скином в игре, так и полностью проиграть свои деньги. <br />
              Тут все зависит только от Вашей неудачи!
            </FAQClause>
          </FAQ>
        </div>
      </div>
    </>
  )
}
