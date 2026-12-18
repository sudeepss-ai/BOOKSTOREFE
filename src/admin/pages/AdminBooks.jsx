import React, { useEffect, useState } from "react";
import { getAllBooks, deleteBook } from "../../services/AllApi";
import AdminSidebar from "../components/AdminSidebar";
import { Trash2, BookOpen, Mail } from "lucide-react";
import { toast } from "react-toastify";

const AdminBooks = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch all books
  const fetchBooks = async () => {
    try {
      const response = await getAllBooks();
      const data = response.data;

      setBooks(Array.isArray(data) ? data : data.books || data.allBooks || []);
    } catch (error) {
      console.log(error);
      toast.error("Failed to fetch books");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  // Delete book
  const handleDelete = async (id) => {
   
    try {
      await deleteBook(id);

      setBooks((prevBooks) => prevBooks.filter((book) => book._id !== id));

      toast.success("Book deleted successfully");
    } catch (error) {
      console.log(error);
      toast.error("Failed to delete book");
    }
  };

  return (
    <div className="flex min-h-screen bg-[#F8F8F5]">
      {/* Sidebar */}
      <AdminSidebar />

      {/* Main Content */}
      <main className="flex-1 min-w-0 p-5 md:p-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Manage Books</h1>

              <p className="text-gray-500 mt-2">
                Manage all books available in your bookstore.
              </p>
            </div>

            <div className="bg-white px-5 py-3 rounded-xl shadow-sm border">
              <p className="text-sm text-gray-500">Total Books</p>

              <h2 className="text-2xl font-bold text-lime-600">
                {books.length}
              </h2>
            </div>
          </div>

          {/* Books Heading */}
          <div className="flex items-center gap-2 mb-6">
            <BookOpen className="text-lime-600" size={23} />

            <h2 className="text-xl font-semibold text-gray-800">All Books</h2>
          </div>

          {/* Loading */}
          {loading ? (
            <div className="text-center py-16 text-gray-500">
              Loading books...
            </div>
          ) : books.length === 0 ? (
            <div className="bg-white rounded-2xl p-12 text-center">
              <BookOpen size={45} className="mx-auto text-gray-300 mb-3" />

              <p className="text-gray-500">No books available.</p>
            </div>
          ) : (
            /* Book Cards */
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {books.map((book) => (
                <div
                  key={book._id}
                  className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                >
                  {/* Book Image */}
                  <div className="h-56 bg-gray-50 flex items-center justify-center p-5">
                    <img
                      src={book.imgURL}
                      alt={book.title}
                      className="h-full w-full object-contain group-hover:scale-105 transition duration-300"
                    />
                  </div>

                  {/* Book Details */}
                  <div className="p-5">
                    <span className="inline-block px-3 py-1 rounded-full bg-lime-100 text-lime-700 text-xs font-medium mb-3">
                      {book.category || "General"}
                    </span>

                    <h3 className="text-lg font-bold text-gray-800 line-clamp-1">
                      {book.title}
                    </h3>

                    <p className="text-sm text-gray-500 mt-1">
                      By {book.author}
                    </p>

                    {/* Seller Email */}
                    <div className="flex items-center gap-2 mt-2">
                      <Mail size={15} className="text-gray-400" />

                      <p className="text-sm text-gray-500 truncate">
                        {book.sellerMail ||
                          book.userMail ||
                          "Seller email unavailable"}
                      </p>
                    </div>

                    {/* Price */}
                    <div className="flex items-center gap-2 mt-4">
                      <span className="text-xl font-bold text-gray-900">
                        ₹{book.discountedPrice || book.price}
                      </span>

                      {book.discountedPrice && (
                        <span className="text-sm text-gray-400 line-through">
                          ₹{book.price}
                        </span>
                      )}
                    </div>
                    {/* Book Status */}
                    <div className="mt-3">
                      {book.buyerMail ? (
                        <span className="px-3 py-1 rounded-full bg-red-100 text-red-600 text-xs font-semibold">
                          Sold
                        </span>
                      ) : (
                        <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-semibold">
                          Available
                        </span>
                      )}
                    </div>

                    {/* Delete Button - Only for Available Books */}
                    {!book.buyerMail && (
                      <button
                        onClick={() => handleDelete(book._id)}
                        className="w-full mt-5 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-red-50 text-red-500 font-medium hover:bg-red-500 hover:text-white transition-all duration-300"
                      >
                        <Trash2 size={17} />
                        Delete Book
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default AdminBooks;
