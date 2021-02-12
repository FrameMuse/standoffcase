/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { createContext } from 'react'
import { getTicketsList } from '../../app/api/actions'
import { ChatMessageProps } from '../../app/components/Chat/ChatMessage'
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

export const TicketContext = createContext<[ChatMessageProps[], React.Dispatch<React.SetStateAction<ChatMessageProps[]>>]>([[], () => {}])

export default function Tickets() {
  return (
    <QueryWithCover action={getTicketsList}>
      {({ payload }) => (
        <div className="support-tickets">
          <Article prefix="support-article" title="Мои обращения" />
          <div className="support-tickets__container">
            {payload.data.map((ticket, index) => (
              <TicketFactory key={"ticket_" + index} {...ticket} />
            ))}
          </div>
        </div>
      )}
    </QueryWithCover>
  )
}
