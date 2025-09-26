import React from 'react'
import '../Main/Main.css'
import logo from '../assets/Google_2015_logo.svg.webp'

const Main = () => {
  return (
    <div>
        <div className="logo">
            <img src={logo} alt="Logo" />
        </div>
        <div className="search-bar">
            <input type="text" placeholder='Search URL or Anything on Google' />
        </div>
        <div className="Buttons">
            <button>Search</button>
            <button>I'm feeling lucky</button>
        </div>
        <footer>
            <div>
                <a href="">About</a>
                <a href="">Business</a>
                <a href="">Advertising</a>
            </div>
            <div>
                <a href="">Privacy</a>
                <a href="">Settings</a>
                <a href="">Profile</a>
            </div>
        </footer>
    </div>
  )
}

export default Main