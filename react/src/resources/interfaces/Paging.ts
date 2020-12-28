/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import React from "react"
import Fetch from "../../app/controllers/Fetch"
import { RegularObject } from "./Object"

interface PagingModelState<DataType> extends RegularObject {
  isLoaded: boolean | null;
  current_page: number;
  data: Array<DataType>;
  first_page_url: string | null;
  from: number;
  last_page: number;
  last_page_url: string | null;
  next_page_url: string | null;
  path: string | null;
  per_page: number;
  prev_page_url: string | null;
  to: number;
  total: number;
}

class PagingComponent<DataType, P = {}> extends React.PureComponent<P> {
  public state: Required<PagingModelState<DataType>> = {
    isLoaded: null,
    current_page: 0,
    data: [],
    first_page_url: null,
    from: 0,
    last_page: 0,
    last_page_url: null,
    next_page_url: null,
    path: null,
    per_page: 0,
    prev_page_url: null,
    to: 0,
    total: 0
  }
  protected setPage(page: "first" | "last" | "next" | "prev") {
    const url = this.state[page + "_page_url"]
    if (url !== null) {
      // Start loading
      this.setState({ isLoaded: false })
      // Make request to the first page
      fetch(url)
        .then(Fetch.json, Fetch.error)
        // Save data and finish loading
        .then(paging => this.setState({ paging, isLoaded: true }))
    }
  }
  protected firstPage() {
    this.setPage("first")
  }
  protected lastPage() {
    this.setPage("last")
  }
  protected nextPage() {
    this.setPage("next")
  }
  protected prevPage() {
    this.setPage("prev")
  }
}

export default PagingComponent
