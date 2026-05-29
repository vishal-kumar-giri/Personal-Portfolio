import React from 'react'
import "./Contact.css"
import con from '../../assets/contact.png'

import {useGSAP} from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'   

gsap.registerPlugin(ScrollTrigger)
const Contact = () => {

    useGSAP(()=>{
    gsap.from(".leftContact img",{
      x:-100,
      duration:1,
      opacity:0,
      stagger:1,
      scrollTrigger:{
        trigger:".leftContact img",
        scroller: "body",  
        scrub:2,
        start:"top 50%",
        end:"top 20%"
      }
    })
      gsap.from(".rightContact form",{
      x:+100,
      duration:1,
      opacity:0,
      stagger:1,
      scrollTrigger:{
        trigger:".rightContact form",
        scroller: "body",  
        scrub:2,
        start:"top 50%",
        end:"top 20%"
      }
    })
})
  return (
    <div id="contact">
      <div className="leftContact">
        <img src={con} alt="" />
      </div>
      <div className="rightContact">
        <form action="https://formspree.io/f/xblzyoaz" method='POST'>
          <input name='Username' type="text" placeholder='Name'/>
          <input name='Email' type="email"  placeholder='Email'/>
          <textarea name="message" id="textarea" placeholder='Message'></textarea>
          <input type="submit"id='btn'value="Submit"/>
        </form>
      </div>
    </div>
  )
}

export default Contact