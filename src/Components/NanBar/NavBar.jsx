import { useState } from 'react'
import  './NavBar.css'

const NavBar = ({name , ulContent , btn}) => {
    const [showSignIn , setShowSignIn] = useState(false)
    const [showSignUp , setShowSignUp] = useState(false)
    return (
        <>
        <nav>
            <div>
                <h2>{name}</h2>
                {ulContent.map((LiTitle , index) => {
                    return(
                        <ul>
                            <li key={index}> {LiTitle.content} </li>
                        </ul>
                    )
                })}
            </div>

            <img className='bars' src="/assets/img/bars.svg" alt="" />

            <button onClick={()=>setShowSignIn(!showSignIn)}>{btn}</button>
        </nav>
        
        <div className={`login-menu ${showSignIn? "show-sign-in" : ""}`}>
            <h1>Sign In</h1>
            <p className='description'>Enter your email and password to sign in !</p>
            <form action="">
                <input type="email" placeholder='Enter your email'className='enter' />
                <input type="password" placeholder='Enter your Password' className='enter'/>
                <input type="submit" value="Sign In" className='submit'/>
            </form>
            <p className='sign-up'>
                Don't have an account? 
                <span className='click' onClick={()=>setShowSignUp(!showSignUp)}>Sign up</span> 
            </p>
        </div>

        <div className={`signup-menu ${showSignUp? "show-sign-up" : ""}`}>
            <h1>Sign Up</h1>
            <p className='description'>Enter your email and username , password to sign up!</p>
            <form action="">
                <input type="text" placeholder='Enter your username'className='enter' />
                <input type="email" placeholder='Enter your email'className='enter' />
                <input type="password" placeholder='Enter your Password' className='enter'/>
                <input type="submit" value="Sign Up" className='submit'/>
            </form>
            <p className='sign-up'>Have an account? <span> Log in</span> </p>
        </div>

        </>
        
    )
}

export default NavBar
