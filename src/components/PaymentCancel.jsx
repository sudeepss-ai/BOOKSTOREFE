
import React from 'react'
import { FaTimesCircle } from 'react-icons/fa'
import { useNavigate } from 'react-router-dom'

const PaymentCancel = () => {

  const navigate = useNavigate()

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">

      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8 text-center">

        {/* Cancel Icon */}
        <div className="flex justify-center mb-5">
          <FaTimesCircle className="text-red-500 text-7xl" />
        </div>

        {/* Heading */}
        <h2 className="text-2xl font-bold text-red-600 mb-2">
          Payment Cancelled!
        </h2>

        <p className="text-gray-500 text-sm mb-7">
          Your payment was not completed. No amount has been confirmed as paid.
        </p>

        {/* Payment Information */}
        <div className="bg-gray-50 rounded-xl p-5 text-left space-y-4">

          <div className="flex justify-between">
            <span className="text-gray-500">Payment Status</span>
            <span className="text-red-500 font-semibold">Cancelled</span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-500">Book Name</span>
            <span className="font-medium text-gray-800">
              Your Selected Book
            </span>
          </div>

          <hr className="border-gray-200" />

          <p className="text-gray-500 text-sm text-center">
            Don't worry! Your book selection is safe.
            You can try making the payment again.
          </p>

        </div>

        {/* Buttons */}
        <button
          onClick={() => navigate('/')}
          className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition"
        >
          Try Again
        </button>

        <button
          onClick={() => navigate('/')}
          className="w-full mt-3 border border-gray-300 hover:bg-gray-100 text-gray-700 font-semibold py-3 rounded-lg transition"
        >
          Back to Home
        </button>

        <p className="text-gray-400 text-xs mt-5">
          Thank you for visiting our bookstore!
        </p>

      </div>
    </div>
  )
}

export default PaymentCancel
