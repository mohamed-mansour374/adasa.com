import { Link, useSearchParams } from "react-router-dom";
import Api from "../../../pages/api/Api";
import "./All.css";

export default function All() {
  const [searchParams] = useSearchParams();
  const q = (searchParams.get("q") || "").trim();

  let api = Api.posts;

  if (q !== "") {
    api = api.filter((post) => {
      return (
        post.title.includes(q) ||
        post.excerpt.includes(q) ||
        (post.tags || []).some((tag) => tag.includes(q)) ||
        post.author.name.includes(q)
      );
    });
  }

  if (api.length === 0) {
    return <p className="text-center w-100 py-5">مفيش نتايج مطابقة</p>;
  }

  return (
    <>
      {api.map((post) => {
        return (
          <div className="col-lg-4 col-md-6" key={post.id}>
                <div className="card overflow-hidden">
            <Link to={post.id} className=" text-decoration-none text-light ">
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
            </div>
        );
      })}
    </>
  );
}