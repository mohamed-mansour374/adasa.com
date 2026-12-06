import { NavLink } from 'react-router-dom'
import './hero.css'

export default function Hero() {
  return (
    <>
      <section id="hero">
        <div className=" container">
          <div className="span">
            <small className="">مرحباً بك في عدسة</small>
          </div>
          <div className="head my-4 text-center">
            <h1>اكتشف <span>فن</span> <br />التصوير الفوتوغرافي</h1>
            <p>انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في <br />التصوير.</p>
          </div>
          <div className="butns d-flex justify-content-center gap-3 my-5">
            <button className=" btn button1">
              <NavLink to='/about'  className="text-decoration-none lii text-light">
              <span>استكشف المقالات</span>
              <i class="fa-solid fa-arrow-left me-2 text-light"></i>
              </NavLink>
            </button>
            <button className=" btn button2">
              <NavLink to='/contact'  className="text-decoration-none lii text-light">
              <i class="fa-solid fa-circle-exclamation ms-2"></i>
              <span>اعرف المزيد</span>
              </NavLink>
            </button>
          </div>
          <div className="d-flex flex-wrap justify-content-center gap-3 text-center mt-4">
            <div className="card1 ">
              <i class="fa-solid fa-newspaper "></i>
              <h4 className="my-1 fw-bold">+50</h4>
              <small className="">مقاله</small>
            </div>
            <div className="card1 ">
              <i class="fa-solid fa-users"></i>
              <h4 className="my-1 fw-bold">+10الف</h4>
              <small className="">قارئ</small>
            </div>
            <div className="card1 ">
              <i class="fa-solid fa-folder-open"></i>
              <h4 className="my-1 fw-bold">4</h4>
              <small className="">تصنيفات</small>
            </div>
            <div className="card1 ">
              <i class="fa-solid fa-pen-nib"></i>
              <h4 className="my-1 fw-bold">6</h4>
              <small className="">كاتب</small>
            </div>
            
          </div>
        </div>
      </section>
    </>
  )
}
