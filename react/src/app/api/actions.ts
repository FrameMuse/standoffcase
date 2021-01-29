/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { Action } from "react-fetching-library";
import { PaginationType } from "../../resources/interfaces/Object";
import { User } from "../../resources/interfaces/user";
import { WeaponProps } from "../../resources/interfaces/weapon";
import { CreateContractRequest, DefaultPostRequest, GetCasePageRequest, GetCasesRequest, getInventoryRequest, GetTicketsListRequest, OpenCaseRequest, SellItemRequest, TopUserRequest } from "./requests";



export const fetchDailyTop: Action<{ users: TopUserRequest[] }> = {
  endpoint: "/top/day",
  method: "GET",
}
export const fetchTotalTop: Action<{ users: TopUserRequest[] }> = {
  endpoint: "/top/all",
  method: "GET",
}



export const getCases: Action<GetCasesRequest> = {
  endpoint: "/case/list",
  method: "GET",
}



export const getUserInfo: Action<User> = {
  method: "GET",
  endpoint: "/user/info",
}



export const getTicketsList: Action<PaginationType<GetTicketsListRequest>> = {
  endpoint: "/ticket/list",
  method: "GET",
}



export const getWeaponsToUpgrade: Action<{ count: number, items: PaginationType<WeaponProps[]> }> = {
  method: "GET",
  endpoint: "/upgrade/items",
  cache: "force-cache"
}



export const createTicket = (title: string, msg: string) => ({
  method: "POST",
  endpoint: "/ticket/create",
  body: {
    title,
    msg
  }
} as Action<DefaultPostRequest>)



export const ticketSend = (id: number, msg: string) => ({
  method: "POST",
  endpoint: "/ticket/send",
  body: {
    id,
    msg
  }
} as Action<DefaultPostRequest>)



export const postUpgradeWeapon = (upgradeWeaponId: number, bodyOverload: { amount?: number, ids?: number[] }) => ({
  method: "POST",
  endpoint: "/upgrade/start",
  body: {
    upgradeWeaponId,
    ...bodyOverload
  }
} as Action)




export const getCasePage = (caseId: number) => ({
  method: "GET",
  endpoint: "/case/get/" + caseId,
} as Action<GetCasePageRequest>)



export const openCase = (caseId: number, multiplier: number) => ({
  method: "POST",
  endpoint: "/case/open/" + caseId + "/" + multiplier,
} as Action<OpenCaseRequest>)



export const postCreateContract = (ids: number[]) => ({
  method: "POST",
  endpoint: "/contract/create",
  body: { ids },
} as Action<CreateContractRequest>)



export const getInventory = (id: number, type: "active" | "history") => ({
  method: "GET",
  endpoint: "/user/" + id + "/inventory/" + type,
} as Action<getInventoryRequest>);



export const postSellItem = (ids: number[] | null, type: "all" | "ids") => ({
  method: "POST",
  endpoint: "/item/sell",
  body: { ids, type },
} as Action<SellItemRequest>);
