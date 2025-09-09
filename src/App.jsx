import './App.css';
import { createBrowserRouter, RouterProvider, Navigate } from "react-router-dom";
import { Provider } from "react-redux";
import { store } from './redux/store';
import { useSelector } from "react-redux";
import LandingPage from './components/views/home/LandingPage';
import Product from './components/views/product/Product';
import Pricing from './components/views/pricing/Pricing';
import About from './components/views/about/About';
import Blog from './components/views/blog/Blog';
import Login from './adminComponents/auth/Login';
import Register from './adminComponents/auth/Register';
import AdminHome from './adminComponents/adminHome/AdminHome';
import Dashboard from './adminComponents/dashboard/Dashboard';
import Market from './adminComponents/market/Market';
import Predicted from './adminComponents/predicted/Predicted';
import Subscription from './adminComponents/subscription/Subscription';
import Profile from './adminComponents/profile/Profile';
import Discover from './adminComponents/discover/Discover';
import Help from './adminComponents/help/Help';
import Settings from './adminComponents/settings/Settings';
import MarketPredictionIndex from './adminComponents/dashboard/MarketPredictionIndex';
import FearGearIndex from './adminComponents/FearGearIndex';
import MarketPredictionChart from './adminComponents/MarketPredictionChart';
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import NotFoundPage from './components/views/NotFound/NotFoundPage';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Cursor from './components/globalComponents/Cursor';
import PrivacyPolicy from './components/views/PrivacyPolicy/PrivacyPolicy';
import TermsandConditions from './components/Terms&Conditions';
import CookiesPolicy from './components/views/cookiesPolicy/CookiesPolicy';
import MiningDashboard from './adminComponents/mining/Mining';

const PrivateRoute = ({ children }) => {
  const { isAuthenticated } = useSelector((state) => state.auth);
  console.log("PrivateRoute - isAuthenticated:", isAuthenticated);
  return isAuthenticated ? children : <Navigate to="/login" replace />;
};

function App() {
   const router = createBrowserRouter([
    { path: "/", element: <LandingPage /> },
    { path: "/product", element: <Product /> },
    { path: "/pricing", element: <Pricing /> },
    { path: "/about", element: <About /> },
    { path: "/blog", element: <Blog /> },
    { path: "/MarketPredictionIndex", element: <MarketPredictionIndex /> },
    { path: "/FearGearIndex", element: <FearGearIndex /> },
    { path: "/MarketPredictionChart", element: <MarketPredictionChart /> },
    { path: "/PrivacyPolicy", element: <PrivacyPolicy /> },
    { path: "/login", element: <Login /> },
    { path: "/register", element: <Register /> },
    { path: "*", element: <NotFoundPage /> },
    { path: "/TermsandConditions", element: <TermsandConditions /> },
    { path: "/cookiespolicy", element: <CookiesPolicy /> },


    {
      path: "/admin",
      element: <PrivateRoute><AdminHome /></PrivateRoute>,
      children: [
        { path: "", element: <Navigate to="/admin/dashboard" replace /> },
        { path: "dashboard", element: <Dashboard /> },
        { path: "market", element: <Market /> },
        { path: "predicted", element: <Predicted /> },
        { path: "subscription", element: <Subscription /> },
        { path: "profile", element: <Profile /> },
        { path: "discover", element: <Discover /> },
        { path: "help", element: <Help /> },
         { path: "mining", element: <MiningDashboard /> },
        { path: "settings", element: <Settings /> },
      ],
    },
  ]);

  return (
    <Provider store={store}>
      <Cursor/>
      <div className="app-container"> {/* <- Add this wrapper */}
      <RouterProvider router={router} />
      </div>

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
      />
    </Provider>
  );
}

export default App;


// import './App.css';
// import { createBrowserRouter, RouterProvider, Navigate } from "react-router-dom";
// import { Provider } from "react-redux";
// import { store } from './redux/store';
// import LandingPage from './components/views/home/LandingPage';
// import Product from './components/views/product/Product';
// import Pricing from './components/views/pricing/Pricing';
// import About from './components/views/about/About';
// import Blog from './components/views/blog/Blog';
// import Login from './adminComponents/auth/Login';
// import Register from './adminComponents/auth/Register';
// import AdminHome from './adminComponents/adminHome/AdminHome';
// import Dashboard from './adminComponents/dashboard/Dashboard';
// import Market from './adminComponents/market/Market';
// import Predicted from './adminComponents/predicted/Predicted';
// import Subscription from './adminComponents/subscription/Subscription';
// import Profile from './adminComponents/profile/Profile';
// import Discover from './adminComponents/discover/Discover';
// import Help from './adminComponents/help/Help';
// import Settings from './adminComponents/settings/Settings';
// import MarketPredictionIndex from './adminComponents/dashboard/MarketPredictionIndex';
// import FearGearIndex from './adminComponents/FearGearIndex';
// import MarketPredictionChart from './adminComponents/MarketPredictionChart';
// import { ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import NotFoundPage from './components/views/NotFound/NotFoundPage';
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";
// import Cursor from './components/globalComponents/Cursor';
// import PrivacyPolicy from './components/views/PrivacyPolicy/PrivacyPolicy';
// import TermsandConditions from './components/Terms&Conditions';
// import CookiesPolicy from './components/views/cookiesPolicy/CookiesPolicy';

// function App() {
//    const router = createBrowserRouter([
//     { path: "/", element: <LandingPage /> },
//     { path: "/product", element: <Product /> },
//     { path: "/pricing", element: <Pricing /> },
//     { path: "/about", element: <About /> },
//     { path: "/blog", element: <Blog /> },
//     { path: "/MarketPredictionIndex", element: <MarketPredictionIndex /> },
//     { path: "/FearGearIndex", element: <FearGearIndex /> },
//     { path: "/MarketPredictionChart", element: <MarketPredictionChart /> },
//     { path: "/PrivacyPolicy", element: <PrivacyPolicy /> },
//     { path: "/login", element: <Login /> },
//     { path: "/register", element: <Register /> },
//     { path: "*", element: <NotFoundPage /> },
//     { path: "/TermsandConditions", element: <TermsandConditions /> },
//     { path: "/cookiespolicy", element: <CookiesPolicy /> },

//     // admin routes without protection
//     {
//       path: "/admin",
//       element: <AdminHome />,
//       children: [
//         { path: "", element: <Navigate to="/admin/dashboard" replace /> },
//         { path: "dashboard", element: <Dashboard /> },
//         { path: "market", element: <Market /> },
//         { path: "predicted", element: <Predicted /> },
//         { path: "subscription", element: <Subscription /> },
//         { path: "profile", element: <Profile /> },
//         { path: "discover", element: <Discover /> },
//         { path: "help", element: <Help /> },
//         { path: "settings", element: <Settings /> },
//       ],
//     },
//   ]);

//   return (
//     <Provider store={store}>
//       <Cursor/>
//       <div className="app-container">
//         <RouterProvider router={router} />
//       </div>

//       <ToastContainer
//         position="top-right"
//         autoClose={3000}
//         hideProgressBar={false}
//         newestOnTop={false}
//         closeOnClick
//         rtl={false}
//         pauseOnFocusLoss
//         draggable
//         pauseOnHover
//       />
//     </Provider>
//   );
// }

// export default App;
