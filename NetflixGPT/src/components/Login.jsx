import React from 'react'
import { useState } from 'react'
import Header from './Header'

const Login = () => {

  const [isSignInForm, setIsSignInForm] = useState(true);

  const toggleSignInForm = (e) => { 
    e.preventDefault();
    setIsSignInForm(!isSignInForm);
  };

  return (
    <>
      <div>
      <Header />
        <div className="absolute top-0 left-0 right-0 bottom-0">
          <img src="https://assets.nflxext.com/ffe/siteui/vlv3/cafd79d7-3d44-4558-8d0a-fc447fc3899f/web/NG-en-20261116-TRIFECTA-perspective_b0fa0795-34ce-4449-be97-5d7014a446bb_large.jpg" alt="Netflix background" width="100%" height="100%" />
        </div>
      </div>
      <form className= "w-3/12 relative p-12 bg-black/80 text-white my-36 mx-auto flex flex-col gap-4 bg-opacity-80">
        <h1 className="p-2 m-2 text-3xl font-bold">{isSignInForm ? "Sign In" : "Sign Up"}</h1>
        {!isSignInForm && (
          <input 
          type="text" 
          placeholder="Full Name" 
          className="p-2 m-2 bg-gray-700 rounded-lg" 
          />
        )}
        <input 
        type="text" 
        placeholder="Email Address" 
        className="p-2 m-2 bg-gray-700 rounded-lg" 
        />
        <input 
        type="password" 
        placeholder="Password" 
        className="p-2 m-2 bg-gray-700 rounded-lg" 
        />
        <button 
        className="p-2 m-2 
        bg-red-700 
        hover:bg-red-800 rounded-lg">{isSignInForm ? "Sign In" : "Sign Up"}
        </button>
        <p className="p-2 m-2 cursor-pointer" onClick={toggleSignInForm}>
          {isSignInForm ? "New to Netflix? Sign Up" : "Already registered? Sign In Now."}
        </p>
      </form>
    </>
  )
}

export default Login