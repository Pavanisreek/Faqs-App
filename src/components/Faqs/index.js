// Write your code here.
import FaqItem from '../FaqItem'

import './index.css'

const Faqs = props => {
  const {faqsList} = props

  return (
    <div className="con">
      <div className="con1">
        <h1 className="head">FAQs</h1>
        <ul className="ulCon">
          {faqsList.map(e => (
            <FaqItem key={e.id} faqDetails={e} />
          ))}
        </ul>
      </div>
    </div>
  )
}

export default Faqs
