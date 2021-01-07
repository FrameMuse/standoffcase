/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// SCSS
import '../../../assets/scss/components/search.scss'
// SVG
import { ReactComponent as SVGSearch } from '../../../assets/svg/search.svg'

interface SearchProps {
  className?: string
  placeholder?: string
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void
}

function Search(props: SearchProps) {
  return (
    <label className={props.className ? "search " + props.className : "search"}>
      <div className="search__icon">
        <SVGSearch />
      </div>
      <input
        type="text"
        className="search__input"
        onChange={props.onChange}
        placeholder={props.placeholder} />
    </label>
  )
}

export default Search
