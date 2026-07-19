import { Link } from "react-router-dom";
import "../styles/notfound.css";

const NotFound = () => {
  return (
    <div className="notfound-page">
      <h1>404</h1>
      <h2>Page Not Found</h2>
      <p>The page you are looking for might have been moved or doesn't exist.</p>
      <Link to="/" className="notfound-btn">
        Back to Home
      </Link>
    </div>
  );
};

export default NotFound;
