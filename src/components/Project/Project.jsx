import React from 'react'
import "./Project.css"
import Card from '../Card/Card'
import virtual from '../../assets/va.png'
import ai from '../../assets/tti.png'
import im from '../../assets/ise.png'
import fw from '../../assets/fw.png'
import lang from '../../assets/lang.png'
import {useGSAP} from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'   



gsap.registerPlugin(ScrollTrigger)
const Project = () => {

  useGSAP(()=>{
    gsap.from("#para",{
      y:100,
      duration:1,
      opacity:0,
      stagger:1,
      scrollTrigger:{
        trigger:"#para",
        scroller: "body",  
        scrub:2,
        start:"top 50%",
        end:"top 20%"
      }
    })
})

  return (
    <div id="project">
      <h1 id='para'>1 YEARS EXPERIENCED IN PROJECT</h1>
      <div className="slider">
        <Card title="VIRTUAL ASSISTANT" image={virtual}/>
        <Card title="TEXT TO IMAGE GENERATOR" image={ai}/>
        <Card title="IMAGE GENERATOR" image={im}/>
        <Card title="FITNESS WEBSITES" image={fw}/>
        <Card title="JAVA" image={lang}/>

      </div>
    </div>
  )
}

export default Project