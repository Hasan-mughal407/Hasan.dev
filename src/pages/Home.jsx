import "./home.css";
import { GrFormNextLink } from "react-icons/gr";
import { FaFacebookF, FaWhatsapp, FaDownload, FaInstagram } from "react-icons/fa";
import { CiLinkedin } from "react-icons/ci";
import Image from "/src/image/img.jpg";
import project1 from "/src/image/pro1.png";
import project2 from "/src/image/pro2.png";
import service1 from "/src/image/ser1.webp";
import service2 from "/src/image/ser2.webp";

function Home() {
  return (
    <div className="container mx-auto flex flex-col justify-center items-center px-4 lg:px-0 mb-10">

      {/* ===== First Section ===== */}
      <div className="flex flex-col-reverse lg:flex-row justify-center items-center gap-10 lg:gap-20 mt-20 w-full max-w-6xl lg:my-25">

        {/* Text / Info */}
        <div className="flex flex-col justify-center items-start text-left gap-4 lg:w-1/2">
          <p className="text-white font-medium text-2xl">Hello, It's Me</p>
          <h1 className="text-sky-500 lg:text-5xl font-bold">Hasan Shafiq</h1>
          <p className="text-white font-medium text-2xl">
            And I'm a <span className="text-sky-300">Developer</span>
          </p>
          <p className="text-white mt-3 text-[18px]">
            I create modern, responsive and user-friendly websites using React, JavaScript, Tailwind CSS and PHP. I love to build clean UI and smooth user experience for clients and businesses.
          </p>

          {/* Social Icons */}
          <div className="flex mt-4 text-[24px] gap-4">
            <a href="https://www.facebook.com/share/1KiWcmaaLA/" className="w-10 h-10 text-[24px] rounded-full flex justify-center items-center border border-sky-500 text-sky-500 hover:bg-sky-500 hover:text-white hover:shadow-[0_0_20px_#0ef] transition">
              <FaFacebookF />
            </a>
            <a href="http://wa.me/923498941876" className="w-10 h-10 rounded-full flex justify-center items-center border border-sky-500 text-sky-500 hover:bg-sky-500 hover:text-white hover:shadow-[0_0_20px_#0ef] transition">
              <FaWhatsapp />
            </a>
            <a href="https://www.instagram.com/hasanshafiq5?igsh=MWxkcWl4em45cXJpcw==" className="w-10 h-10 rounded-full flex justify-center items-center border border-sky-500 text-sky-500 hover:bg-sky-500 hover:text-white hover:shadow-[0_0_20px_#0ef] transition">
              <FaInstagram />

            </a>
            <a href="https://www.linkedin.com/in/hasan-mughal-aa634b371?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" className="w-10 h-10 rounded-full flex justify-center items-center border border-sky-500 text-sky-500 hover:bg-sky-500 hover:text-white hover:shadow-[0_0_20px_#0ef] transition">
              <CiLinkedin />
            </a>
          </div>

          {/* Download CV */}
          <div className="mt-4">
            <a href="/pablic/HASAN.pdf" download="HASAN_CV.pdf"
              className="flex justify-center items-center gap-2 px-6 py-3 rounded-full bg-sky-500 text-white font-medium hover:shadow-[0_0_50px_#0ef] transition">
              <FaDownload /> Download CV
            </a>
          </div>
        </div>

        {/* Image */}
        <div className="lg:w-1/2 flex justify-center items-center">
          <img
            className=" w-90 h-100 rounded-lg sm:w-120 sm:h-130  lg:w-90 lg:h-90 lg:rounded-full object-cover shadow-[0_0_40px_#0ef]"
            src={Image}
            alt="Hasan Shafiq"
          />
        </div>
      </div>

      {/* ===== Second Section ===== */}
      <div className="flex flex-col lg:flex-row justify-center items-start gap-10 lg:gap-10 mt-20 w-full max-w-6xl">

        {/* About Me */}
        <div className="w-full lg:w-[25%] h-auto sm:h-70 border border-sky-500 rounded-lg p-3 flex flex-col">
          <h1 className="text-white text-3xl font-bold mb-1">About <span className="text-sky-500">Me</span></h1>
          <h3 className="text-white text-2xl font-medium mb-1"><span className="text-sky-500">Web</span> Developer</h3>
          <p className="text-white text-[18px]  font-medium">
            I’m a passionate Front-End Developer who loves turning ideas into real websites.
          </p>
        </div>

        {/*  Recent Projects */}
        <div className="w-full lg:w-1/2  h-auto sm:h-70 border border-sky-500 rounded-md p-4 flex flex-col items-center">
          <h1 className="text-white text-3xl font-bold mb-4">Recent <span className="text-sky-500">Project</span></h1>
          <div className=" flex-col lg:flex-row flex justify-center items-center gap-4 ">

            <div className="w-full lg:w-50 h-auto lg:h-45 p-3 border border-white rounded-md flex-col flex justify-center items-center">
              <div className="w-full lg:w-48 h-auto lg:h-30 p-3 bg-[white] rounded-md flex justify-center items-center">
                <img className="w-full lg:w-46  object-cover rounded-md" src={project1} alt="Project 1" />
              </div>
              <p className="text-white mt-2 font-medium">Design Your House UI</p>
            </div>

            <div className="w-full lg:w-50 h-auto lg:h-45 p-3 border border-white rounded-md flex-col flex justify-center items-center">
              <div className="w-full lg:w-48 h-auto lg:h-30 p-3 bg-[white] rounded-md flex justify-center items-center">
                <img className="w-full lg:w-46  object-cover rounded-md" src={project2} alt="Project 1" />
              </div>
              <p className="text-white mt-2 font-medium">Femous Desert</p>
            </div>
          </div>

        </div>

        {/* Services */}
        <div className="w-full lg:w-1/3 h-auto sm:h-70 border border-sky-500 rounded-md p-4 flex flex-col items-center">
          <h1 className="text-white text-3xl font-bold mb-4">My <span className="text-sky-500">Services</span></h1>
          <div className="flex justify-center items-center gap-4 flex-col lg:flex-row">
            <div className="w-full lg:w-32 h-auto lg:h-45 p-3 border border-white rounded-md flex-col flex justify-center items-center">
              <div className="w-full lg:w-28 h-auto lg:h-26 p-2 bg-white rounded-md flex justify-center items-center">
                <img className="w-40 lg:w-26  object-cover rounded-md" src={service1} alt="Project 1" />
              </div>
              <p className="text-white mt-2 font-medium">Web Developer</p>
            </div>
            <div className="w-full lg:w-32 h-auto lg:h-45 p-3 border border-white rounded-md flex-col flex justify-center items-center">
              <div className="w-full lg:w-28 h-auto lg:h-26  bg-white rounded-md flex justify-center items-center">
                <img className="w-40 lg:w-26  object-cover rounded-md" src={service2} alt="Project 1" />
              </div>
              <p className="text-white  mt-2 font-medium">React Developer</p>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
}

export default Home;
