
import "./contact.css";
import { IoSend } from "react-icons/io5";
import { FiPhoneCall } from "react-icons/fi";
import { FaFacebookF, FaWhatsapp, FaInstagram} from "react-icons/fa";
import { CiLinkedin } from "react-icons/ci";

function Contect(){
  return (
       <div className="about-container mx-auto  flex-col flex justify-center items-center px-4 lg:px-0 mb-10">
                       {/* ABOUT SECTION */}
                 <div className="content-box flex flex-col lg:flex-row justify-center items-center gap-10 lg:gap-20 mt-20 lg:mt-32 w-full max-w-6xl ">
                 
                  {/* Contact Me tag */}
   <div className="flex flex-col justify-center items-start text-left lg:w-1/2">
   <h1 className="text-white  text-4xl mx-auto">Contact <span className="text-sky-500">Me</span></h1>
   <h3 className="text-white font-medium text-2xl my-2">Let's Work Together</h3>
   <p className="text-white font-medium text-[20px] ">I’m always open to discuss your projects or collaborate on new ideas.
Feel free to reach out to me via email or social media.
I’ll respond as soon as possible to your queries.
Let’s build something amazing together!</p>

<div className="font-medium text-[20px] mt-4 ">
<p className="text-sky-500 flex gap-2 justify-center items-center"><IoSend /> <span className="text-white ">hasanmughal@gmail.com</span></p>
</div>

<div className="font-medium text-[20px] ">
<p className="text-sky-500 flex gap-2 justify-center items-center"><FiPhoneCall /> <span className="text-white ">03498941876</span></p>
</div>
{/* Social Icons */}
          <div className="flex mt-8 text-[24px] gap-6">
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
   </div>
                 
                         {/*Contact Form*/}
                         <div className=" flex flex-col justify-center items-start text-left gap-4 lg:w-1/2">
                         <div className="w-full h-auto  ">
                      <form className="gap-2" action="">
                        <input type="text" placeholder="Enter Your Name" className="text-white bg-[grey] border-0 outline-0 px-4 py-2 w-full rounded-md text-[18px] my-1" />
                        <input type="text" placeholder="Enter Your Email" className="text-white bg-[grey] border-0 outline-0 px-4 py-2 w-full rounded-md text-[18px] my-1" />
                        <input type="text" placeholder="Enter Your Phone" className="text-white bg-[grey] border-0 outline-0 px-4 py-2 w-full rounded-md text-[18px] my-1" />
                        <input type="text" placeholder="Enter Your Subject" className="text-white bg-[grey] border-0 outline-0 px-4 py-2 w-full rounded-md text-[18px] my-1" />
                        <textarea type="text" placeholder="Enter Your Message" className="text-white bg-[grey] border-0 outline-0 px-4 py-2 w-full h-25 rounded-md text-[18px] my-1" />
                        <input className=" border-0 outline-0 px-4 py-2 w-full  rounded-full text-[18px] my-1 bg-sky-500 text-white font-medium shadow-[0_0_5px_#0ef] hover:shadow-[0_0_10px_#0ef] transition" type="submit" value="Submit" />
                        </form>     
                           </div>
                           
           
                           
                         </div>
                        
                       </div>
               </div>
    )
}

export default Contect;