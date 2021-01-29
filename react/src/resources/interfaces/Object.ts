/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

export type ValueOf<T> = T[keyof T];

export interface RegularObject {
  [key: string]: any
}

export interface FormCollection<E = {}> extends HTMLFormElement {
  elements: E & HTMLFormControlsCollection
}
