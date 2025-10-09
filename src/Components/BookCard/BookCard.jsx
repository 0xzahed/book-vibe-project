import React from "react";
import { Link } from "react-router";

const BookCard = ({ book }) => {
  const { bookId, bookName, author, image, tags, rating, category, publisher, yearOfPublishing, totalPages } = book;

  return (
    <div className="card bg-base-100 shadow-lg border border-gray-200 hover:shadow-xl transition-shadow duration-300">
      <figure className="px-6 pt-6">
        <img
          src={image}
          alt={bookName}
          className="rounded-lg h-48 w-32 object-cover mx-auto"
        />
      </figure>
      
      <div className="card-body p-6">
        <h2 className="card-title text-lg font-bold text-gray-800 mb-2">
          {bookName}
        </h2>
        
        <p className="text-gray-600 font-medium mb-3">By: {author}</p>
        
        <div className="flex flex-wrap gap-2 mb-3">
          {tags.map((tag, index) => (
            <span 
              key={index}
              className="badge badge-outline text-green-600 border-green-600 text-xs"
            >
              {tag}
            </span>
          ))}
        </div>
        
        <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              {rating}
            </span>
            <span className="badge badge-accent badge-sm">{category}</span>
          </div>
        </div>
        
        <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
          <span>📚 {totalPages} pages</span>
          <span>🏢 {publisher}</span>
          <span>📅 Year of Publishing: {yearOfPublishing}</span>
        </div>
        
        <div className="card-actions">
          <Link to={`/BookDetails/${bookId}`} className="btn btn-success btn-sm w-full text-white">
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default BookCard;