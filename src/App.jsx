// src/App.jsx
import { HashRouter } from "react-router-dom";
import AppRoutes from "./Routes/AppRoutes";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css"; // Import toast styles

function App() {
  return (
    <HashRouter>
      <div className="flex flex-col min-h-screen w-full overflow-x-hidden">
        <main className="flex-grow">
          <AppRoutes />
        </main>

        {/* Toast container should be outside Routes but inside the root app */}
        <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="colored"
        />
      </div>
    </HashRouter>
  );
}

export default App;
