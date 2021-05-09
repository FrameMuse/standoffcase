/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import ClientSocket from 'app/socket/ClientSocket'
import { useEffect, useState } from 'react'
import useTranslation from 'resources/hooks/useTranslation'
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
  const ticketsTrans = useTranslation(trans => trans.views.support.tickets)
  const [excepts, setExcepts] = useState<number[]>([])

  useEffect(() => {
    function TicketCloseEvent({ id }: { id: number }) {
      setExcepts(state => [...state, id])
    }

    ClientSocket.set("TICKET_CLOSE", TicketCloseEvent)
    return () => {
      ClientSocket.remove("TICKET_CLOSE", TicketCloseEvent)
    }
  }, [])

  return (
    <QueryWithCover requireAuth action={getTicketsList}>
      {({ payload }) => (
        <div className="support-tickets">
          <Article className="support-article" title={ticketsTrans.title} />
          <div className="support-tickets__container">
            {/* Added by SupportForm */}
            {extraTickets.filter(ticket => !excepts.includes(ticket.id)).map(ticket => (
              <TicketFactory key={"ticket_" + ticket.id} {...ticket} />
            ))}
            {/* Default */}
            {payload.data.filter(ticket => !excepts.includes(ticket.id)).map(ticket => (
              <TicketFactory key={"ticket_" + ticket.id} {...ticket} />
            ))}
          </div>
        </div>
      )}
    </QueryWithCover>
  )
}
