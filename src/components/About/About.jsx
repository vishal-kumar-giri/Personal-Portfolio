// import React from 'react'
// import "./About.css"
// import Card from '../Card/Card'
// import mern from '../../assets/mern.png'
// import dsa from '../../assets/dsa.png'
// import java from '../../assets/java.png'
// import {useGSAP} from '@gsap/react'
// import gsap from 'gsap'
// import { ScrollTrigger } from 'gsap/ScrollTrigger'   

// gsap.registerPlugin(ScrollTrigger)
// const About = () => {
//   useGSAP(()=>{
//     gsap.from(".circle",{
//       x:-100,
//       duration:1,
//       opacity:0,
//       stagger:1,
//       scrollTrigger:{
//         trigger:".circle",
//         scroller: "body",  
//         scrub:2,
//         markers:true,
//         start:"top 50%",
//         end:"top 20%"
//       }
//     })
//         gsap.from(".line",{
//       x:-100,
//       duration:1,
//       opacity:0,
//       stagger:1,
//       scrollTrigger:{
//       trigger:".circle",
//       scroller: "body",  
//       scrub:2,
//       markers:true,
//       start:"top 50%",
//       end:"top 20%"
//       }
//     })
//       gsap.from(".personalInfo h1",{
//       x:-100,
//       duration:1,
//       opacity:0,
//       scrollTrigger:{
//         trigger:".circle",
//         scroller: "body",  
//         scrub:2,
//         markers:true,
//         start:"top 50%",
//         end:"top 20%"
//       }
//     })
//       gsap.from(".personalInfo ul li",{
//       x:100,
//       duration:1,
//       opacity:0,
//       scrollTrigger:{
//         trigger:".circle",
//         scroller: "body",  
//         scrub:2,
//         markers:true,
//         start:"top 50%",
//         end:"top 20%"
//       }
//     })
    

//       gsap.from(".education h1",{
//       x:-100,
//       duration:1,
//       opacity:0,
//       scrollTrigger:{
//         trigger:".circle",
//         scroller: "body",  
//         scrub:2,
//         markers:true,
//         start:"top 50%",
//         end:"top 20%"
//       }
//     })

//       gsap.from(".education ul li",{
//       x:100,
//       duration:1,
//       opacity:0,
//       scrollTrigger:{
//         trigger:".circle",
//         scroller: "body",  
//         scrub:2,
//         markers:true,
//         start:"top 50%",
//         end:"top 20%"
//       }
//     })

//       gsap.from(".skills h1",{
//       x:-100,
//       duration:1,
//       opacity:0,
//       scrollTrigger:{
//         trigger:".circle",
//         scroller: "body",  
//         scrub:2,
//         markers:true,
//         start:"top 50%",
//         end:"top 20%"
//       }
//     })

//       gsap.from(".skills ul li",{
//       x:100,
//       duration:1,
//       opacity:0,
//       scrollTrigger:{
//         trigger:".circle",
//         scroller: "body",  
//         scrub:2,
//         markers:true,
//         start:"top 50%",
//         end:"top 20%"
//       }
//     })

//   })



//   return (
//     <div id="About">
//       <div className="leftSide">
//         <div className="circle-line">
//           <div className="circle"></div>
//           <div className="line"></div>
//           <div className="circle"></div>
//           <div className="line"></div>
//           <div className="circle"></div>
//           {/* <div className="line"></div> */}
//         </div>
//         <div className="aboutDetails">
//           <div className="personalInfo">
//             <h1>Personal Info</h1>
//             <ul>
//               <li>
//                 <span>Name</span>: Vishal Kumar
//               </li>
//               <li>
//                 <span>Age</span>: 22 yrs
//               </li>
//               <li>
//                 <span>Gender</span>: Male
//               </li>
//               <li>
//                 <span>Language</span>: Hindi , English
//               </li>
//             </ul>
//           </div>
//           <div className="education">
//             <h1>Education</h1>
//             <ul>
//               <li>
//                 <span>DEGREE</span>: B-TECH
//               </li>
//               <li>
//                 <span>BRANCH</span>: COMPUTER SCIENCE AND ENGINEERING
//               </li>
//               <li>
//                 <span>CGPA</span>: 6.87
//               </li>
//                 </ul>
//           </div>
//           <div className="skills">
//             <h1>Skills</h1>
//             <ul>
//               <li>
//                MERN STACK WITH WEB DEVELOPMENT
//               </li>
//               <li>
//                 DSA
//               </li>
//               <li>
//                 JAVA
//               </li>
//               <li>
//                OBJECT ORIENTED PROGRAMMING 
//               </li>
//             </ul>
//           </div>
//         </div>
//       </div>
//       <div className="rightSide">
//       <Card title="MERN STACK WITH WEB DEVELOPMENT" image={mern}/>
//       <Card title="DSA" image={dsa}/>
//       <Card title="JAVA" image={java}/>
//       </div>


