import "./services.css";
import Image from "/src/image/img.jpg";
import service1 from "/src/image/ser1.webp";
import service2 from "/src/image/ser2.webp";
import services from "/src/image/services.jfif";
 import Html from "/src/image/html.png"
 import Css from "/src/image/css.png"
import Tailwind from "/src/image/tailwind.png"
import Bootstrap from "/src/image/bootstrap.webp"
import Javascript from "/src/image/js.png"
import React from "/src/image/react.webp"
import Github from "/src/image/github.webp"
import FrontEnt from "/src/image/web.png"

function Services(){
  return (

    <div className="about-containermx-auto flex flex-col justify-center items-center px-4 lg:px-0 mb-10">
                {/* SERVICES SECTION */}
          <div className="content-box flex flex-col-reverse lg:flex-row justify-center items-center gap-10 lg:gap-20 mt-30 mb-10 w-full max-w-6xl ">
          
           
          
                  {/* My Data */}
                  <div className="flex flex-col justify-center items-start text-left gap-4 lg:w-1/2">
                    
                    <h1 className="text-white  text-4xl">Services I  <span className="text-sky-500">Offered</span></h1>
                   
                    <p className="text-white font-medium text-[20px] mt-2">
    I’m a passionate Front-End Developer who loves turning ideas into real websites.</p>
    <div className="w-full h-auto  border border-sky-500 rounded-md p-4 flex flex-col items-center">
             
     <div className="flex justify-center items-center gap-4 flex-col lg:flex-row">
                <div className="w-full h-auto  p-3 border border-white rounded-md flex-col flex justify-center items-center">

                <div className="w-full h-auto  p-2 bg-white rounded-md flex justify-center items-center">
                  <img className="w-40   object-cover rounded-md" src={service1} alt="Project 1" />
                </div>
                <p className="text-white mt-2 font-medium">Web Developer</p>
                </div>
                <div className="w-full h-auto  p-3 border border-white rounded-md flex-col flex justify-center items-center">

                <div className="w-full h-auto  p-2 bg-white rounded-md flex justify-center items-center">
                  <img className="w-40 object-cover rounded-md" src={service2} alt="Project 1" />
                </div>
                <p className="text-white  mt-2 font-medium">React Developer</p>
                </div>
               
              </div> 
            </div>
     
                  </div>
                 {/* Image tag */}
                  <div className="lg:w-1/2 flex justify-center items-center">
                    <img className="w-90 h-100 rounded-lg sm:w-120 sm:h-130  lg:w-100 lg:h-100 lg:rounded-full object-cover shadow-[0_0_40px_#0ef]" src={Image} alt="" />
                  </div>
                </div>
               
                {/* Second Section */}
                
                <div className="flex flex-col lg:flex-row justify-center items-center gap-10 lg:gap-20 mt-20 w-full max-w-6xl">

                   <div className="lg:w-1/2 flex justify-center items-center">
                    <img className="w-120 h-auto rounded-lg   lg:w-100 lg:h-auto object-cover" src={services} alt="" />
                  </div>
                  
                <div className="lg:w-[80%]  w-full h-auto   border border-sky-500 rounded-lg p-3  gap-10 flex-wrap flex justify-center items-center">
                  <h1 className=" w-full font-bold text-white text-3xl mt-3">Skills and Specializations 🔍</h1>
                <div className="w-full lg:w-32  lg:h-45 h-auto  flex justify-center items-center p-3 border border-white rounded-md flex-col  ">
                <div className="w-full  lg:w-28  lg:h-26  h-auto  bg-white rounded-md flex justify-center items-center p-2">
                  <img className="w-40 lg:w-26  object-cover rounded-md" src={Html} alt="Project 1" />
                </div>
                <p className="text-white mt-2 font-medium">Html</p>
                </div>

                <div className="w-full lg:w-32 h-auto lg:h-45 p-3 border border-white rounded-md flex-col flex justify-center items-center">
                <div className="w-full lg:w-28 h-auto lg:h-26  bg-white rounded-md flex justify-center items-center p-2">
                  <img className="w-40 lg:w-26  object-cover rounded-md" src={Css} alt="Project 1" />
                </div>
                <p className="text-white  mt-2 font-medium">Css</p>
                </div>

                <div className="w-full lg:w-32 h-auto lg:h-45 p-3 border border-white rounded-md flex-col flex justify-center items-center">
                <div className="w-full lg:w-28 h-auto lg:h-26  bg-white rounded-md flex justify-center items-center p-2">
                  <img className="w-40 lg:w-26  object-cover rounded-md" src={Tailwind} alt="Project 1" />
                </div>
                <p className="text-white mt-2 font-medium">Tailwind</p>
                </div>

                <div className="w-full lg:w-32 h-auto lg:h-45 p-3 border border-white rounded-md flex-col flex justify-center items-center">
                <div className="w-full lg:w-28 h-auto lg:h-26  bg-white rounded-md flex justify-center items-center p-2">
                  <img className="w-40 lg:w-26  object-cover rounded-md" src={Bootstrap} alt="Project 1" />
                </div>
                <p className="text-white  mt-2 font-medium">Bootstrap</p>
                </div>

                <div className="w-full lg:w-32 h-auto lg:h-45 p-3 border border-white rounded-md flex-col flex justify-center items-center">
                <div className="w-full lg:w-28 h-auto lg:h-26  bg-white rounded-md flex justify-center items-center p-2">
                  <img className="w-40 lg:w-26  object-cover rounded-md" src={Javascript} alt="Project 1" />
                </div>
                <p className="text-white mt-2 font-medium">Javascript</p>
                </div>

                <div className="w-full lg:w-32 h-auto lg:h-45 p-3 border border-white rounded-md flex-col flex justify-center items-center">
                <div className="w-full lg:w-28 h-auto lg:h-26  bg-white rounded-md flex justify-center items-center p-2">
                  <img className="w-40 lg:w-26  object-cover rounded-md" src={React} alt="Project 1" />
                </div>
                <p className="text-white  mt-2 font-medium">React</p>
                </div>

                <div className="w-full lg:w-32 h-auto lg:h-45 p-3 border border-white rounded-md flex-col flex justify-center items-center">
                <div className="w-full lg:w-28 h-auto lg:h-26  bg-white rounded-md flex justify-center items-center p-2">
                  <img className="w-40 lg:w-26  object-cover rounded-md" src={Github} alt="Project 1" />
                </div>
                <p className="text-white  mt-2 font-medium">Github</p>
                </div>
               

              </div> 
              
                   
                   </div> 
                    <div className="flex mt-8  justify-center items-center">
                      <p className=" md:text-2xl flex justify-center items-center  px-10 py-4 rounded-4xl bg-sky-500 text-white font-bold  ">
    Let's Work Togather  👋
                      </p>
                      
                    </div>
        </div>
//    <div className="sevvices-container">
//                <div className="sevvices-container-box">
//                  <div className="sevvices-content-box">
//                    <h1 className="font-extrabold text-5xl">Services I Offered <span className="text-sky-600">Offered</span> 👋</h1>
//                    <br />
//                    <p className="">I’m a passionate Front-End Developer who loves turning ideas into real websites.</p>
//                    <br />
            
//                    <h1 className="font-bold text-4xl mt-5">Skills and Specializations 🔍</h1>
//                    <div className="skils">
//                      <div className="skill-img">
//                        <div className="skill-img1">
//                         <img src={Html} alt="" />
//                        </div>
//                        <h1 className="font-bold">HTML</h1>
//                      </div>
         
//                      <div className="skill-img">
//                        <div className="skill-img1">
//                         <img src={Css} alt="" />
//                        </div>
//                        <h1 className="font-bold">CSS</h1>
//                      </div>
         
//          <div className="skill-img">
//                        <div className="skill-img1">
//                         <img src={Tailwind } alt="" />
//                        </div>
//                        <h1 className="font-bold">TailWind</h1>
//                      </div>
         
//                      <div className="skill-img">
//                        <div className="skill-img1">
//                         <img src={Bootstrap } alt="" />
//                        </div>
//                        <h1 className="font-bold">BootStrap</h1>
//                      </div>
         
//                      <div className="skill-img">
//                        <div className="skill-img1">
//                         <img src={Javascript } alt="" />
//                        </div>
//                        <h1 className="font-bold">JavaScript</h1>
//                      </div>
         
//                      <div className="skill-img">
//                        <div className="skill-img1">
//                         <img src={React} alt="" />
//                        </div>
//                        <h1 className="font-bold">React</h1>
//                      </div>
         
//                      <div className="skill-img">
//                        <div className="skill-img1">
//                         <img src={Github} alt="" />
//                        </div>
//                        <h1 className="font-bold">GitHub</h1>
//                      </div>
         
         
//                    </div>
//                    <div className="web-img">
//           <img src={FrontEnt} alt="" />
//          </div>
         
// <h1 className="font-bold text-4xl mt-5">Working With Top & Modern Tech Stocks ✨</h1>
//          <div className="skils">

//                      <div className="skill-img2">
//                         <img src={Html} alt="" />
//                      </div>
         
//                      <div className="skill-img2">
//                         <img src={Css} alt="" />
//                      </div>
         
//          <div className="skill-img2">
//                         <img src={Tailwind } alt="" />
//                      </div>
         
//                      <div className="skill-img2">
//                         <img src={Bootstrap } alt="" />
//                      </div>
         
//                      <div className="skill-img2">
//                         <img src={Javascript } alt="" />
//                      </div>
         
//                      <div className="skill-img2">
//                         <img src={React} alt="" />
//                      </div>
         
//                      <div className="skill-img2">
//                         <img src={Github} alt="" />
//                      </div>
         
//                    </div>
// <div className="Lets">
// <b>Work Togather Let's 👋  </b>
// </div>
//                  </div>
         
//                  <SideBar />
//                </div>
//              </div>
  )
}

export default Services;