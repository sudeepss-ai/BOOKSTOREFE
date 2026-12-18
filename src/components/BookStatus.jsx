import React, { useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import { deleteBook, getBookStatus } from '../services/AllApi'
import { Card } from 'flowbite-react'

const BookStatus = () => {

  const [booksToSell,setBooksToSell] = useState([])

  const getBooksToSell=async()=>{
    try {
      
      let apiResponse = await getBookStatus()
      if(apiResponse.status==200){
        setBooksToSell(apiResponse.data)
      }else{
        toast.error(apiResponse.response.data.message)
      }


    } catch (error) {
      console.log(error)
      toast.error('Something went wrong')
    }
  }

  useEffect(()=>{
    getBooksToSell()
  },[])

  const onDeleteClick = async(id)=>{
    try {
      
      let apiResponse = await deleteBook(id)
      if(apiResponse.status==200){
        toast.success('Book deleted')
        getBooksToSell()
      }else{
        toast.error(apiResponse.response.data.message)
      }

    } catch (error) {
      console.log(error)
      toast.error('Something went wrong while deleting book')
    }
  }

  return (
     <div className='m-15'>
  
           {booksToSell.length > 0 ? (

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-7">

          {booksToSell.map((eachItem) => (

            <Card
              key={eachItem._id}
              className="!bg-white !border !border-gray-200 !rounded-xl !shadow-md hover:!shadow-lg transition-all duration-300 hover:-translate-y-1"
            >

              <div className="h-56 w-full flex justify-center items-center bg-white">
                <img
                  src={eachItem.imgURL}
                  alt={eachItem.title}
                  className="h-full w-full object-contain"
                />
              </div>

              <div className="text-center w-full">

                <h5 className="text-lg font-bold text-black line-clamp-1">
                  {eachItem.title}
                </h5>

                <p className="text-sm text-gray-600 mt-3 line-clamp-3">
                  {eachItem.abstract}
                </p>

                <div className="border-t border-gray-200 mt-4 pt-4">

                  <p className="text-xl font-bold text-black">
                    ₹{eachItem.price}
                  </p>

                  {eachItem?.buyerMail =="" ?<button onClick={()=>onDeleteClick(eachItem._id)} className='border px-3 mt-2 rounded-md bg-red-500'>Delete</button> :<h4>Sold</h4>}

                </div>

              </div>

            </Card>

          ))}

        </div>

      ) : (

        <div className="flex justify-center items-center flex-col min-h-[65vh]">

          <img
            src="https://i.pinimg.com/originals/b4/13/34/b41334a036d6796c281a6e5cbb36e4b5.gif"
            alt="No books purchased"
            className="w-64 h-64 object-contain"
          />

          <h1 className="font-bold text-2xl text-black text-center mt-4">
            No Books Purchased Yet
          </h1>

          <p className="text-gray-600 mt-2 text-center">
            Start exploring and find your next favourite book!
          </p>

        </div>

      )}
    </div>
  )
}

export default BookStatus