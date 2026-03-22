import Header from "../components/Header.jsx";
import "./NotFound.css";
function NotFound({ cart }) {
  return (
    <div className="notFound-container">
      <Header cart={cart} />
      <div className="message">
        <h1>Page Not Found</h1>
      </div>
    </div>
  );
}
export default NotFound;
