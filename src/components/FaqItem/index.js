// Write your code here.
import {Component} from 'react'
import './index.css'

const PLUS_IMAGE =
  'https://assets.ccbp.in/frontend/react-js/faqs-plus-icon-img.png'
const MINUS_IMAGE =
  'https://assets.ccbp.in/frontend/react-js/faqs-minus-icon-img.png'

class FaqItem extends Component {
  state = {isActive: false}

  renderAnswer = () => {
    const {isActive} = this.state
    const {faqDetails} = this.props
    const {answerText} = faqDetails

    if (isActive) {
      return (
        <>
          <hr className="hr" />
          <p className="pp">{answerText}</p>
        </>
      )
    }
    return null
  }

  toggleButton = () => {
    this.setState(e => ({isActive: !e.isActive}))
  }

  renderImage = () => {
    const {isActive} = this.state
    const imgSrc = isActive ? MINUS_IMAGE : PLUS_IMAGE
    const altText = isActive ? 'minus' : 'plus'

    return (
      <button className="but" onClick={this.toggleButton} type="button">
        <img src={imgSrc} alt={altText} className="image" />
      </button>
    )
  }

  render() {
    const {faqDetails} = this.props
    const {questionText} = faqDetails
    return (
      <li className="liCon">
        <div className="kon">
          <h1 className="para">{questionText}</h1>
          {this.renderImage()}
        </div>
        {this.renderAnswer()}
      </li>
    )
  }
}

export default FaqItem
