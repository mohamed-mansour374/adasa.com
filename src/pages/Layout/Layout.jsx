import { Outlet } from "react-router-dom";
import Navbar from "../../components/navbar/Navbar";
import Footer from "../../components/footer/Footer";




export default function Layout() {
  return <>
  <header>
  <Navbar/>
  </header>

  <main>
  <div className="layout">
    <Outlet/>
  </div>
  </main>

  <Footer/>
  </>
}
