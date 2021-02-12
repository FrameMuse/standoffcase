/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// SVG
import { ReactComponent as SVGSearch } from '../../../assets/svg/search.svg'
import Input, { InputProps } from './Input'

interface SearchProps {
  className?: string
  placeholder?: string
  // onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void
}

function Search(props: SearchProps & InputProps) {
  return (
    <Input
      icon={<SVGSearch />}
      {...props}
    />
  )
}

export default Search
