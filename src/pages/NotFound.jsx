import Header from "../components/Header.jsx";
import "./NotFound.css";
function NotFound() {
  return (
    <div className="notFound-container">
      <Header />
      <div className="message">
        <h1>Page Not Found</h1>
      </div>
    </div>
  );
}
export default NotFound;
