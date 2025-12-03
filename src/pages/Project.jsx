import "./Projact.css";

import Image from "/src/image/img.jpg";
import project1 from "/src/image/pro1.png";
import project2 from "/src/image/pro2.png";
import project3 from "/src/image/pro3.png";

function Project() {
  return (
    <div className="about-containermx-auto flex flex-col justify-center items-center px-4 lg:px-0 mb-10">
      {/* ABOUT SECTION */}
      <div className="content-box flex flex-col-reverse lg:flex-row justify-center items-center gap-10 lg:gap-20 mt-20 lg:mt-30 w-full max-w-6xl mx-auto">



        {/* My Data */}
        <div className="flex flex-col justify-center items-start text-left gap-1 lg:w-1/2">

          <h1 className="text-white  text-5xl">Recent <span className="text-sky-500">Project</span></h1>
          <h3 className="text-white font-medium text-3xl my-3">Web DeveLoper</h3>

          <p className="text-white font-medium  text-[18px]">
            <span className="text-white  text-2xl">Portfolio Website</span> – React + Tailwind
          </p>
          <p className="text-white font-medium text-[18px]">
            <span className="text-white  text-2xl">Business Landing Page </span> – Responsive UI
          </p>
          <p className="text-white font-medium text-[18px]">
            <span className="text-white  text-2xl">Login System </span> – PHP + MySQL
          </p>
          <p className="text-white font-medium text-[18px]">
            <span className="text-white  text-2xl">E-commerce UI </span> – Front-end Only
          </p>


        </div>
        {/* Image tag */}
        <div className="lg:w-1/2 flex justify-center items-center">
          <img className="w-90 h-100 rounded-lg sm:w-120 sm:h-130  lg:w-70 lg:h-70 lg:rounded-full object-cover shadow-[0_0_40px_#0ef]" src={Image} alt="" />
        </div>
      </div>
      {/* Second Section */}
      <div className="w-[99%]  h-auto border border-sky-500 rounded-md p-4 flex  lg:flex-row flex-cols items-center justify-center mt-20 mx-auto">
        <div className=" flex-col lg:flex-row flex justify-center items-center gap-4 ">
          <div className="w-full  h-auto p-3 border border-white rounded-md flex-col flex justify-start items-center">
            <div className="w-full h-auto   p-3 bg-[white] rounded-md flex justify-center items-center">
              <img className="w-full h-auto  object-cover rounded-md" src={project1} alt="Project 1" />
            </div>
            <p className="text-white my-3 font-medium">🏠Design Your House UI Details:</p>
            <p className="text-white mt-2 text[12px]">
              The top bar contains the company LOGO and main site navigation links (Bedroom, Kitchen, etc.).
              Hero Section: A large, impactful image and the main title, "DESIGN YOUR HOUSES," grab visitor attention immediately.
              Key Actions: The page pushes visitors toward goals using two clear Call-to-Action (CTA) buttons: "WATCH MORE" and "SUBSCRIBE."
              Accessibility: The "login" button is easily accessible in the top-right corner for quick account access.
              Introduction: The central text provides a brief value proposition or summary of the company's service.</p>
          </div>

          <div className="w-full  h-auto p-3 border border-white rounded-md flex-col flex justify-center items-center">
            <div className="w-full h-auto   p-3 bg-[white] rounded-md flex justify-center items-center">
              <img className="w-full h-auto  object-cover rounded-md" src={project2} alt="Project 1" />
            </div>
            <p className="text-white my-3 font-medium">🏜️ Desert Information Summary</p>
<p className="text-white mt-2 ">
 The page focuses on the "Famous Desert," with introductory text specifically about the Sahara Desert.
Navigation: Essential links like HOME, ABOUT, and CONTACT are in the top-right for easy site movement.
Content Cards: Four large, visually appealing cards are used to showcase related Gobi Desert content (likely other deserts or travel topics).
Call-to-Action: The "Explore" button prompts the user to scroll down or visit a more detailed list of desert content.
Design: It utilizes a two-column layout where the left side introduces the topic and the right side displays related content blocks (cards).</p>
          </div>

          <div className="w-full  h-auto p-3 border border-white rounded-md flex-col flex justify-center items-center">
            <div className="w-full h-auto   p-3 bg-[white] rounded-md flex justify-center items-center">
              <img className="w-full h-auto  object-cover rounded-md" src={project3} alt="Project 1" />
            </div>
            <p className="text-white my-3 font-medium">📝 Sign Up/Registration Form Summary</p>
         <p className="text-white mt-2 ">
Goal: The form registers new users by collecting essential information like Name, Email, and Password.
Password Requirement: It demands a password creation and confirmation to verify the user's secret access key.
Helpful Features: The "Remember me" option saves the user time by keeping them logged in across sessions.
Recovery Method: The "Forgot password" link is essential for users to regain access if they lose their credentials.
Interface Navigation: The link at the bottom allows existing users to quickly switch to the separate Login Form.</p>
          </div>
        </div>
      </div>
      <div className="flex mt-8  justify-center items-center">
        <p className=" md:text-2xl flex justify-center items-center  px-10 py-4 rounded-4xl bg-sky-500 text-white font-bold  ">
          Let's Work Togather  👋
        </p>

      </div>
    </div>
  )
}

export default Project;