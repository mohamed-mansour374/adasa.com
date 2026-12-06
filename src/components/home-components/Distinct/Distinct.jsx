import { Link, NavLink } from "react-router-dom";
import "./Distinct.css";
import Api from "../../../pages/api/Api";

export default function Distinct() {

  const api = Api.posts.slice(0, 3);

  return (
    <>
      <section id="Distinct">
        <div className=" container">
          <div className="span2">
            <small className="">مميز</small>
          </div>

          <div className="">
            <h2 className=" my-1">مقالات مختارة</h2>
            <div className=" d-flex flex-wrap justify-content-between align-items-baseline">
              <p className="prg">محتوى منتقى لبدء رحلة تعلمك</p>
              <button className=" btn show text-light">
                <NavLink
                  to="/about"
                  className="text-decoration-none lii text-light"
                >
                  <span className=" fw-bold"> عرض الكل</span>
                  <i class="fa-solid fa-chevron-left text-light me-1"></i>
                </NavLink>
              </button>
            </div>
          </div>

          {api.map((post) => (
            <div className=" cardd my-3 d-flex gap-2 " key={post.id}>
              <div className=" cardImage ">
                <img src={post.image} className="" alt="..." />
              </div>
              <div className="card-body w-50">
                <div className="category">{post.category}</div>
                <div className="py-3">
                  <h4 className="my-1 card-title">{post.title}</h4>
                  <p className="card-text">{post.excerpt}</p>
                </div>

                <div className="d-flex justify-content-between">
                  <div className=" avatar d-flex gap-1">
                    <div className=" position-relative">
                      <img src={post.author.avatar} alt="" />
                      <div className=" position-absolute circlee"></div>
                    </div>
                    <div>
                      <small className="fg-2">{post.author.name}</small>
                      <br />
                      <small className="fg-2">{post.date}</small>
                    </div>
                  </div>
                  <div className=" mt-2 ">
                    <button className="btn d-flex gap-2 align-items-baseline ">
                      <h6>
                        <Link
                          to="/about"
                          className=" text-decoration-none read"
                        >
                          اقرأ المقال
                        </Link>
                      </h6>
                      <i class="fa-solid fa-arrow-left-long read"></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
