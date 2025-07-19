import { createBrowserRouter } from "react-router";
import MainLayout from "../Layouts/MainLayout";
import Home from "../Pages/Home/Home";
import Register from "../Pages/Register/Register";
import Login from "../Pages/Login/Login";
import AddCar from "../Pages/add car/AddCar";
import PrivateRoute from "../provider/PrivateRoute";
import MyCar from "../Pages/myCar/MyCar";
import AvailableCars from "../Pages/availableCars/AvailableCars";
import CarDetails from "../Pages/CarDetails/CarDetails";
import MyBookings from "../Pages/myBookings/MyBookings";
import ErrorPage from "../Pages/errorPage/ErrorPage";

const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    children: [
        {
            index: true,
            Component: Home
        },
        {
          path: '/add-car',
          element: <PrivateRoute><AddCar></AddCar></PrivateRoute>
        },
        {
          path: '/my-cars/:email',
          loader: ({params}) => fetch(`https://auto-fleet-server.vercel.app/my-cars/${params.email}`),
          element: <PrivateRoute><MyCar></MyCar></PrivateRoute>
        },
        {
          path: '/available-car',
          loader: () => fetch('https://auto-fleet-server.vercel.app/all-cars'),
          Component: AvailableCars
        },
        {
          path: '/car-details/:id',
          loader: () => fetch('https://auto-fleet-server.vercel.app/all-cars'),
          Component: CarDetails
        },
        {
          path: '/my-bookings/:email',
          loader: ({params}) => fetch(`https://auto-fleet-server.vercel.app/myBookings/${params.email}`),
          element: <PrivateRoute><MyBookings></MyBookings></PrivateRoute>
        },
        {
            path: '/register',
            Component: Register
        },
        {
            path: '/login',
            Component: Login
        },
        
    ]
  },
  {
          path: '/*',
          Component: ErrorPage
        }
]);

export default router;