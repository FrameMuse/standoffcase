/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// SCSS
import "../../assets/scss/views/support.scss"
// STAFF
import { Article } from '../../app/components/formatting/article'
import { FAQ, FAQClause } from '../../app/components/other/FAQ'
import { ViewProps } from '../../resources/interfaces/router'
import Tickets, { TicketProps } from './Tickets'
import SupportForm from './SupportForm'
import { useState } from "react"
import AuthRequired from "app/components/UI/AuthRequired"
import FrequentQuestions from "./FrequentQuestions"

export default (props: ViewProps) => {
  return (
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
          <AuthRequired>
            <MainSection />
          </AuthRequired>
        </div>
      </div>
      <FrequentQuestions defaultQuestion="upgrades" />
    </div>
  )
}

function MainSection() {
  const [tickets, setTickets] = useState<TicketProps[]>([])
  return (
    <div className="support-sections__main">
      <SupportForm setTickets={setTickets} />
      <Tickets extraTickets={tickets} />
    </div>
  )
}
