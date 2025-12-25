import React from 'react'

const AnimatedSignInButton = ({ onClick, children = 'Sign up' }) => {
  return (
    <div className="animated-signin-wrapper">
      <button onClick={onClick} type="button">
        {children}
        <div className="arrow-wrapper">
          <div className="arrow" />
        </div>
      </button>
    </div>
  )
}

export default AnimatedSignInButton

