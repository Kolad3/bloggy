import React from 'react'

const Footer = ({balance}) => {
  // balance = 2000;
  return (
    <div className='row text-center'>
        <div className="col-md-12">
            <h1>Footer</h1>
          <h3>Your balance is: {balance} </h3>
        </div>
    </div>
  )
}

export default Footer