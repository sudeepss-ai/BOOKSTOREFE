import React, { useState } from "react";

import { toast } from "react-toastify";
import { addBook } from "../services/AllApi";

const SellBook = () => {
  const [bookData, setBookData] = useState({
    title: "",
    author: "",
    noOfPages: 0,
    imgURL: "",
    price: 0,
    discountedPrice: 0,
    abstract: "",
    publisher: "",
    language: "",
    ISBN: "",
    category: "",
    uploadedImages: [],
  });

  const [preview, setPreview] = useState(
    "https://cdn.pixabay.com/photo/2016/01/03/00/43/upload-1118929_1280.png",
  );  

  const [previewArray, setPreviewArray] = useState([]);

  const onImageChange = (file) => {
    setPreview(URL.createObjectURL(file));
    setPreviewArray([...previewArray, URL.createObjectURL(file)]);
     setBookData({...bookData,uploadedImages:[...bookData.uploadedImages,file]})
  };
  const onSubmitClick = async()=>{
   try {

      if(bookData.title==""||bookData.author==""||bookData.imgURL==""||bookData.publisher==""||bookData.language==""||bookData.ISBN==""||bookData.category==""||bookData.uploadedImages==[]){
        toast.error("Please fill the form")
      }else{

        let reqBody = new FormData()
        for(const key in bookData){
          if(key == 'uploadedImages'){
            bookData.uploadedImages.forEach((eachImg)=>reqBody.append('uploadedImages',eachImg))
          }else{
            reqBody.append(key,bookData[key])
          }
        }

         let apiResponse= await addBook(reqBody)
         if(apiResponse.status==201){
        toast.success("Successfully added")
        console.log(apiResponse)
      }else{
        toast.error('Something went wrong, cannot add data')
      }
      }
      
    } catch (error) {
      console.log(error)
      toast.error("api call failed")
    }
  }
 
  return (
    <div className="bg-gray-200 p-10 my-20 mx-5">
      <h1 className="text-center text-3xl font-medium">Book Details</h1>
      <div className="md:grid grid-cols-2 mt-10 w-full">
        <div className="px-3">
          <div className="mb-3">
            <input
              onChange={(e) =>
                setBookData({ ...bookData, title: e.target.value })
              }
              value={bookData.title}
              placeholder="Title"
              className="p-2 bg-white rounded placeholder-gray-300 w-full"
              type="text"
            />
          </div>
          <div className="mb-3">
            <input
              onChange={(e) =>
                setBookData({ ...bookData, author: e.target.value })
              }
              value={bookData.author}
              placeholder="Author"
              className="p-2 bg-white rounded placeholder-gray-300 w-full"
              type="text"
            />
          </div>
          <div className="mb-3">
            <input
              onChange={(e) =>
                setBookData({ ...bookData, noOfPages: e.target.value })
              }
              value={bookData.noOfPages}
              placeholder="No of Pages"
              className="p-2 bg-white rounded placeholder-gray-300 w-full"
              type="text"
            />
          </div>
          <div className="mb-3">
            <input
              onChange={(e) =>
                setBookData({ ...bookData, imgURL: e.target.value })
              }
              value={bookData.imgURL}
              placeholder="Image url"
              className="p-2 bg-white rounded placeholder-gray-300 w-full"
              type="text"
            />
          </div>
          <div className="mb-3">
            <input
              onChange={(e) =>
                setBookData({ ...bookData, price: e.target.value })
              }
              value={bookData.price}
              placeholder="Price"
              className="p-2 bg-white rounded placeholder-gray-300 w-full"
              type="text"
            />
          </div>
          <div className="mb-3">
            <input
              onChange={(e) =>
                setBookData({ ...bookData, discountedPrice: e.target.value })
              }
              value={bookData.discountedPrice}
              placeholder="Discount Price"
              className="p-2 bg-white rounded placeholder-gray-300 w-full"
              type="text"
            />
          </div>
          <div className="mb-3">
            <textarea
              onChange={(e) =>
                setBookData({ ...bookData, abstract: e.target.value })
              }
              value={bookData.abstract}
              placeholder="Abstract"
              rows="5"
              className="p-2 bg-white rounded placeholder-gray-300 w-full"
            ></textarea>
          </div>
        </div>
        <div className="px-3">
          <div className="mb-3">
            <input
              onChange={(e) =>
                setBookData({ ...bookData, publisher: e.target.value })
              }
              value={bookData.publisher}
              placeholder="Publisher"
              className="p-2 bg-white rounded placeholder-gray-300 w-full"
              type="text"
            />
          </div>
          <div className="mb-3">
            <input
              onChange={(e) =>
                setBookData({ ...bookData, language: e.target.value })
              }
              value={bookData.language}
              placeholder="Language"
              className="p-2 bg-white rounded placeholder-gray-300 w-full"
              type="text"
            />
          </div>
          <div className="mb-3">
            <input
              onChange={(e) =>
                setBookData({ ...bookData, ISBN: e.target.value })
              }
              value={bookData.ISBN}
              placeholder="ISBN"
              className="p-2 bg-white rounded placeholder-gray-300 w-full"
              type="text"
            />
          </div>
          <div className="mb-3">
            <input
              onChange={(e) =>
                setBookData({ ...bookData, category: e.target.value })
              }
              value={bookData.category}
              placeholder="Category"
              className="p-2 bg-white rounded placeholder-gray-300 w-full"
              type="text"
            />
          </div>
          <div className="mb-3 flex justify-center items-center w-full mt-10">
            <label htmlFor="bookPic">
              <img
                src={preview}
                style={{ width: "200px", height: "200px" }}
                alt=""
              />
              <input
                hidden
                onChange={(e) => onImageChange(e.target.files[0])}
                type="file"
                name=""
                id="bookPic"
              />
            </label>
          </div>

          {previewArray?.length > 0  && 
            <div className="flex gap-2">
            {
              previewArray.length<3 &&   <label htmlFor="bookPic2">
                
                <img
                  className="w-10"
                  src="https://www.iconpacks.net/icons/2/free-plus-icon-3107-thumb.png"
                  alt=""
                />
                <input
                  hidden
                  onChange={(e) => onImageChange(e.target.files[0])}
                  type="file"
                  name=""
                  id="bookPic2"
                />
              </label>
            }

              {previewArray.map((eachPreview) => (
                <img className="w-15 " src={eachPreview} alt="" />
              ))}
            </div>
          }
        </div>
      </div>
      <div className="flex md:justify-end justify-center mt-8">
        <button className="bg-amber-600  text-black p-3 rounded hover:bg-white hover:border hover:border-amber-600 hover:text-amber-600">
          Reset
        </button>
        <button onClick={onSubmitClick} className="bg-green-600  text-white p-3 rounded hover:bg-white hover:border hover:border-green-600 hover:text-green-600 ms-4">
          Submit
        </button>
      </div>
    </div>
  );
};

export default SellBook;