import { NavLink } from "react-router-dom";
import "./NavAbout.css";

export default function NavAbout() {
  return (
    <>
      <nav id="navabout" >
        <div className="container-fluid px-4 py-2">
          <div className=" d-lg-flex flex-lg-wrap justify-content-between align-items-baseline ">
            <div>
            <input
              className="form-control  "
              type="search"
              placeholder="ابحث في المقالات..."
            />
          </div>

          <div className=" list">
            <ul className=" d-flex flex-wrap gap-3 list-unstyled m-0">
                <li> <NavLink to='all' className='btn text-decoration-none'>جميع المقالات</NavLink> </li>
                <li> <NavLink to='light' className='btn text-decoration-none'>اضاءة</NavLink> </li>
                <li> <NavLink to='portrait' className='btn text-decoration-none'>بورتيريه</NavLink> </li>
                <li> <NavLink to='landscapes' className='btn text-decoration-none'>مناظر طبيعيه</NavLink> </li>
                <li> <NavLink to='technologies' className='btn text-decoration-none'>تقنيات</NavLink> </li>
                <li> <NavLink to='equipment' className='btn text-decoration-none'>معدات</NavLink> </li>
            </ul>
          </div>
          </div>
        </div>
      </nav>
    </>
  );
}
