import React, { Component } from 'react' // 1. මෙතන { Component } එකතු කරන්න ඕනේ
import "./Heroimg2S.css" // ෆයිල් එකේ නම Heroimg2S.css ම ද කියලා check කරන්න

class Heroimg2 extends Component {
  render() {
    return (
      <div className="hero-img">
        <div className="heading">
          <h1>{this.props.heading}</h1>
          <p>{this.props.text}</p>
        </div>
      </div>
    )
  }
}

export default Heroimg2