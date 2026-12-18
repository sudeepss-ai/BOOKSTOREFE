import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import { Card } from "flowbite-react";
import Footer from "../components/Footer";

import { toast } from "react-toastify";
import { getLimitedBooks } from "../services/AllApi";


const Home = () => {

  const[limitedBook,setLimitedBook] = useState([])
 
  const getLimBook = async()=>{
    try {
      let apiResponse = await getLimitedBooks()
      console.log(apiResponse)
      if (apiResponse.status==200){
                setLimitedBook(apiResponse.data)
    }else{
      toast.error("Something went wrong while fecthing data");
    }}
     catch (error) {
      console.log(error)
      toast.error("Something went wrong while fecthing data");
    }
  }
  useEffect(()=>{
        getLimBook()
    },[])
  return (
    <div className="">
      <Header />
      <div
        className="h-[70vh] w-full bg-cover bg-center bg-fixed"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1532012197267-da84d127e765?fm=jpg&q=60&w=3000')",
        }}
      >
        <div className=" flex flex-col items-center justify-center h-full bg-black/40">
          <h1 className="text-white font-bold text-5xl" >
            Wonderful Gifts
          </h1>
          <p className="text-white text-md ">
            Give your family and friends a book
          </p>
          <input type="text"  placeholder="Search Books" className="bg-white rounded-3xl ps-3 p-2  w-116 mt-10"/>
          <FontAwesomeIcon icon={faMagnifyingGlass}
            className="text-blue-700 ms-105 relative bottom-7 "
          />
        </div>
      </div>

     <div className="text-center mt-10">
  <h3>
    NEW ARRIVALS
  </h3>

  <h1 className="text-2xl">
    Explore Our Latest Collections
  </h1>

  {/* Books flex container */}
  <div className="flex mt-6 max-w-5xl mx-auto">

    {limitedBook.map((eachItem) => (
      <Card
        key={eachItem.id}
        className="w-70 h-99 mx-auto mt-8 bg-white dark:bg-white shadow-2xl border-0"
      >

        <img
          src={eachItem.imgURL}
          alt={eachItem.title}
          className="h-60  w-60 mt-2"
        />

        <div className="text-center p-2">
          <h5 className="text-md font-bold text-gray-900 line-clamp-1">
            {eachItem.title}
          </h5>

          <p className="text-sm text-gray-500 mt-2 line-clamp-2">
            {eachItem.abstract}
          </p>

          <p className="mt-1 mb-2 text-lg font-bold text-blue-800">
            ₹{eachItem.price}
          </p>
        </div>

      </Card>
    ))}

  </div>

  <button className="bg-blue-800 px-5 py-2 text-white border-2 border-blue-800 mt-10 mb-10 hover:bg-white hover:text-blue-800 transition">
    Explore More
  </button>
</div>

      <div className="flex flex-row mt-18 gap-10 mx-40 mb-15">
        <div >
          <h3 className="text-center">FEATURED AUTHORS</h3>
        <h1 className="text-2xl text-center mb-6 ">Captivates with every word</h1>
        <p className="mb-4 text-justify text-lg leading-6">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Nesciunt fuga nostrum illum distinctio eum quidem recusandae soluta aliquam laboriosam odit quas, nam molestias fugiat culpa rem nulla iste? Modi, molestias. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sunt earum possimus accusantium necessitatibus id neque soluta quibusdam explicabo laborum? Deserunt vel quia voluptates dicta incidunt illo fuga pariatur sequi error.</p>
        <p className="mb-4 text-justify text-lg leading-6">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Nesciunt fuga nostrum illum distinctio eum quidem recusandae soluta aliquam laboriosam odit quas, nam molestias fugiat culpa rem nulla iste? Modi, molestias. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sunt earum possimus accusantium necessitatibus id neque soluta quibusdam explicabo laborum? Deserunt vel quia voluptates dicta incidunt illo fuga pariatur sequi error.</p>
        

        </div>
        <img className="w-full h-90 mt-8" src="https://thumbs.dreamstime.com/b/portrait-male-african-american-professional-possibly-business-executive-corporate-ceo-finance-attorney-lawyer-sales-stylish-155546880.jpg" alt="" />
      </div>

      <div className="text-center mt-20">
        <h3>TESTIMONIALS</h3>
        <h1 className="text-2xl">See What Others Are Saying</h1>

        <img className="border-0 rounded-full mx-auto w-40 h-40 mt-5 mb-3" src="https://images.pexels.com/photos/2381069/pexels-photo-2381069.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500" alt="" />
          <p className="text-lg">Treesa Joseph</p>
          <p className="mb-9 mt-3 text-justify mx-40 text-lg">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Labore perspiciatis porro eveniet. Optio necessitatibus provident autem, quam qui, dicta molestiae quis quia deleniti aliquam magnam temporibus mollitia ex repellendus! Dicta. Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequuntur, deserunt optio eum dolorum iure consectetur quia facilis porro modi placeat ea quis explicabo maxime voluptatum unde animi nemo aperiam quos!</p>
      </div>
      <Footer />
    </div>
  );
};

export default Home;