/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

type Action = { type: string, payload: { lang: string } }

export const QUEUE_UPDATE = 'POPUP/QUEUE_UPDATE'

export default (state = [], { type, payload }: Action) => {
  switch (type) {

  case QUEUE_UPDATE:
    return { ...state, ...payload }

  default:
    return state
  }
}

export const popupQueueUpdate = (payload: any) => ({
  type: QUEUE_UPDATE,
  payload
})

