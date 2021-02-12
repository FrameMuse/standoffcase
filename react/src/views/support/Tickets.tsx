/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { createContext } from 'react'
import { useQuery } from 'react-fetching-library'
import { getTicketsList } from '../../app/api/actions'
import { ChatMessageProps } from '../../app/components/Chat/ChatMessage'
import { Article } from '../../app/components/formatting/article'
import { ValueOf } from '../../resources/interfaces/Object'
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
  status: ValueOf<typeof TicketStatus>
  subject: string
  messages: TicketChatMessage[]
  dateTime: string
}

const TicketStatus = {
  0: "open",
  1: "closed",
  2: "deleted",
} as const

export const TicketContext = createContext<[ChatMessageProps[], React.Dispatch<React.SetStateAction<ChatMessageProps[]>>]>([[], () => {}])

export default function Tickets() {
  const { error, loading, payload } = useQuery(getTicketsList)

  if (error) return null
  if (loading) return null

  return (
    <div className="support-tickets">
      <Article prefix="support-article" title="Мои обращения" />
      <div className="support-tickets__container">
        {payload?.data?.map((ticket, index) => (
          <TicketFactory id={ticket.id || 0} key={"ticket_" + index} status="open" subject={ticket.title} dateTime={ticket.created_at} messages={ticket.messages} />
        ))}
      </div>
    </div>
  )
}
