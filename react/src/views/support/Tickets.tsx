/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { getTicketsList } from '../../app/api/actions'
import { Article } from '../../app/components/formatting/article'
import QueryWithCover from '../../app/components/other/QueryWithCover'
import { TicketFactory } from './TicketFactory'

export interface TicketChatMessage {
  created_at: Date | string
  msg: string
  ticket_id: number
  user: {
    id: number
    photo: string
  }
  user_id: number
}
export interface TicketProps {
  id: number
  status: number
  title: string
  messages: TicketChatMessage[]
  created_at: string
}

export default function Tickets({ extraTickets }: { extraTickets: TicketProps[] }) {
  return (
    <QueryWithCover requireAuth action={getTicketsList}>
      {({ payload }) => (
        <div className="support-tickets">
          <Article prefix="support-article" title="Мои обращения" />
          <div className="support-tickets__container">
            {/* extraTickets is just-added tickets using SupportForm */}
            {extraTickets.map((ticket, index) => (
              <TicketFactory key={"ticket_" + index} {...ticket} />
            ))}
            {/* Tickets loaded by the request */}
            {payload.data.map(ticket => (
              <TicketFactory key={ticket.id} {...ticket} />
            ))}
          </div>
        </div>
      )}
    </QueryWithCover>
  )
}
