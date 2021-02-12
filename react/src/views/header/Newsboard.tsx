/*
** StandoffCase  Copyright (C) 2020  sunaiclub
** Full License is in the root directory
*/

// SCSS
import "../../assets/scss/components/newsboard.scss"

import { useHistory } from "react-router-dom"
import Button from "../../app/components/UI/Button"

export default function Newsboard({ list }: { list: NewsboardElementProps[] }) {
  return (
    <div className="news-board">
      <div className="news-board__inner">
        {list.map((element, index) => (
          <NewsboardElement key={"mewsboardElement_" + index} {...element} />
        ))}
        <NewsboardElement
          title='Новый кейс "Разлом" уже доступен!'
          content="Поспеши опробовать новый кейс первым!"
          button={{
            title: "Перейти к кейсу",
            link: "/profile/contracts"
          }}
          created_at="05.09.2020"
        />
        <NewsboardElement
          title='Новый кейс "Разлом" уже доступен!'
          content="Поспеши опробовать новый кейс первым!"
          button={{
            title: "Перейти к кейсу",
            link: "/profile/contracts"
          }}
          created_at="05.09.2020"
        />
        <NewsboardElement
          title='Новый кейс "Разлом" уже доступен!'
          content="Поспеши опробовать новый кейс первым!"
          button={{
            title: "Перейти к кейсу",
            link: "/profile/contracts"
          }}
          created_at="05.09.2020"
        />
        <NewsboardElement
          title='Новый кейс "Разлом" уже доступен!'
          content="Поспеши опробовать новый кейс первым!"
          button={{
            title: "Перейти к кейсу",
            link: "/profile/contracts"
          }}
          created_at="05.09.2020"
        />
        <NewsboardElement
          title='Новый кейс "Разлом" уже доступен!'
          content="Поспеши опробовать новый кейс первым!"
          button={{
            title: "Перейти к кейсу",
            link: "/profile/contracts"
          }}
          created_at="05.09.2020"
        />
        <NewsboardElement
          title='Новый кейс "Разлом" уже доступен!'
          content="Поспеши опробовать новый кейс первым!"
          button={{
            title: "Перейти к кейсу",
            link: "/profile/contracts"
          }}
          created_at="05.09.2020"
        />
        <NewsboardElement
          title='Новый кейс "Разлом" уже доступен!'
          content="Поспеши опробовать новый кейс первым!"
          button={{
            title: "Перейти к кейсу",
            link: "/profile/contracts"
          }}
          created_at="05.09.2020"
        />
        <NewsboardElement
          title='Новый кейс "Разлом" уже доступен!'
          content="Поспеши опробовать новый кейс первым!"
          button={{
            title: "Перейти к кейсу",
            link: "/profile/contracts"
          }}
          created_at="05.09.2020"
        />
        <NewsboardElement
          title='Новый кейс "Разлом" уже доступен!'
          content="Поспеши опробовать новый кейс первым!"
          button={{
            title: "Перейти к кейсу",
            link: "/profile/contracts"
          }}
          created_at="05.09.2020"
        />
        <NewsboardElement
          title='Новый кейс "Разлом" уже доступен!'
          content="Поспеши опробовать новый кейс первым!"
          button={{
            title: "Перейти к кейсу",
            link: "/profile/contracts"
          }}
          created_at="05.09.2020"
        />
      </div>
    </div>
  )
}



export interface NewsboardElementProps {
  title: string
  content: string
  button: {
    title: string
    link: string
  }
  created_at: string
}

function NewsboardElement({
  title,
  content,
  button,
  created_at
}: NewsboardElementProps) {
  const history = useHistory()
  return (
    <div className="news-board__element">
      <div className="news-board__date">{created_at.toLocaleDateTime(true)}</div>
      <div className="news-board__title">{title}</div>
      <p className="news-board__desc">{content}</p>
      <Button className="news-board__button" modify="magic" color="yellow" onClick={() => history.push(button.link)}>{button.title}</Button>
    </div>
  )
}
