import { Outlet } from "react-router-dom";
import NavAbout from "../../components/about-components/navabout/NavAbout";
import OurBlog from "../../components/about-components/ourblog/OurBlog";




export default function About() {
  return (
    <>
      <OurBlog/>
      <NavAbout/>
      <div className=" container py-4">
        <div className=" row g-3">
            <Outlet/>
        </div>
      </div>
    </>
  )
}
