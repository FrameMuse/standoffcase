/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { useState } from 'react'
import { Article } from '../../app/components/formatting/article'
import ChatBox from '../../app/components/other/ChatBox'
import { classWithModifiers } from '../../resources/utils'

const TicketStatus = {
  0: "open",
  1: "closed",
  2: "deleted",
} as const

interface TicketsProps {

}

interface TicketProps {
  status: TicketStatus
  subject: string
  dateTime: string
}

export default function Tickets() {
  return (
    <div className="support-tickets">
      <Article prefix="support-article" title="Мои обращения" />
      <div className="support-tickets__container">
        <Ticket
          subject="Не могу вывести скин"
          dateTime="27.10.2020 в 15:10 МСК"
          status="closed" />
          <Ticket
          subject="Верните деньги!11!"
          dateTime="27.10.2020 в 15:10 МСК"
          status="open" />
      </div>
    </div>
  )
}

function Ticket({ status, subject, dateTime }: TicketProps) {
  const [deployed, setDeployed] = useState<boolean>(false)
  const [height, setHeight] = useState<number | undefined>()

  const modifiers: string[] = []

  if (deployed) {
    modifiers.push("deployed")
  }

  return (
    <div className="support-tickets__ticket">
      <div className={classWithModifiers("support-tickets__header", modifiers)} onClick={() => setDeployed(!deployed)}>
        <div className={classWithModifiers("support-tickets__status", [status])} />
        <div className="support-tickets__subject">{subject}</div>
        <div className="support-tickets__datetime">{dateTime}</div>
      </div>
      <div className={classWithModifiers("support-tickets__content", modifiers)} style={{ "--height": height } as any} ref={element => setHeight(element?.scrollHeight)}>
        <div className="support-tickets__inner">
          <ChatBox />
        </div>
      </div>
    </div>
  )
}
