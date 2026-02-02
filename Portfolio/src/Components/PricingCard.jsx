import './PricingCardC.css'
import { Link } from 'react-router-dom'

import React from 'react'

function PricingCard() {
  return (
    <div className='pricing'>
        <div className='card-container'>
            <div className='card'>
                <h3>- BASIC -</h3>
                <span className='bar'></span>
                <p className='btc'>Rs 10000</p>
                <p>- 3 Days -</p>
                <p>- 3 Pages -</p>
                <p>- Featured -</p>
                <p>- Responsive Design -</p>
                <Link to="/contact" className='btn'>PURCHASE NOW</Link>
            </div>

            <div className='card'>
                <h3>- STANDARD -</h3>
                <span className='bar'></span>
                <p className='btc'>Rs 30000</p>
                <p>- 3 Days -</p>
                <p>- 5 Pages -</p>
                <p>- Featured -</p>
                <p>- Responsive Design -</p>
                <Link to="/contact" className='btn'>PURCHASE NOW</Link>
            </div>

            <div className='card'>
                <h3>- PREMIUM -</h3>
                <span className='bar'></span>
                <p className='btc'>Rs 85000</p>
                <p>- 7 Days -</p>
                <p>- 10 Pages -</p>
                <p>- Featured -</p>
                <p>- Responsive Design -</p>
                <Link to="/contact" className='btn'>PURCHASE NOW</Link>
            </div>
        </div>
      
    </div>
  )
}

export default PricingCard
