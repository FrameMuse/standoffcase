/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { createContext, useContext, useLayoutEffect, useState } from 'react'
import { useQuery } from 'react-fetching-library'
import { useSelector } from 'react-redux'
import { getTicketsList, ticketSend } from '../../app/api/actions'
import { ClientAPI } from '../../app/api/client'
import ChatContainer from '../../app/components/Chat/ChatContainer'
import { ChatMessageProps } from '../../app/components/Chat/ChatMessage'
import { Article } from '../../app/components/formatting/article'
import { ValueOf } from '../../resources/interfaces/Object'
import { classWithModifiers } from '../../resources/utils'

const TicketStatus = {
  0: "open",
  1: "closed",
  2: "deleted",
} as const

export default function Tickets() {
  const { error, loading, payload } = useQuery(getTicketsList)

  if (error) return null
  if (loading) return null

  return (
    <div className="support-tickets">
      <Article prefix="support-article" title="Мои обращения" />
      <div className="support-tickets__container">
        {payload?.data?.map((ticket, index) => (
          <Ticket id={ticket.id || 9} key={"ticket_" + index} status="open" subject={ticket.title} dateTime={ticket.created_at} messages={ticket.messages} />
        ))}

        {/* <Ticket
          subject="Не могу вывести скин"
          dateTime="27.10.2020 в 15:10 МСК"
          status="closed" />
        <Ticket
          subject="Верните деньги!11!"
          dateTime="27.10.2020 в 15:10 МСК"
          status="open" /> */}
      </div>
    </div>
  )
}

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
interface TicketProps {
  id: number
  status: ValueOf<typeof TicketStatus>
  subject: string
  messages: TicketChatMessage[]
  dateTime: string
}

const TicketContext = createContext<[ChatMessageProps[], React.Dispatch<React.SetStateAction<ChatMessageProps[]>>]>([[], () => {}])

function Ticket(props: TicketProps) {
  const user = useSelector(state => state.user)
  const messagesStore = useState(props.messages.map(toChatMessage))

  function toChatMessage(message: TicketChatMessage): ChatMessageProps {
    return {
      isOwner: user.id === message.user.id,
      message: message.msg,
      authorImage: message.user.photo,
      datetime: message.created_at,
    }
  }

  return (
    <TicketContext.Provider value={messagesStore}>
      <TicketContainer {...props} />
    </TicketContext.Provider>
  )
}

function TicketContainer({ id, status, subject, messages, dateTime }: TicketProps) {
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
        <div className="support-tickets__datetime">{dateTime.toLocaleDateTime()}</div>
      </div>
      <div className={classWithModifiers("support-tickets__content", modifiers)} style={{ "--height": height + "px" } as any} ref={element => setHeight(element?.scrollHeight)}>
        <div className="support-tickets__inner">
          <TicketChat id={id} />
        </div>
      </div>
    </div>
  )
}

function TicketChat({ id }: { id: number }) {
  const user = useSelector(state => state.user)
  const [messages, dispatchMessages] = useContext(TicketContext)
  
  // function createTicketMessage(ticket_id: number, msg: string): TicketChatMessage {
  //   return {
  //     created_at: new Date,
  //     msg,
  //     ticket_id,
  //     user: {
  //       id: user.id,
  //       photo: user.photo,
  //     },
  //     user_id: user.id
  //   }
  // }

  function postSendRequest(message: string) {
    ClientAPI
      .query(ticketSend(id, message))
      .then(({ error }) => {
        if (!error) {
          dispatchMessages(store => [
            ...store,
            {
              isOwner: true,
              message,
              authorImage: user.photo,
              datetime: new Date,
            }
          ])
        }
      })
  }

  return (
    <ChatContainer onMessageSend={postSendRequest} messages={messages} maxHeight="50vh" />
  )
}
