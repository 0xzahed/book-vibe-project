import React from "react";
import Root from "../Pages/Root/Root";
import { createBrowserRouter } from "react-router";
import ErrorPage from "../Pages/ErrorPage/ErrorPage";
import Home from "../Pages/Home/Home";
import About from "../Pages/About/About";
import BookDetails from "../Pages/BookDetails/BookDetails";
import FilterPage from "../Pages/FilterPage/FilterPage";
export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    errorElement: <ErrorPage></ErrorPage>,
    children: [
        {
            index: true,
            loader: ()=>fetch('booksData.json'),
            path: "/",
            Component: Home
        },
        {
          path: "/about",
          Component: About
        },
        {
          path: "/books",
          loader: ()=>fetch('/booksData.json'),
          Component: FilterPage
        },
        {
          path: '/BookDetails/:id',
          loader: ()=>fetch('/booksData.json'),
          Component: BookDetails
        }
    ]
  },
]);
