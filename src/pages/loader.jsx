import React from 'react'

const loader = () => {
  return (
    <div className="d-flex justify-content-center mt-5 mb-5">
        <div className="spinner-border" role="status">
            <span className="visually-hidden">Loading...</span>
        </div>
    </div>

  )
}

export default loader