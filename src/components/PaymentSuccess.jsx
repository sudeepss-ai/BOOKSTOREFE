import React from 'react'
import { FaCheckCircle } from 'react-icons/fa'
import { useNavigate } from 'react-router-dom'

const PaymentSuccess = () => {

  const navigate = useNavigate()

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">

      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8 text-center">

        {/* Success Icon */}
        <div className="flex justify-center mb-5">
          <FaCheckCircle className="text-green-500 text-7xl" />
        </div>

        {/* Heading */}
        <h2 className="text-2xl font-bold text-green-700 mb-2">
          Payment Successful!
        </h2>

        <p className="text-gray-500 text-sm mb-7">
          Your payment has been completed successfully.
        </p>

        {/* Payment Details */}
        <div className="bg-gray-50 rounded-xl p-5 text-left space-y-5">

          <div className="flex justify-between">
            <span className="text-gray-500">Payment Status</span>
            <span className="text-green-600 font-semibold">Paid</span>
          </div>

          <div className="flex justify-between gap-3">
            <span className="text-gray-500">Book Name</span>
            <span className="font-medium text-gray-800 text-right">
              The Psychology of Money
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-500">Payment ID</span>
            <span className="font-medium text-gray-800">
              PAY_123456
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-500">Payment Method</span>
            <span className="font-medium text-gray-800">Card</span>
          </div>

          <hr className="border-gray-200" />

          <div className="flex justify-between items-center">
            <span className="font-semibold text-gray-700">
              Total Amount
            </span>
            <span className="text-2xl font-bold text-green-600">
              ₹499
            </span>
          </div>

        </div>

        {/* Button */}
        <button
          onClick={() => navigate('/mybooks')}
          className="w-full mt-7 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition"
        >
          Go to My Books
        </button>

        <p className="text-gray-400 text-xs mt-5">
          Thank you for shopping with us!
        </p>

      </div>
    </div>
  )
}

export default PaymentSuccess
