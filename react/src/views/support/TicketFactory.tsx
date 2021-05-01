/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { createContext, useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { ChatMessageProps } from '../../app/components/Chat/ChatMessage'
import TicketTemplate from './TicketTemplate'
import { TicketProps, TicketChatMessage } from './Tickets'
import ClientSocket from 'app/socket/ClientSocket'

export const TicketContext = createContext<[ChatMessageProps[], React.Dispatch<React.SetStateAction<ChatMessageProps[]>>]>([[], () => { }])

export function TicketFactory(props: TicketProps) {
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

  useEffect(() => {
    const [state, dispatch] = messagesStore

    function NewMessageEvent(payload: TicketChatMessage) {
      if (props.id !== payload.ticket_id) return
      dispatch([...state, toChatMessage(payload)])
    }

    ClientSocket.set("TICKET_MSG", NewMessageEvent)
    return () => {
      ClientSocket.remove("TICKET_MSG", NewMessageEvent)
    }
  }, [messagesStore, toChatMessage])

  return (
    <TicketContext.Provider value={messagesStore}>
      <TicketTemplate {...props} />
    </TicketContext.Provider>
  )
}
