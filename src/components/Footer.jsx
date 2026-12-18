import React from 'react'
import { faFacebook, faInstagram, faXTwitter } from '@fortawesome/free-brands-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

const Footer = () => {
  return (
    <>
    

<div className="bg-slate-900 text-white grid grid-cols-1 md:grid-cols-3 gap-10 px-12 py-8">

 
  <div>
    <h2 className="text-lg mb-5">ABOUT US</h2>

    <p className="text-lg leading-8 text-justify">
      Lorem ipsum dolor sit amet, consectetur adipisicing elit.
      Cupiditate dolorem veniam deserunt quisquam eius ad hic
      maxime dicta ipsum nemo itaque necessitatibus quas nobis,
      illum voluptate, pariatur recusandae alias harum!
    </p>
  </div>


  <div className="flex flex-col justify-center ms-15">
    <h2 className="text-lg mb-6">NEWSLETTER</h2>

    <p className="text-lg mb-3">
      Stay updated with our latest trends
    </p>

    <div className="flex">
      <input
        className="bg-white text-black px-3 py-3 w- outline-none"
        type="email"
        placeholder="Email ID"
      />

      <button className="bg-yellow-400 text-black px-4 text-2xl">
        →
      </button>
    </div>
  </div>

 
  <div>
    <h2 className="text-lg mb-5">FOLLOW US</h2>

    <p className="text-lg mb-4">Let us be social</p>

    <div className="flex gap-5 text-xl">
 <FontAwesomeIcon icon={faInstagram} className='text-xl' />
           <FontAwesomeIcon icon={faXTwitter} className='text-xl' />
           <FontAwesomeIcon icon={faFacebook} className='text-xl' />
    </div>
  </div>
</div>
<div className='text-center text-xs bg-black text-white py-2'>
  <h1>Copyright © 2023 All rights reserved | This website is made with by 💛 Amiya kiran</h1>
</div>
    </>
  )
}

export default Footer