/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

import { PriceRange } from '../../app/helpers/PriceRange'
import Input from '../../app/components/UI/Input'
import Selector from '../../app/components/UI/Selector'
import Checkbox from '../../app/components/UI/Checkbox'
import useTranslation from '../../resources/hooks/useTranslation'
// SCSS
import '../../assets/scss/views/filters.scss'
// SVG
import { ReactComponent as SVGSearch } from '../../assets/svg/search.svg'

function Filters() {
  const { views } = useTranslation()
  return (
    <div className="filters">
      <div className="filters__inner">
        <Input icon={<SVGSearch />} className="filters__filter" placeholder={views.home.filters.search} />
        <Selector
          className="filters__filter"
          defaultOption={2}
          options={[
            new PriceRange(1, 19),
            new PriceRange(20, 49),
            new PriceRange(59, 99),
            new PriceRange(100)
          ]}
        />
        <Checkbox
          className="filters__filter"
          label={views.home.filters.checkbox}
        />
      </div>
    </div>
  )
}

export default Filters
