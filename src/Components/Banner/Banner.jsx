import React from "react";
import bookImage from "../../assets/books.jpg";
const Banner = () => {
  return (
    <div className="p-10 flex justify-around items-center">
      <div>
        <h1>Books to freshen up your bookshelf</h1>
        <button className="btn btn-primary">View The List</button>
      </div>
      <div>
        <img className="w-6/12 rounded-2xl" src={bookImage} alt="" />
      </div>
    </div>
  );
};

export default Banner;
