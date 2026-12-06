import { createBrowserRouter, Navigate } from "react-router-dom";
import Layout from "./pages/Layout/Layout";
import Home from "./pages/Home/Home";
import About from "./pages/About/About";
import Contact from "./pages/contact/Contact";
import All from "./components/about-components/all-api/All";
import Light from "./components/about-components/light/Light";
import Portrait from "./components/about-components/Portrait/Portrait";
import Landscapes from "./components/about-components/landscapes/Landscapes";
import Technologies from "./components/about-components/Technologies/Technologies";
import Equipment from "./components/about-components/Equipment/Equipment";





const router = createBrowserRouter([
    {path:'/' , element:<Layout/> , children:[
         {index:true , element:<Home/>},
        {path:'/about' , element:<About/> , children:[
            {index:true , element: <Navigate to='all' replace/>},
            {path:'/about/all', element: <All/>},
            {path:'light', element: <Light/>},
            {path:'portrait', element: <Portrait/>},
            {path:'landscapes', element: <Landscapes/>},
            {path:'technologies', element: <Technologies/>},
            {path:'equipment', element: <Equipment/>},
        ]},
        {path:'/contact', element:<Contact/>},
    ] },
])

export default router