import { Link, NavLink } from "react-router-dom";
import { useState } from "react";
import "./Navbar.css";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <nav className="navbar fixed-top ">
        <div className="container">
          <div className="d-flex justify-content-between w-100 align-items-center py-1">
            
            <div className="d-flex gap-1 align-items-center imageOne">
              <img
                src="/src/assets/logo-GdqARQRt.png"
                alt="عدسه"
              />
              <div>
                <h5 className="mb-0">عدسة</h5>
                <p className="mb-0">عالم التصوير الفوتوغرافي</p>
              </div>
            </div>

            <div className={`pages ${open ? 'open' : ''}`}>
              <ul className="d-flex list-unstyled m-0 p-0">
                <li className="py-3 px-2"><NavLink to='/' onClick={()=>setOpen(false)} className="text-decoration-none lii text-light">الرئيسية</NavLink></li>
                <li className="py-3 px-2"><NavLink to='/about' onClick={()=>setOpen(false)} className="text-decoration-none lii text-light">المدونة</NavLink></li>
                <li className="py-3 px-2"><NavLink to='/contact' onClick={()=>setOpen(false)} className="text-decoration-none lii text-light">من نحن</NavLink></li>
              </ul>
            </div>

            <div className="d-flex gap-3 align-items-center iconn">
              <i className="fa-solid fa-magnifying-glass"></i>
              <Link to='about'>
              <button className="butt text-light">
                <small className="fw-bold">ابدا بالقراءة</small>
              </button>
              </Link>
              <button className="menu-btn d-lg-none" onClick={()=>setOpen(!open)}>
                <i className={`fa-solid ${open ? 'fa-xmark' : 'fa-bars'} text-light`}></i>
              </button>
            </div>

          </div>
        </div>
      </nav>
    </>
  );
}