import React from 'react'
import man from "../../assets/man.png"
// import TypingEffect from "react-typing-effect"
import { Typewriter } from "react-simple-typewriter";
import {useGSAP} from '@gsap/react'
import gsap from 'gsap'


import "./Home.css"
const Home = () => {

  useGSAP(()=>{
    let tl1 = gsap.timeline();
    tl1.from(".line1",{
      y:-100,
      duration:1,
      opacity:0,
    })
      tl1.from(".line2",{
      y:100,
      duration:1,
      opacity:0,
    })
      tl1.from(".line3",{
      y:-100,
      duration:1,
      opacity:0,
    })
    gsap.from(".rightHome img",{
      x:500,
      duration:1,
      opacity:0,
    })
  })



  return (
    <div id="home">
      <div className="leftHome">
        <div className="homeDetails">
          <div className="line1">I '  m</div>
          <div className="line2">VISHAL KUMAR GIRI</div>
          {/* <div className="line3">

            <TypingEffect 
            text ={["Web Developer","Software Developer","Problem Solving","Java Developer"]}
            speed={100}
            eraseSpeed={50}
            eraseDelay={1000}
            typingDelay={500}
            cursor="_"
            displayTextRenderer={(text) => <span>{text}</span>} 
            />
          </div> */}

          <div className="line3">
          <Typewriter
          words={["Web Developer", "Software Developer", "Problem Solving", "Java Developer"]}
          loop={0} // 0 = infinite
          typeSpeed={250}
          deleteSpeed={150}
          deleteDelay={1000}
          delaySpeed={500}
          cursor
          cursorStyle="_"
            />
        </div>
            <button className='bt'>Hire Me</button>
        </div>
      </div>
      <div className="rightHome">
        <img src={man} alt="" srcset="" />
      </div>
    </div>
  )
}

export default Home