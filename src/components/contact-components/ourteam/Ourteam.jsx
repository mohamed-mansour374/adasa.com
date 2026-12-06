import { Link } from "react-router-dom";
import Api from "../../../pages/api/Api";
import "./Ourteam.css";

export default function Ourteam() {
  const api = Api.posts;

  return (
    <>
      <section id="team">
        <div className=" container">
          <div className="span">
            <small className="">فريقنا</small>
          </div>
          <div className="title2 text-center">
            <h3>تعرف على كتابنا</h3>
            <p>
              فريقنا من المصورين والكتاب ذوي الخبرة شغوفون بمشاركة معرفتهم مع
              المجتمع.
            </p>
          </div>
          <div className="row gap-3 justify-content-center">
            {api.map((post) => (
              <>
                <div className="card2 col-sm-8 col-md-4 col-lg-3">
                  <img src={post.author.avatar} alt="" />
                  <h4 className="my-2 fw-bold">{post.author.name}</h4>
                  <small className="desc">{post.author.role}</small>
                  <div className=" d-flex gap-2 justify-content-center mt-3">
                    <div className="icons">
                      <Link target="_blank" to="https://github.com/">
                        <i className="fa-brands fa-github"></i>
                      </Link>
                    </div>
                    <div className="icons">
                      <Link target="_blank" to="https://x.com/">
                        <i className="fa-brands fa-x-twitter"></i>
                      </Link>
                    </div>
                    <div className="icons">
                      <Link target="_blank" to="https://www.linkedin.com/login">
                        <i className="fa-brands fa-square-linkedin"></i>
                      </Link>
                    </div>
                    
                  </div>
                </div>
              </>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
