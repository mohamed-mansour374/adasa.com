import { Link } from "react-router-dom";
import "./Latest.css";
import Api from "../../../pages/api/Api";

export default function Latest() {

    const api = Api.posts.slice(3,6)


  return (
    <>
      <section id="latest">
        <div className=" container">
          <div className="span">
            <small className="">الاحدث</small>
          </div>
          <h2 className=" my-3">احدث المقالات</h2>
          <div className=" d-flex justify-content-between">
            <div>
              <p>محتوى جديد طازج من المطبعة</p>
            </div>
            <button className="btn d-flex gap-2 align-items-baseline ">
              <h6>
                <Link to="/about" className=" text-decoration-none read">
                  عرض جميع المقالات
                </Link>
              </h6>
              <i className="fa-solid fa-arrow-left-long read" />
            </button>
          </div>
          <div className="d-lg-flex gap-3 justify-content-center carrd">
            {api.map((post)=>{
            return <>
            <div className="card overflow-hidden">
            <Link to="/about" className=" text-decoration-none text-light ">
            <img src={post.image} className="card-img-top" alt="..." />
            <div className="card-body">
                <p>{post.readTime} . {post.date}</p>
              <h4 className="card-title">{post.title}</h4>
              <p className="card-text">
                {post.excerpt}
              </p>
            </div>
            
            <div className="card-body d-flex justify-content-between align-items-center">
              <div className=" d-flex align-items-center gap-2">
                <div>
                    <img src={post.author.avatar} alt="" />
                </div>
                <div>
                    <h6 className=" text-light m-0">{post.author.name}</h6>
                    <span>{post.author.role}</span>
                </div>
              </div>
              <i className="fa-solid fa-circle-chevron-left fs-4 " />
            </div>
            </Link>
          </div>
          </>
          })}
          </div>
        </div>
      </section>
    </>
  );
}
