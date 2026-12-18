import React, { useEffect, useState } from 'react'

import { toast } from 'react-toastify'

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts'
import { getAllBooks, getAllUsers } from '../../services/AllApi'
import AdminSidebar from '../components/AdminSidebar'

const AdminDashboard = () => {

  const [users, setUsers] = useState([])
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      let userResponse = await getAllUsers()
      let bookResponse = await getAllBooks('')

      if (userResponse.status === 200 && bookResponse.status === 200) {
        setUsers(userResponse.data)
        setBooks(bookResponse.data)
      } else {
        toast.error('Unable to fetch dashboard data')
      }

    } catch (error) {
      console.log(error)
      toast.error('Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  // Statistics

  let totalUsers = users.length
  let totalBooks = books.length

  let soldBooks = books.filter(
    (book) => book.buyerMail && book.buyerMail.trim() !== ''
  )

  let availableBooks = books.filter(
    (book) => !book.buyerMail || book.buyerMail.trim() === ''
  )

  let totalSoldBooks = soldBooks.length
  let totalAvailableBooks = availableBooks.length

  let totalBuyers = [
    ...new Set(soldBooks.map((book) => book.buyerMail))
  ].length

  // Top 3 Sellers

  const sellerSales = {}

  soldBooks.forEach((book) => {
    if (book.sellerMail) {
      sellerSales[book.sellerMail] =
        (sellerSales[book.sellerMail] || 0) + 1
    }
  })

  const topSellers = Object.entries(sellerSales)
    .map(([email, count]) => {
      const seller = users.find(user => user.email === email)

      return {
        email,
        name: seller?.userName || email,
        totalSold: count
      }
    })
    .sort((a, b) => b.totalSold - a.totalSold)
    .slice(0, 3)

  // Chart data

  const barData = [
    {
      name: 'Books',
      Sold: totalSoldBooks,
      Available: totalAvailableBooks
    }
  ]

  const pieData = [
    { name: 'Sold', value: totalSoldBooks },
    { name: 'Available', value: totalAvailableBooks }
  ]

  const COLORS = ['#292929', '#F4C430']

  // Loading screen

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center bg-[#F8F8F5]">
        <div className="w-12 h-12 border-4 border-[#E5E5E0] border-t-[#292929] rounded-full animate-spin"></div>
        <p className="mt-5 text-[#292929] font-semibold">
          Preparing your dashboard...
        </p>
      </div>
    )
  }

  return (
  
  <div className="flex min-h-screen bg-[#F8F8F5]">

    {/* Admin Sidebar */}
    <AdminSidebar />

    {/* Dashboard Content */}
    <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-9">

      <div className="max-w-7xl mx-auto">

        {/* Header */}

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 mb-8">

          <div>
            <p className="text-sm font-semibold tracking-widest uppercase text-[#77766F] mb-2">
              Bookstore Management
            </p>

            <h1 className="text-3xl md:text-4xl font-bold text-[#171717]">
              Dashboard Overview
            </h1>

            <p className="text-[#77766F] mt-2">
              Here's what's happening in your bookstore today.
            </p>
          </div>

          <div className="bg-white border border-[#E9E9E3] rounded-2xl px-5 py-3 flex items-center gap-3 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-[#FFF2B8] flex items-center justify-center text-xl">
              📚
            </div>
            <div>
              <p className="text-xs text-[#77766F]">Your workspace</p>
              <p className="font-semibold text-[#242424]">Admin Panel</p>
            </div>
          </div>

        </div>

        {/* Welcome Banner */}

        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#493252] via-[#694875] to-[#292929] p-6 md:p-8 mb-8 shadow-lg">

          <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-5">

            <div>
              <p className="text-[#F4D35E] text-sm font-medium mb-2">
                YOUR BOOKSTORE AT A GLANCE
              </p>

              <h2 className="text-2xl md:text-3xl font-bold text-white">
                Welcome, Admin! ✨
              </h2>

              <p className="text-[#F7E9A8] mt-2 max-w-xl text-sm md:text-base">
                Manage your readers, track book sales and keep everything running smoothly.
              </p>
            </div>

            <div className="bg-[#F4D35E]/15 backdrop-blur-md border border-[#F4D35E]/30 rounded-2xl px-6 py-4 text-white min-w-36">
              <p className="text-[#F7E9A8] text-sm">Total collection</p>
              <p className="text-3xl font-bold mt-1">{totalBooks}</p>
              <p className="text-xs text-[#F7E9A8] mt-1">Books listed</p>
            </div>

          </div>

          <div className="absolute -right-12 -top-20 w-64 h-64 rounded-full bg-[#F4D35E]/10"></div>
          <div className="absolute right-40 -bottom-32 w-64 h-64 rounded-full bg-[#F4D35E]/10"></div>

        </div>

        {/* Statistics Cards */}

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">

          {/* Total Users */}

          <div className="bg-white rounded-2xl p-6 border border-[#E9E9E3] border-t-4 border-t-[#F4C430] shadow-sm hover:shadow-lg hover:-translate-y-1 transition duration-300">
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 rounded-xl bg-[#FFF2B8] flex items-center justify-center text-2xl">
                👥
              </div>
              <span className="text-xs font-semibold bg-[#FFF2B8] text-[#292929] px-3 py-1 rounded-full">
                Community
              </span>
            </div>

            <p className="text-[#77766F] text-sm mt-5">Total Users</p>
            <h2 className="text-3xl font-bold text-[#171717] mt-1">
              {totalUsers}
            </h2>
            <p className="text-xs text-[#77766F] mt-2">Registered accounts</p>
          </div>

          {/* Total Buyers */}

          <div className="bg-white rounded-2xl p-6 border border-[#E9E9E3] border-t-4 border-t-[#6B8EAA] shadow-sm hover:shadow-lg hover:-translate-y-1 transition duration-300">
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 rounded-xl bg-[#E8F0F8] flex items-center justify-center text-2xl">
                🛍️
              </div>
              <span className="text-xs font-semibold bg-[#E8F0F8] text-[#42617A] px-3 py-1 rounded-full">
                Customers
              </span>
            </div>

            <p className="text-[#77766F] text-sm mt-5">Total Buyers</p>
            <h2 className="text-3xl font-bold text-[#171717] mt-1">
              {totalBuyers}
            </h2>
            <p className="text-xs text-[#77766F] mt-2">Unique book buyers</p>
          </div>

          {/* Total Books */}

          <div className="bg-white rounded-2xl p-6 border border-[#E9E9E3] border-t-4 border-t-[#E2B800] shadow-sm hover:shadow-lg hover:-translate-y-1 transition duration-300">
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 rounded-xl bg-[#FFF0A6] flex items-center justify-center text-2xl">
                📖
              </div>
              <span className="text-xs font-semibold bg-[#FFF0A6] text-[#9A7100] px-3 py-1 rounded-full">
                Collection
              </span>
            </div>

            <p className="text-[#77766F] text-sm mt-5">Total Books</p>
            <h2 className="text-3xl font-bold text-[#171717] mt-1">
              {totalBooks}
            </h2>
            <p className="text-xs text-[#77766F] mt-2">Books listed</p>
          </div>

          {/* Books Sold */}

          <div className="bg-white rounded-2xl p-6 border border-[#E9E9E3] border-t-4 border-t-[#4F8A68] shadow-sm hover:shadow-lg hover:-translate-y-1 transition duration-300">
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 rounded-xl bg-[#E8F2ED] flex items-center justify-center text-2xl">
                ✨
              </div>
              <span className="text-xs font-semibold bg-[#E8F2ED] text-[#39745A] px-3 py-1 rounded-full">
                Sales
              </span>
            </div>

            <p className="text-[#77766F] text-sm mt-5">Books Sold</p>
            <h2 className="text-3xl font-bold text-[#171717] mt-1">
              {totalSoldBooks}
            </h2>
            <p className="text-xs text-[#77766F] mt-2">Purchased books</p>
          </div>

        </div>

        {/* Top 3 Sellers */}

        <div className="bg-white rounded-2xl border border-[#E9E9E3] shadow-sm p-5 md:p-7 mb-8">

          <div className="mb-6">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#77766F]">
              Best Performers
            </p>
            <h2 className="text-xl font-bold text-[#171717] mt-1">
              Top 3 Sellers 🏆
            </h2>
            <p className="text-sm text-[#77766F] mt-1">
              Sellers ranked by the number of books sold
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

            {topSellers.map((seller, index) => (
              <div
                key={seller.email}
                className={`rounded-2xl p-5 border transition hover:-translate-y-1 hover:shadow-md ${
                  index === 0
                    ? 'bg-[#FFF8D9] border-[#F0D76B]'
                    : 'bg-[#F8F8F5] border-[#E9E9E3]'
                }`}
              >

                <div className="flex items-center justify-between mb-5">

                  <div className={`w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold ${
                    index === 0
                      ? 'bg-[#F4C430] text-[#292929]'
                      : 'bg-white text-[#292929]'
                  }`}>
                    {index === 0 ? '🥇' : index === 1 ? '🥈' : '🥉'}
                  </div>

                  <span className="text-xs font-bold text-[#77766F]">
                    RANK #{index + 1}
                  </span>

                </div>

                <h3 className="font-bold text-lg text-[#171717] truncate">
                  {seller.name}
                </h3>

                <p className="text-xs text-[#77766F] mt-1 truncate">
                  {seller.email}
                </p>

                <div className="mt-5 pt-4 border-t border-[#E5DFCA] flex items-center justify-between">
                  <span className="text-sm text-[#77766F]">
                    Books Sold
                  </span>

                  <span className="text-2xl font-bold text-[#292929]">
                    {seller.totalSold}
                  </span>
                </div>

              </div>
            ))}

            {topSellers.length === 0 && (
              <div className="col-span-3 text-center py-10 text-[#77766F]">
                No seller sales data available yet.
              </div>
            )}

          </div>
        </div>

        {/* Available Books Highlight */}

        <div className="bg-[#FFF8D9] border border-[#F0D76B] rounded-2xl p-5 mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#FFE58A] flex items-center justify-center text-2xl">
              📦
            </div>
            <div>
              <h3 className="font-bold text-[#292929]">Available Books</h3>
              <p className="text-sm text-[#77766F]">
                Books waiting for their next reader
              </p>
            </div>
          </div>

          <p className="text-3xl font-bold text-[#9A7100]">
            {totalAvailableBooks}
          </p>

        </div>

        {/* Charts */}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">

          {/* Bar Chart */}

          <div className="bg-white rounded-2xl p-5 md:p-7 border border-[#E9E9E3] shadow-sm">

            <div className="mb-6">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#77766F]">
                Performance
              </p>
              <h2 className="text-xl font-bold text-[#171717] mt-1">
                Book Sales Overview
              </h2>
              <p className="text-sm text-[#77766F] mt-1">
                Sold books compared to available books
              </p>
            </div>

            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={barData} barSize={65}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E8E8E2" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis allowDecimals={false} axisLine={false} tickLine={false} />
                <Tooltip cursor={{ fill: '#FFF9DF' }} />
                <Legend />
                <Bar dataKey="Sold" fill="#292929" radius={[8, 8, 0, 0]} />
                <Bar dataKey="Available" fill="#F4C430" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>

          </div>

          {/* Pie Chart */}

          <div className="bg-white rounded-2xl p-5 md:p-7 border border-[#E9E9E3] shadow-sm">

            <div className="mb-2">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#77766F]">
                Distribution
              </p>
              <h2 className="text-xl font-bold text-[#171717] mt-1">
                Book Availability
              </h2>
              <p className="text-sm text-[#77766F] mt-1">
                Current status of your book collection
              </p>
            </div>

            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie
                  data={pieData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={65}
                  outerRadius={100}
                  paddingAngle={5}
                  stroke="none"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={entry.name} fill={COLORS[index]} />
                  ))}
                </Pie>

                <Tooltip />
                <Legend verticalAlign="bottom" />
              </PieChart>
            </ResponsiveContainer>

          </div>

        </div>

        {/* Recent Users */}

        <div className="bg-white rounded-2xl border border-[#E9E9E3] shadow-sm mb-8 overflow-hidden">

          <div className="p-5 md:p-7 border-b border-[#E9E9E3] flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold tracking-widest uppercase text-[#77766F]">
                Community
              </p>
              <h2 className="text-xl font-bold text-[#171717] mt-1">
                Recent Users
              </h2>
            </div>
            <span className="text-xs bg-[#FFF2B8] text-[#292929] px-3 py-2 rounded-full font-semibold">
              {totalUsers} users
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-[#F7F7F2] text-[#77766F] text-xs uppercase tracking-wider">
                <tr>
                  <th className="px-6 py-4">User</th>
                  <th className="px-6 py-4">Email Address</th>
                  <th className="px-6 py-4">User Type</th>
                </tr>
              </thead>

              <tbody>
                {[...users].slice(-5).reverse().map((user) => (
                  <tr key={user._id} className="border-t border-[#EEEEEA] hover:bg-[#FFFDF2] transition">

                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-[#FFF2B8] text-[#292929] flex items-center justify-center font-bold">
                          {user.userName?.charAt(0)?.toUpperCase() || 'U'}
                        </div>
                        <span className="font-semibold text-[#242424]">
                          {user.userName}
                        </span>
                      </div>
                    </td>

                    <td className="px-6 py-4 text-sm text-[#77766F]">
                      {user.email}
                    </td>

                    <td className="px-6 py-4">
                      <span className="bg-[#FFF2B8] text-[#292929] text-xs font-semibold px-3 py-1.5 rounded-full capitalize">
                        {user.userType}
                      </span>
                    </td>
                  </tr>
                ))}

                {users.length === 0 && (
                  <tr>
                    <td colSpan="3" className="text-center py-10 text-[#77766F]">
                      No users found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

        </div>

        {/* Recently Added Books */}

        <div className="bg-white rounded-2xl border border-[#E9E9E3] shadow-sm overflow-hidden">

          <div className="p-5 md:p-7 border-b border-[#E9E9E3] flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold tracking-widest uppercase text-[#77766F]">
                Book Collection
              </p>
              <h2 className="text-xl font-bold text-[#171717] mt-1">
                Recently Added Books
              </h2>
            </div>
            <span className="text-xs bg-[#FFF0A6] text-[#9A7100] px-3 py-2 rounded-full font-semibold">
              {totalBooks} books
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-[#F7F7F2] text-[#77766F] text-xs uppercase tracking-wider">
                <tr>
                  <th className="px-6 py-4">Book</th>
                  <th className="px-6 py-4">Author</th>
                  <th className="px-6 py-4">Price</th>
                  <th className="px-6 py-4">Status</th>
                </tr>
              </thead>

              <tbody>
                {[...books].slice(-5).reverse().map((book) => (
                  <tr key={book._id} className="border-t border-[#EEEEEA] hover:bg-[#FFFDF2] transition">

                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={book.imgURL}
                          alt={book.title}
                          className="w-11 h-14 object-cover rounded-lg bg-[#FFF2B8]"
                        />
                        <span className="font-semibold text-[#242424] min-w-32">
                          {book.title}
                        </span>
                      </div>
                    </td>

                    <td className="px-6 py-4 text-sm text-[#77766F]">
                      {book.author}
                    </td>

                    <td className="px-6 py-4 font-semibold text-[#242424]">
                      ₹{book.discountedPrice || book.price}
                    </td>

                    <td className="px-6 py-4">
                      {book.buyerMail && book.buyerMail.trim() !== '' ? (
                        <span className="inline-flex items-center gap-2 bg-[#E8E8E2] text-[#292929] text-xs font-semibold px-3 py-2 rounded-full">
                          <span className="w-2 h-2 rounded-full bg-[#292929]"></span>
                          Sold
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-2 bg-[#FFF4C7] text-[#8A6800] text-xs font-semibold px-3 py-2 rounded-full">
                          <span className="w-2 h-2 rounded-full bg-[#E7B600]"></span>
                          Available
                        </span>
                      )}
                    </td>

                  </tr>
                ))}

                {books.length === 0 && (
                  <tr>
                    <td colSpan="4" className="text-center py-10 text-[#77766F]">
                      No books found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

        </div>

        <p className="text-center text-xs text-[#8A8981] mt-8">
          Bookstore Admin Dashboard
        </p>

      </div>
        </main>
    </div>
  )
}

export default AdminDashboard