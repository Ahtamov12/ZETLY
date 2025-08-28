import React from "react";
import { Route, Routes } from "react-router-dom";
import Details from "./components/Details";
import Category from "./components/Category";
import Statcard from "./components/Statcard";

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Statcard />} />
        <Route path="/category/:id" element={<Category />} />
        <Route path="/details/:id" element={<Details />} />{" "}
      </Routes>
    </>
  );
}
