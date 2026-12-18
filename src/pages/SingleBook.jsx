import { useEffect, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faArrowLeft,
  faCheck,
  faHeart,
  faMinus,
  faPlus,
  faStar,
  faTruck,
} from '@fortawesome/free-solid-svg-icons'
import { Link, useParams } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { toast } from 'react-toastify'
import { buyBook, getSingleBook } from '../services/AllApi'
import { BaseURL } from '../services/BaseURL'
import {loadStripe} from '@stripe/stripe-js';



const SingleBooks = () => {
  const [book,setBook] =  useState({
    title:"",
    author:"",
    noOfPages:0,
    imgURL:"",
    price:0,
    discountedPrice:0,
    abstract:"",
    publisher:"",
    language:"",
    ISBN:"",
    category:"",
    uploadedImages:[],
  })

  const {id} = useParams()

  const [selectedImage, setSelectedImage] = useState(book.imgURL)
  const [quantity, setQuantity] = useState(1)

  useEffect(()=>{
    getData()
  },[])
  const getData = async()=>{
    try {
      let apiResponse = await getSingleBook(id)
      if(apiResponse.status==200){
        setBook(apiResponse.data)
      }else{
        toast.error('Something went wrong while fetching data')
      }
      
    } catch (error) {
      console.log(error)
      toast.error('something went wrong')
    }
  }


  const onBuyClick = async()=>{
    try {
      const stripe = await loadStripe('pk_test_51UlB6UIpcECX0MyWJox8wMmo5DuwYaC0lPrpJBE48evbozNM4iati5Nolto5bF8u1wwCHOr2yLVehyAz64eCI9P100x5WK7O2i');
      let apiResponse= await buyBook(id)
      if(apiResponse.status==200){
        window.location = apiResponse.data.session.url
      }else{
        toast.error(apiResponse.response.data.message)//backend error
      }
    } catch (error) {
       console.log(error)
      toast.error('something went wrong')
    }
  }

  return (
    <div className="min-h-screen bg-[#faf9f6] text-slate-800">
      <Header />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        <Link
          to="/books"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-amber-700"
        >
          <FontAwesomeIcon icon={faArrowLeft} aria-hidden="true" />
          Back to books
        </Link>

        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16">
          <section aria-label="Book images">
            <div className="relative flex min-h-105 items-center justify-center overflow-hidden rounded-3xl bg-[#f0ede6] p-8 sm:min-h-140">
              <span className="absolute left-5 top-5 rounded-full bg-amber-700 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-white">
                Reader favorite
              </span>
              <img
                src={selectedImage}
                alt={`${book.title} book cover`}
                className="h-85 w-full max-w-97.5 rounded-xl object-cover shadow-[0_24px_50px_-18px_rgba(15,23,42,0.45)] sm:h-110"
              />
            </div>

            <div className="mt-4 flex gap-3 overflow-x-auto pb-2">
              {book.uploadedImages.map((image, index) => (
                <button
                  key={image}
                  type="button"
                  onClick={() => setSelectedImage(`${BASEURL}/uploads/${image}`)}
                  aria-label={`View book photo ${index + 1}`}
                  aria-pressed={selectedImage === image}
                  className={`h-20 w-20 shrink-0 overflow-hidden rounded-xl border-2 transition sm:h-24 sm:w-24 ${
                    selectedImage === image
                      ? 'border-amber-700 ring-2 ring-amber-700/20'
                      : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img
                    src={`${BaseURL}/uploads/${image}`}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          </section>

          <section className="flex flex-col">
            <div className="mb-4 flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
                {book.category}
              </span>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-700">
                <FontAwesomeIcon icon={faStar} aria-hidden="true" />
                4.8
                <span className="font-normal text-slate-500">(248 reviews)</span>
              </span>
            </div>

            <h1 className="font-serif text-4xl font-bold leading-tight tracking-tight text-slate-900 sm:text-5xl">
              {book.title}
            </h1>
            <p className="mt-3 text-lg text-slate-600">
              by <span className="font-semibold text-slate-800">{book.author}</span>
            </p>

            <div className="mt-7 flex flex-wrap items-baseline gap-3">
              <span className="text-3xl font-bold text-slate-900">
                ₹{book.discountedPrice}
              </span>
              <span className="text-lg text-slate-400 line-through">
                ₹{book.price}
              </span>
              <span className="rounded-md bg-rose-50 px-2.5 py-1 text-sm font-semibold text-rose-700">
                Save ₹{book.price - book.discountedPrice}
              </span>
            </div>
            <p className="mt-1 text-sm text-slate-500">Inclusive of all taxes</p>

            <div className="my-7 h-px bg-slate-200" />

            <h2 className="text-lg font-semibold text-slate-900">About this book</h2>
            <p className="mt-3 text-[15px] leading-7 text-slate-600">
              {book.abstract}
            </p>

            <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                  Pages
                </p>
                <p className="mt-1 font-semibold text-slate-800">
                  {book.noOfPages} pages
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                  Language
                </p>
                <p className="mt-1 font-semibold text-slate-800">{book.language}</p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                  Format
                </p>
                <p className="mt-1 font-semibold text-slate-800">Paperback</p>
              </div>
            </div>

            <div className="mt-7 rounded-2xl border border-slate-200 bg-white p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-sm font-semibold text-emerald-800">
                  <FontAwesomeIcon icon={faCheck} aria-hidden="true" />
                  In stock and ready to ship
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-500">
                  <FontAwesomeIcon icon={faTruck} aria-hidden="true" />
                  Free delivery on orders over ₹499
                </div>
              </div>

              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
               
                <button onClick={onBuyClick}
                  type="button"
                  className="h-12 flex-1 rounded-lg bg-slate-900 px-6 font-semibold text-white transition hover:bg-amber-800 focus:outline-none focus:ring-4 focus:ring-amber-800/25"
                >
                  Buy Now
                </button>
                <button
                  type="button"
                  aria-label="Add to wishlist"
                  className="h-12 rounded-lg border border-slate-300 px-5 text-slate-600 transition hover:border-rose-300 hover:text-rose-600 focus:outline-none focus:ring-4 focus:ring-rose-100"
                >
                  <FontAwesomeIcon icon={faHeart} aria-hidden="true" />
                </button>
              </div>
            </div>
          </section>
        </div>

        <section className="mt-14 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 lg:mt-20">
          <div className="mb-6">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-700">
              The details
            </p>
            <h2 className="mt-2 font-serif text-2xl font-bold text-slate-900">
              Book information
            </h2>
          </div>
          <dl className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ['Publisher', book.publisher],
              ['ISBN', book.ISBN],
              ['Category', book.category],
              ['Language', book.language],
              ['Pages', book.noOfPages],
              ['Author', book.author],
            ].map(([label, value]) => (
              <div
                key={label}
                className="flex justify-between gap-4 border-t border-slate-100 py-4 sm:block"
              >
                <dt className="text-sm text-slate-500">{label}</dt>
                <dd className="text-right text-sm font-semibold text-slate-800 sm:mt-1 sm:text-left">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default SingleBooks