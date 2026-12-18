import React from 'react'
import Header from '../components/Header'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faEnvelope, faLocationDot, faPaperPlane, faPhone } from '@fortawesome/free-solid-svg-icons'
import Footer from '../components/Footer'

const Contact = () => {
  return (
    <div>

      <Header/>
      <div>
        <h1 className='text-center text-3xl font-normal mt-7'>Contacts</h1>
        <p className='text-center mx-30 my-7'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Similique ex dolorem dolor libero ad illo beatae suscipit aliquid atque, vel deserunt nisi quasi! Rerum rem accusantium voluptas, laboriosam necessitatibus nemo!
        Repellendus voluptate nihil repellat sunt placeat quas suscipit obcaecati doloribus ipsum? Molestias ipsam impedit tempora voluptas, minus, aliquam vel sequi quam exercitationem reprehenderit fuga laboriosam labore, a non illo obcaecati.</p>

        <div className='flex justify-evenly mt-15'>
          <h1><FontAwesomeIcon icon={faLocationDot} /> 123 Main Street. Apt 4B,  <br />
          Anytown, CA 91234</h1>
          <h1><FontAwesomeIcon icon={faPhone} />+91 8089524738</h1>
          <h1><FontAwesomeIcon icon={faEnvelope} /> Bookstore@gmail.com</h1>
        </div>

       <div className='flex gap-10 justify-center mt-10 mb-10'>
         <div className='bg-gray-200 flex flex-col gap-2 w-112 p-5'>
          <h1 className='text-center mb-3'>Send me Message</h1>
          <input className='bg-white w-100 p-1' type="text" placeholder='Name' />
          <input className='bg-white w-100 p-1' type="text" placeholder='Email id' />
         <textarea className='bg-white p-1 w-100 h-35' placeholder='Message' name="" id=""></textarea>
          <button className='text-white bg-black p-3 mt-3 w-100'>Send <FontAwesomeIcon icon={faPaperPlane} /></button> 
          
        </div>
        <div>
          <iframe className='w-110 h-93' src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d62865.55832720463!2d76.30948095113634!3d10.008813464705792!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b080c8e94a07a07%3A0x49921cdfae82660!2sKakkanad%2C%20Keralam!5e0!3m2!1sen!2sin!4v1794805532232!5m2!1sen!2sin" width="600" height="450" ></iframe>
        </div>
       </div>

      </div>

      <Footer/>

    </div>
  )
}

export default Contact