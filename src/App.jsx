import {createBrowserRouter, RouterProvider,} from "react-router-dom";
import Home from "./pages/Home";
import Hotel from "./pages/Hotel";
import Exprience from "./pages/ContactUs";
import About from "./pages/About";
import Footer from "./components/Footer";
import RoomDetails from "./pages/RoomDetails";
import Navbar from "./components/Navbar";
import MyBooking from "./pages/MyBooking";
import Dashboard from "./pages/hotelOwner/Dashboard";
import AddRoom from "./pages/hotelOwner/AddRoom";
import ListRoom from "./pages/hotelOwner/ListRoom";
import Layout from "./pages/hotelOwner/Layout";
function App() {
  const router=createBrowserRouter([
    {
      path:"/",
      element:<>
      <Home/>
      <Footer/>
      </>
    },
    {
      path:"/hotel",
      element:<>
      <Hotel/>
      <Footer/>
      </>
    },
    {
      path: "/hotel/:id",
      element: <>
        <Navbar/>
        <RoomDetails />
        <Footer />
      </>
    },
    {
      path:"/contact",
      element:<>
      <Exprience/>
      <Footer/>
      </>
    },
    {
      path:"/about",
      element:<>
      <About/>
      <Footer/>
      </>
    },
    {
      path:"/my-bookings",
      element:<>
      <MyBooking/>
      <Footer/>
      </>
    },
   {
      path: "/owner",
      element: <Layout />,
      children: [
        {
          index: true,
          element: <Dashboard/>,
        },
        {
          path: "add-room",
          element: <AddRoom/>,
        },
        {
          path: "list-room",
          element: <ListRoom/>,
        },
      ],
    },
  
  ])
  return (
    <>
      <RouterProvider router={router}/>
      
    </>
  )
}

export default App
