/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { CasesListProps } from "../../resources/interfaces/case"
import { ChatBoxMessageProps } from "../../resources/interfaces/ChatBox"
import { PaginationType } from "../../resources/interfaces/Object"
import { User } from "../../resources/interfaces/user"
import { Drop, WeaponProps } from "../../resources/interfaces/weapon"
import { TicketChatMessage } from "../../views/support/Tickets"

export interface DefaultPostRequest {
  status: number
}

export interface CreateContractRequest {
  error: number // Deprecated
}

export interface SellItemRequest {
  error: number // Deprecated
}

export interface OpenCaseRequest {
  items: Drop[]
}

export interface GetCasePageRequest {
  case: {
    id: number
    price: number
  }
  items: WeaponProps[]
}

export interface GetCasesRequest {
  themes: string[]
  lists: CasesListProps[]
} 

export interface getInventoryRequest {
  items: PaginationType<Drop[]>
  sum: number
}

export type GetTicketsListRequest = Array<{
  id: number
  created_at: string
  messages: Array<TicketChatMessage>
  status: number
  title: string
}>

export interface TopUserRequest extends Pick<User, "id" | "firstname" | "lastname" | "photo"> {
  battles: number
  cases: number
  contracts: number
  profit: number
  upgrades: number
}

// export asd 
// export asd 
// export asd 
