import "./about.css";
import Image from "/src/image/img.jpg";


function About() {
  return (
    <div className="about-containermx-auto flex flex-col justify-center items-center px-4 lg:px-0 mb-10">
            {/* ABOUT SECTION */}
      <div className="content-box flex flex-col lg:flex-row justify-center items-center gap-10 lg:gap-20 mt-20 w-full max-w-6xl ">
      
       {/* Image tag */}
              <div className="lg:w-1/2 flex justify-center items-center">
                <img className="w-90 h-100 rounded-lg sm:w-120 sm:h-130  lg:w-90 lg:h-90 lg:rounded-full object-cover shadow-[0_0_40px_#0ef]" src={Image} alt="" />
              </div>
      
              {/* My Data */}
              <div className="flex flex-col justify-center items-start text-left gap-4 lg:w-1/2">
                
                <h1 className="text-white  text-5xl">About <span className="text-sky-500">Me</span></h1>
                <h3 className="text-white font-medium text-3xl mt-4">Web DeveLoper</h3>
                <p className="text-white font-medium text-[20px] mt-4">
I am passionate about learning and discovering new things.
I have a keen interest in computer programming and web development.
I strive to improve my skills every day.
Hard work and consistency guide me toward success.
I enjoy working in teams and sharing experiences with others.
I am interested in problem-solving and working on new ideas.
I like staying updated with the latest trends in technology.
Learning and helping others are important parts of my life.
I have a positive mindset and face challenges with determination.
I always aim to perform at my best in everything I do.</p>

                <div className="flex mt-8  justify-center items-center">
                  <p className=" md:text-2xl flex justify-center items-center  px-10 py-4 rounded-4xl bg-sky-500 text-white font-bold  ">
Let's Work Togather  👋
                  </p>
                  
                </div>
              </div>
             
            </div>
    </div>
  )
}

export default About;