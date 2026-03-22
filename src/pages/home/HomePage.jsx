import { useEffect, useState } from "react";
import axios from "axios";
import "./HomePage.css";
import Header from "../../components/Header.jsx";
import ProductsGrid from "./ProductsGrid.jsx";

function HomePage({ cart }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get("/api/products").then((response) => {
      setProducts(response.data);
    });
  }, []);

  return (
    <>
      <link
        rel="icon"
        type="image/svg+xml"
        href="../../public/images/home-favicon.png"
      />
      <title>Homepage</title>
      <Header cart={cart} />
      <div className="home-page">
        <ProductsGrid products={products} />
      </div>
    </>
  );
}
export default HomePage;