//     </div>
//   )
// }

// export default About


import React from 'react'
import "./About.css"
import Card from '../Card/Card'
import mern from '../../assets/mern.png'
import dsa from '../../assets/dsa.png'
import java from '../../assets/java.png'
import {useGSAP} from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'   

gsap.registerPlugin(ScrollTrigger)

const About = () => {
  useGSAP(()=>{
    gsap.from(".circle",{
      x:-100,
      duration:1,
      opacity:0,
      stagger:1,
      scrollTrigger:{
        trigger:".circle",
        scroller: "body",  
        scrub:2,
        start:"top 50%",
        end:"top 20%"
      }
    })
    gsap.from(".line",{
      x:-100,
      duration:1,
      opacity:0,
      stagger:1,
      scrollTrigger:{
        trigger:".circle",
        scroller:"body",  
        scrub:2,
        start:"top 50%",
        end:"top 20%"
      }
    })
    gsap.from(".personalInfo h1",{
      x:-100,
      duration:1,
      opacity:0,
      scrollTrigger:{
        trigger:".circle",
        scroller:"body",  
        scrub:2,
        start:"top 50%",
        end:"top 20%"
      }
    })
    gsap.from(".personalInfo ul li",{
      x:100,
      duration:1,
      opacity:0,
      scrollTrigger:{
        trigger:".circle",
        scroller:"body",  
        scrub:2,
        start:"top 50%",
        end:"top 20%"
      }
    })
    gsap.from(".education h1",{
      x:-100,
      duration:1,
      opacity:0,
      scrollTrigger:{
        trigger:".circle",
        scroller:"body",  
        scrub:2,
        start:"top 50%",
        end:"top 20%"
      }
    })
    gsap.from(".education ul li",{
      x:100,
      duration:1,
      opacity:0,
      scrollTrigger:{
        trigger:".circle",
        scroller:"body",  
        scrub:2,
        start:"top 50%",
        end:"top 20%"
      }
    })
    gsap.from(".skills h1",{
      x:-100,
      duration:1,
      opacity:0,
      scrollTrigger:{
        trigger:".circle",
        scroller:"body",  
        scrub:2,
        start:"top 50%",
        end:"top 20%"
      }
    })
    gsap.from(".skills ul li",{
      x:100,
      duration:1,
      opacity:0,
      scrollTrigger:{
        trigger:".circle",
        scroller:"body",  
        scrub:2,
        start:"top 50%",
        end:"top 20%"
      }
    })
  })

  return (
    <div id="About">
      <div className="leftSide">
        <div className="circle-line">
          <div className="circle"></div>
          <div className="line"></div>
          <div className="circle"></div>
          <div className="line"></div>
          <div className="circle"></div>
        </div>
        <div className="aboutDetails">
          <div className="personalInfo">
            <h1>Personal Info</h1>
            <ul>
              <li><span>Name</span>: Vishal Kumar</li>
              <li><span>Age</span>: 22 yrs</li>
              <li><span>Gender</span>: Male</li>
              <li><span>Language</span>: Hindi , English</li>
            </ul>
          </div>
          <div className="education">
            <h1>Education</h1>
            <ul>
              <li><span>DEGREE</span>: B-TECH</li>
              <li><span>BRANCH</span>: COMPUTER SCIENCE AND ENGINEERING</li>
              <li><span>CGPA</span>: 6.87</li>
            </ul>
          </div>
          <div className="skills">
            <h1>Skills</h1>
            <ul>
              <li>MERN STACK WITH WEB DEVELOPMENT</li>
              <li>DSA</li>
              <li>JAVA</li>
              <li>OBJECT ORIENTED PROGRAMMING</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="rightSide">
        <Card title="MERN STACK WITH WEB DEVELOPMENT" image={mern}/>
        <Card title="DSA" image={dsa}/>
        <Card title="JAVA" image={java}/>
      </div>
    </div>
  )
}

export default About
