import { Link } from 'react-router-dom';
import Api from '../../../pages/api/Api'
import './Light.css'



export default function Light() {

    const api = Api.posts.filter((post)=> post.category === "إضاءة")


  return (
    <>
    {api.map((post) => {
        return (
          <>
            <div className="col-lg-4 col-md-6">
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
          </>
        );
      })}
    </>
  )
}
