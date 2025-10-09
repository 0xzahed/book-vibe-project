import React from "react";
import { FaStarHalf } from "react-icons/fa";
import { Link } from "react-router";
const Book = ({ singleBook }) => {
  console.log(singleBook);

  const {author,bookName,category,image,publisher,bookId,rating,tags,yearOfPublishing} = singleBook;
  return (
    <Link to={`/BookDetails/${bookId}`}>
    <div className="card bg-base-100 w-96 shadow-sm border-1 p-6 border-gray-300">
      <figure className="p-3 bg-gray-100 w-4/5 mx-auto m-3 roudned-lg ">
        <img className="h-[166px]"
          src={image}
          alt="Shoes"
        />
      </figure>
      <div className="card-body">
        <div className="justify-center flex gap-8 ">
            {
                tags.map(tag => <button className="badge badge-secondary">{tag}</button>)
            }
        </div>
        <h2 className="card-title">
          {bookName}
          <div className="badge badge-secondary">{yearOfPublishing}</div>
        </h2>
        <p>
          By: {author}
        </p>
        <div className="border-t-1 border-dashed m-2"></div>
        <div className="card-actions justify-between">
          <div className="badge badge-outline">{category}</div>
          <div className="badge badge-outline">{rating}<FaStarHalf></FaStarHalf></div>
        </div>
      </div>
    </div>
    </Link>
  );
};

export default Book;
