/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { Article } from '../../app/components/formatting/article'
import Branch, { BranchSection, BranchSidebar } from '../../app/components/formatting/branch'
import { FAQ, FAQClause } from '../../app/components/other/FAQ'
import SwitchContent, { SwitchContentRoute } from '../../app/components/other/SwitchContent'
import { ViewProps } from '../../resources/interfaces/router'
import Input from '../../app/components/UI/Input'
import Textarea from '../../app/components/formatting/textarea'
// SCSS
import "../../assets/scss/views/support.scss"
import Button from '../../app/components/UI/Button'
import Tickets from './Tickets'

export default (props: ViewProps) => {
  return (
    <main>
      <div className="support">
        <div>
          <Article title="Поддержка">
            Отдаёте <em>3 или более</em> предметов - получаете рандомный
            <br />
            предмет исходя из стоимости вашего контракта
          </Article>
          <div className="support-sections">
            <div className="support-sections__sidebar">
              <Article prefix="support-article" title="Самые частые проблемы">
                Самые распространённые проблемы с которыми встречаются наши
                пользователи представлены ниже
              </Article>
              <FAQ>
                <FAQClause summary="Как я выведу скин с сайта?">123</FAQClause>
                <FAQClause summary="Как вывести скин?">123</FAQClause>
                <FAQClause summary="Что за логотип другого сайта расположен сверху слева?">123</FAQClause>
                <FAQClause summary="Почему нельзя выводить скин дешевле 25 голды?">123</FAQClause>
                <FAQClause summary="Я или же сайт берет на себя комиссию на рынке в игре?">123</FAQClause>
                <FAQClause summary="В течении какого времени ко мне придет выигрыш голдой?">123</FAQClause>
              </FAQ>
            </div>
            <div className="support-sections__main">

              <div className="support-form">
                <Article prefix="support-article" title="Не нашёл ответа на свой вопрос?">
                  Укажи проблему в поле для названия и максимально подробно распиши её в следующем поле.
                  Агент поддержки свяжется с тобой в течении 24 часов
                </Article>
                <div className="support-form__container">
                  <Input width="100%" placeholder="Проблема с которой вы столкнулись" />
                  <Textarea maxLength={512} placeholder="Максимально подробно опишите проблему" />
                  <Button className="support-form__submit" color="green">Создать обращение</Button>
                </div>
              </div>

              <Tickets />

            </div>
          </div>
        </div>
        <div className="support__other">
          <div className="support-article">
            <h2 className="support-article__title">Остальные вопросы</h2>
            <p className="support-article__text">
              Ответы на все оставшиеся вопросы по работе сайта. Для удобства <br />
              ответы разбиты по категориям
            </p>
          </div>
          <SwitchContent type="dependent" menu="Кейсы, Контракты, Топ, Сражения, Сезонный пропуск, Вывод, Пополнение">
            <SwitchContentRoute path="Кейсы">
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
            </SwitchContentRoute>
            <SwitchContentRoute path="Контракты">2</SwitchContentRoute>
          </SwitchContent>
        </div>
      </div>
    </main>
  )
}

