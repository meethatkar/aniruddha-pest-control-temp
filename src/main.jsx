import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import App from "./App.jsx";
import { Services, AboutUs, Booking, Home, Login, Signup, ServiceDetails, BookingSuccess } from './pages/index.js'
import MyAccount from './pages/MyAccount.jsx';
import { ProtectedRoute } from './Components/ProtectedRoute.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/services",
        element: <Services />,
      },
      {
        path: "/services/:slug",
        element: <ServiceDetails />
      },
      {
        path: "/login",
        element: <Login />
      },
      {
        path: "/signup",
        element: <Signup />
      },
      {
        path: "/booking",
        element: <Booking />
      },
      {
        path: "/about",
        element: <AboutUs />
      },
      {
        path: "/booking-summary",
        element: <BookingSuccess />
      },
      {
        path: "/account",
        element:
          <ProtectedRoute>
            <MyAccount />
          </ProtectedRoute>
      }
    ]
  }
])

createRoot(document.getElementById('root')).render(
  // <StrictMode>
  <RouterProvider router={router} />
  // </StrictMode>,
)
