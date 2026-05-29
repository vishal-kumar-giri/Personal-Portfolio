import React, { useRef } from 'react'
import "./Nav.css"
import {Link} from "react-scroll"
import {useGSAP} from '@gsap/react'
import gsap from 'gsap'

const Nav = () => {

  let menu = useRef()
  let mobile = useRef()

  useGSAP(()=>{
    let t1 =gsap.timeline()
    t1.from("nav h1",{
      y:-100,
      duration:0.7,
      opacity:0
    })
    t1.from("nav ul li",{
      y:-100,
      duration:0.5,
      opacity:0,
      // stagger:1
    })
  })

  let side = ()=>{
    mobile.current.classList.toggle("activemobile")
    menu.current.classList.toggle("activeham")
  }

  return (
    <nav>
        <h1>PORTFOLIO</h1>
        <ul className='desktop'>
            <Link to="home" smooth={true}  activeClass='active' spy={true}><li>Home</li></Link>
            <Link to="About" smooth={true} duration={1000} activeClass='active'spy={true}><li>About</li></Link>
            <Link to="project" smooth={true} duration={900} activeClass='active' spy={true}><li>Project</li></Link>
            <Link to="contact" smooth={true}duration={800} activeClass='active' spy={true}><li>Contact</li></Link>
        </ul>
        <div className="humburger" ref={menu} onClick={side}>
              <div className="ham"></div>
              <div className="ham"></div>
              <div className="ham"></div>
        </div>
              <ul className='mobile' ref={mobile}>
            <Link to="home" smooth={true}  activeClass='active' spy={true}><li>Home</li></Link>
            <Link to="About" smooth={true} duration={1000} activeClass='active'spy={true}><li>About</li></Link>
            <Link to="project" smooth={true} duration={900} activeClass='active' spy={true}><li>Project</li></Link>
            <Link to="contact" smooth={true}duration={800} activeClass='active' spy={true}><li>Contact</li></Link>
        </ul>

    </nav>
  )
}

export default Nav