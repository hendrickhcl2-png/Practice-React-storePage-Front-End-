import { useEffect, useState } from "react";
import axios from "axios";
import "./HomePage.css";
import Header from "../../components/Header.jsx";
import ProductsGrid from "./ProductsGrid.jsx";

function HomePage({ cart, loadCart }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const getAppData = async () => {
      const response = await axios.get("/api/products");
      setProducts(response.data);
    };
    getAppData();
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
        <ProductsGrid products={products} loadCart={loadCart} />
      </div>
    </>
  );
}
export default HomePage;
