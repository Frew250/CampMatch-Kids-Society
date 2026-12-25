import { questions } from './questions.js'
import { contact, icon } from './shared.js'

const actions = {
  families: ['How schools can get involved', '#school'],
  school: ['Connect your school', contact('school')],
  camp: ['Offer a camp spot', contact('camp')],
  sponsor: ['Ask about sponsorship', contact('sponsor')],
  membership: ['Ask about membership', contact('membership')],
}

export function faq() {
  return `<section class="wrap faq section">
    <p class="kicker">The First 30</p>
    <h1>Frequently asked questions</h1>
    <p class="lead">Find out how to take part in our 2027 campaign for spring and summer camps.</p>
    <div class="questions">
      ${questions.map(({ id, question, answer }) => {
        const action = actions[id]
        return `<details id="${id}">
          <summary>${question} ${icon('plus')}</summary>
          <p>${answer}</p>
          ${action ? `<a class="arrow-link" href="${action[1]}">${action[0]} ${icon('right')}</a>` : ''}
        </details>`
      }).join('')}
    </div>
    <h2>Still have a question?</h2>
    <a class="button" href="${contact('general')}">Contact us ${icon('right')}</a>
  </section>`
}
