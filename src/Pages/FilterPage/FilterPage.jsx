import React, { useState } from "react";
import { useLoaderData } from "react-router";
import BookCard from "../../Components/BookCard/BookCard";

const FilterPage = () => {
  const allBooks = useLoaderData();
  const [filteredBooks, setFilteredBooks] = useState(allBooks);
  const [activeFilter, setActiveFilter] = useState("All Books");

  // Get unique categories from books data
  const categories = ["All Books", ...new Set(allBooks.map(book => book.category))];

  const handleFilter = (filterType) => {
    setActiveFilter(filterType);
    
    if (filterType === "All Books") {
      setFilteredBooks(allBooks);
    } else {
      const filtered = allBooks.filter(book => book.category === filterType);
      setFilteredBooks(filtered);
    }
  };

  const handleSort = (sortType) => {
    let sortedBooks = [...filteredBooks];
    
    switch (sortType) {
      case "Rating":
        sortedBooks.sort((a, b) => b.rating - a.rating);
        break;
      case "Number of pages":
        sortedBooks.sort((a, b) => b.totalPages - a.totalPages);
        break;
      case "Publisher year":
        sortedBooks.sort((a, b) => b.yearOfPublishing - a.yearOfPublishing);
        break;
      default:
        break;
    }
    
    setFilteredBooks(sortedBooks);
  };

  return (
    <div className="container mx-auto px-6 py-8">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">Books</h1>
        
        {/* Filter Tabs */}
        <div className="flex justify-center mb-6">
          <div className="tabs tabs-boxed bg-gray-100 p-1">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => handleFilter(category)}
                className={`tab tab-lg font-medium ${
                  activeFilter === category
                    ? "tab-active bg-green-500 text-white"
                    : "text-gray-600 hover:text-green-600"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Sort Dropdown */}
        <div className="flex justify-center">
          <div className="dropdown dropdown-bottom">
            <div tabIndex={0} role="button" className="btn btn-success text-white font-medium">
              Sort By
              <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
            <ul tabIndex={0} className="dropdown-content menu bg-base-100 rounded-box z-[1] w-52 p-2 shadow-lg border">
              <li>
                <button onClick={() => handleSort("Rating")} className="text-left hover:bg-gray-100">
                  Rating
                </button>
              </li>
              <li>
                <button onClick={() => handleSort("Number of pages")} className="text-left hover:bg-gray-100">
                  Number of pages
                </button>
              </li>
              <li>
                <button onClick={() => handleSort("Publisher year")} className="text-left hover:bg-gray-100">
                  Publisher year
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Books Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredBooks.map((book) => (
          <BookCard key={book.bookId} book={book} />
        ))}
      </div>

      {/* No books found message */}
      {filteredBooks.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No books found for the selected filter.</p>
        </div>
      )}
    </div>
  );
};

export default FilterPage;