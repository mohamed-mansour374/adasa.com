import { Link } from "react-router-dom";
import Api from "../../../pages/api/Api";
import "./Categories.css";


export default function Categories() {

    const api = Api.posts
    

  return (
    <>
      <section id="categories">
        <div className=" container">
          <div className="span">
            <small className="">التصنيفات</small>
          </div>
          <div className=" text">
            <h2>استكشف حسب الموضوع</h2>
            <p>اعثر على محتوى مصمم حسب اهتماماتك</p>
          </div>
          <div className=" d-lg-flex flex-wrap gap-3">
            <div className=" mini-card my-sm-3 position-relative">
                <Link to='/about/light' className=" text-decoration-none text-light">
                <div className=" layer position-absolute">
                </div>
                <div>
                    <div className="icon">
                    <i className="fa-solid fa-gear fs-4"></i>
                </div>
                <div className=" mt-3">
                    <span className="">اضاءة</span>
                    <small className=" mt-2 d-block">{api.filter((post)=> post.category === "إضاءة").length} مقاله </small>
                </div>
                </div>
                <div className=" position-absolute left">
                    <i className="fa-solid fa-circle-left fs-4" />
                </div>
                </Link>
            </div>
            <div className=" mini-card my-sm-3 position-relative">
                <Link to='/about/portrait' className=" text-decoration-none text-light">
                <div className=" layer position-absolute">
                </div>
                <div>
                    <div className="icon">
                    <i className="fa-solid fa-user fs-3" />
                </div>
                <div className=" mt-3">
                    <span className="">بورتريه</span>
                    <small className=" mt-2 d-block">{api.filter((post)=> post.category === "بورتريه").length} مقاله </small>
                </div>
                </div>
                <div className=" position-absolute left">
                    <i className="fa-solid fa-circle-left fs-4" />
                </div>
                </Link>
            </div>
            <div className=" mini-card my-sm-3 position-relative">
               <Link to='/about/landscapes' className=" text-decoration-none text-light" >
                <div className=" layer position-absolute">
                </div>
                <div>
                    <div className="icon">
                   <i className="fa-solid fa-mountain-sun fs-3" />
                </div>
                <div className=" mt-3">
                    <span className="">مناظر طبيعية</span>
                    <small className=" mt-2 d-block">{api.filter((post)=> post.category === "مناظر طبيعية").length} مقاله </small>
                </div>
                </div>
                <div className=" position-absolute left">
                    <i className="fa-solid fa-circle-left fs-4" />
                </div>
               </Link>
            </div>
            <div className=" mini-card my-sm-3 position-relative">
                <Link to='/about/technologies' className=" text-decoration-none text-light">
                <div className=" layer position-absolute">
                </div>
                <div>
                    <div className="icon">
                    <i className="fa-solid fa-sliders fs-3" />
                </div>
                <div className=" mt-3">
                    <span className="">تقنيات</span>
                    <small className=" mt-2 d-block">{api.filter((post)=> post.category === "تقنيات").length} مقاله </small>
                </div>
                </div>
                <div className=" position-absolute left">
                    <i className="fa-solid fa-circle-left fs-4" />
                </div>
                </Link>
            </div>
            <div className=" mini-card my-sm-3 position-relative">
                <Link to='/about/equipment' className=" text-decoration-none text-light">
                <div className=" layer position-absolute">
                </div>
                <div>
                    <div className="icon">
                    <i className="fa-solid fa-gear fs-4"></i>
                </div>
                <div className=" mt-3">
                    <span className="">معدات</span>
                    <small className=" mt-2 d-block">{api.filter((post)=> post.category === "معدات").length} مقاله </small>
                </div>
                </div>
                <div className=" position-absolute left">
                    <i className="fa-solid fa-circle-left fs-4" />
                </div>
                </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
