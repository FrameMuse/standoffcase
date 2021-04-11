import { Article } from '../../app/components/formatting/article'
import { FAQ, FAQClause } from '../../app/components/other/FAQ'
import SwitchContent, { SwitchContentRoute } from '../../app/components/other/SwitchContent'
import useTranslation from "resources/hooks/useTranslation"
import { TranslationJSON } from 'app/controllers/Translation'

export default function FrequentQuestions({ defaultQuestion }: { defaultQuestion: keyof TranslationJSON["frequentQuestions"]["pages"] }) {
  const frequentQuestions = useTranslation(trans => trans.frequentQuestions)
  const pages = Object.keys(frequentQuestions.pages).map(page => frequentQuestions.pages[page])
  return (
    <div className="frequent-questions">
      <Article title={frequentQuestions.article.title}>
        {frequentQuestions.article.desc}
      </Article>
      <div className="frequent-questions__container">
        <SwitchContent type="dependent" menu={pages.map(page => page.title)} defaultValue={frequentQuestions.pages[defaultQuestion]?.title}>
          {pages.map((page, index) => (
            <SwitchContentRoute key={index} path={page.title}>
              <FAQ>
                {page.questions.map(question => (
                  <FAQClause summary={question.question}>
                    {question.answer}
                  </FAQClause>

                ))}
              </FAQ>
            </SwitchContentRoute>
          ))}
        </SwitchContent>
      </div>
    </div>
  )
}
