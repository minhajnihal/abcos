
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="min-h-[500px] flex flex-col justify-center items-center text-center">
      <h1 className="text-7xl font-bold text-[#C8A97E]">404</h1>
      <h2 className="text-2xl font-bold mt-4">Page Not Found</h2>
      <p className="text-gray-500 mt-3">
        Sorry, the page you are looking for does not exist.
      </p>
      <Link to="/" className="primary-btn mt-6">
        Back to Home
      </Link>
    </div>
  );
}

export default NotFound;
