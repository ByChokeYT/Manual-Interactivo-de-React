import { readIndex } from '../../utils/posts.js'
import Link from 'next/link'
import { ReadStatusItem } from './ReadStatusItem.jsx'
import { LEVELS } from '../../utils/constants.js'
import { Pill } from './Pill.jsx'

import { FilterableQuestions } from './FilterableQuestions.jsx'

const QUESTION_CATEGORIES = [
  {
    id: 'beginner',
    level: LEVELS.EASY,
    label: 'Principiante',
  },
  {
    id: 'intermediate',
    level: LEVELS.MEDIUM,
    label: 'Intermedio',
  },
  {
    id: 'expert',
    level: LEVELS.HARD,
    label: 'Experto',
  },
  {
    id: 'errors',
    level: LEVELS.ERRORS,
    label: 'Errores',
  },
]

const OTHER_CATEGORY = {
  id: 'other',
  label: 'Otras preguntas',
}

const groupQuestionsByCategory = questions => {
  const categoryByLevel = new Map(
    QUESTION_CATEGORIES.map(category => [category.level, category.id])
  )

  const categories = new Map(
    [...QUESTION_CATEGORIES, OTHER_CATEGORY].map(category => [
      category.id,
      { ...category, questions: [] },
    ])
  )

  questions.forEach(question => {
    const categoryId = categoryByLevel.get(question.level) ?? OTHER_CATEGORY.id
    categories.get(categoryId).questions.push(question)
  })

  return Array.from(categories.values()).filter(
    category => category.questions.length > 0
  )
}

const getListOfQuestions = async () => {
  const questions = await readIndex()
  return questions
}

export async function ListOfQuestions({ showReadStatus = false }) {
  const questions = await getListOfQuestions()
  const groupedQuestions = groupQuestionsByCategory(questions)

  return (
    <FilterableQuestions
      groupedQuestions={groupedQuestions}
      showReadStatus={showReadStatus}
    />
  )
}
