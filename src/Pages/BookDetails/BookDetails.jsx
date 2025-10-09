import React from "react";
import { useLoaderData, useParams } from "react-router";

const BookDetails = () => {
  const { id } = useParams();
  const data = useLoaderData();
  const bookId = parseInt(id);

  const singleBook = data.find((book) => book.bookId === bookId);

  const {
    bookName,
    image,
    author,
    category,
    publisher,
    rating,
    review,
    tags,
    totalPages,
    yearOfPublishing,
  } = singleBook;

  return (
    <div className="w-4/5 mx-auto my-10 flex flex-col md:flex-row gap-10 p-8 bg-white shadow-lg rounded-xl">
      {/* Left side - Image */}
      <div className="w-full md:w-1/2 flex justify-center items-center bg-gray-100 rounded-lg p-5">
        <img
          src={image}
          alt={bookName}
          className="w-full h-auto max-h-[500px] object-contain rounded-lg"
        />
      </div>

      {/* Right side - Details */}
      <div className="w-full md:w-1/2 flex flex-col gap-4">
        <h2 className="text-3xl font-semibold">{bookName}</h2>
        <p className="text-lg text-gray-600">By: {author}</p>
        <p className="text-sm text-gray-500 italic">{category}</p>

        <div className="border-t border-dashed my-2"></div>

        <p className="text-gray-700 text-justify">
          <span className="font-semibold ">Review:</span > {review}
        </p>

        <div className="flex flex-wrap gap-3">
          {tags.map((tag, i) => (
            <span
              key={i}
              className="bg-purple-200 text-purple-800 px-3 py-1 rounded-full text-sm"
            >
              #{tag}
            </span>
          ))}
        </div>

        <div className="border-t border-dashed my-2"></div>

        <div className="text-gray-700 space-y-1">
          <p>
            <span className="font-semibold">Total Pages:</span> {totalPages}
          </p>
          <p>
            <span className="font-semibold">Publisher:</span> {publisher}
          </p>
          <p>
            <span className="font-semibold">Published:</span> {yearOfPublishing}
          </p>
          <p>
            <span className="font-semibold">Rating:</span> ⭐ {rating}
          </p>
        </div>

        <div className="flex gap-4 mt-4">
          <button className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg">
            Read
          </button>
          <button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg">
            Wishlist
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;
