import React from "react";
import { Route, Routes } from "react-router-dom";
import Staticlayout from "./Staticlayout";
import Cart from "../pages/Cart";
import Homep from "../pages/Homemap";

const Allscreens: React.FC = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Staticlayout />}>
          <Route index element={<Homep />} />
          <Route path="/cart" element={<Cart />} />
        </Route>
      </Routes>
    </>
  );
};

export default Allscreens;
