import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { Link } from 'react-router-dom'
import { Card } from 'flowbite-react'

import { toast } from 'react-toastify'
import { getAllBooks } from '../services/AllApi'


const Books = () => {

  const [bookData,setBookData]= useState([])
  const [token , setToken] = useState(null)
  const [search,setSearch] = useState('')
  const [categories,setCategories]= useState([])
  const [duplicateBooks,setDuplicateBooks] = useState([])

  useEffect(()=>{
    let tkn = localStorage.getItem('token')
    if(tkn){
      setToken(tkn)
      getBookData()
    }
  },[search])     

  useEffect(() => {
  getBookData();
}, []);
  const getBookData = async()=>{
    try {
      let apiResponse = await getAllBooks(search);
           
      
            if (apiResponse.status == 200) {
              setBookData(apiResponse.data)
              setDuplicateBooks(apiResponse.data)

              let allCat = []
              apiResponse.data.forEach((eachData)=>{
                if(!allCat.includes(eachData.category)){
                  allCat.push(eachData.category)
                }
              })
              setCategories(allCat)
             
            } else {
              toast.error("Something went wrong while fetching data");
            }
      
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong while fecthing data");
    }
  }

  const filterByCat = (cat)=>{
    setBookData(duplicateBooks.filter((eachBook)=>eachBook.category== cat))
  }
  
  return (
        <div>
      <Header />

     {
      token ? <>
       <div className='flex justify-center items-center flex-col'>

        <h1 className='mt-5 text-3xl font-medium'>
          Collections
        </h1>

        <div className='flex my-8 w-full justify-center items-center'>

          <input
          onChange={(e)=> setSearch(e.target.value)}
            className='border border-gray-200 placeholder-gray-300 p-2 md:w-1/4 w-1/2 outline-none'
            placeholder='Search By Title'
            type="text"
          />

          <button  className='bg-blue-900 text-white py-2 px-3 shadow hover:border hover:border-blue-900 hover:text-blue-900 hover:bg-white'>
            Search
          </button>

        </div>

      </div>

      <div className='flex flex-col md:flex-row md:py-10 md:px-20 p-5 gap-8'>

       
        <div className='w-full md:w-1/4'>

          <h1 className='text-2xl font-medium'>
            Filters
          </h1>

          <div className='flex flex-col gap-3 my-3'>
            <label
              onClick={getBookData}
                className='flex items-center gap-3 cursor-pointer text-md'
              >
                <input
                  type="radio"
                  name="category"
                  
                />
                All Books

              
              </label>

            { 
              categories.map((eachData)=>(
                <label
               onClick={()=>filterByCat(eachData)}
                className='flex items-center gap-3 cursor-pointer text-md'
              >
                <input
                  type="radio"
                  name="category"
                  
                /> {eachData}

              
              </label>
              ))
            }

          </div>

        </div>

      
        
<div className='w-full md:w-3/4'>

  <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8'>

    {
      bookData?.map((eachData) => (
        <Card
          
          className="w-full bg-white dark:bg-white shadow-2xl border-0 rounded-xl overflow-hidden hover:shadow-2xl transition-shadow"
        >

          <div className='h-64 w-full flex justify-center items-center bg-gray-50 p-2'>
            <img
              src={eachData.imgURL}
              alt={eachData.title}
              className="h-full w-full object-contain"
            />
          </div>

        
          <div className="text-center p-4 bg-white">

            <h5 className="text-lg font-bold text-gray-900 line-clamp-1">
              {eachData.title}
            </h5>

            <p className="text-sm text-gray-500 mt-1">
              {eachData.author}
            </p>

            <p className="text-sm text-gray-600 mt-3 line-clamp-3 min-h-15">
              {eachData.abstract}
            </p>

            <p className="mt-3 text-lg font-semibold text-blue-900">
              ₹{eachData.discountedPrice || eachData.price}
            </p>
            {
              eachData?.buyerMail == ""? <Link to={`/${eachData._id}/book`}>View</Link> : <h4>Sold</h4>
            }

          </div>

        </Card>
      ))
    }

  </div>

</div>

      </div>
      </>:  <div className='w-70 ms-155 mt-10 mb-10'>
     <img src="https://cdn-icons-gif.flaticon.com/11255/11255957.gif" alt="" />
      <h1 className='text-2xl w-200'>Please <Link to={'/login'} className='text-red-500 underline'>Login</Link> To Explore More</h1>
     </div>
     }

      <Footer />
    </div>
  )
}

export default Books