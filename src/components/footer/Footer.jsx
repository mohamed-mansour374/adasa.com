import { Link } from "react-router-dom";
import "./Footer.css";

export default function Footer() {

  return (
    <>
      <footer id="footerrr">
        <div className="container">
          <div className="d-flex flex-wrap borderr">
            <div className="item1 w-25">
              <div className=" d-flex align-items-center gap-2 mb-3">
                <div className="aaa">ع</div>
                <h6 className="">عدسة</h6>
              </div>
              <p>
                مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار
                المحترفين ونصائح عملية لتطوير مهاراتكم.
              </p>
              <div className=" d-flex gap-3">
                <div className="icons">
                    <Link target="_blank" to='https://github.com/'><i className="fa-brands fa-github"></i></Link>
                </div>
                <div className="icons">
                    <Link target="_blank" to='https://x.com/'><i className="fa-brands fa-x-twitter"></i></Link>
                </div>
                <div className="icons">
                    <Link target="_blank" to='https://www.linkedin.com/login'><i className="fa-brands fa-square-linkedin"></i></Link>
                </div>
                <div className="icons">
                    <Link target="_blank" to='https://www.youtube.com/'><i className="fa-brands fa-youtube fs-5"></i></Link>
                </div>

              </div>
            </div>
            <div className="item2 w-25">
              <div className="m-auto w-50 px-4">
                <div className=" pe-5 mb-4">
                  <h6>استكشف</h6>
                </div>
              <ul className=" p-0 list-unstyled">
                <li className=" my-2"><Link className=" text-decoration-none" to='/'><i class="fa-solid fa-angle-left"></i> <span>الرئيسيه</span></Link></li>
                <li className=" my-2"><Link className=" text-decoration-none" to='/about'><i class="fa-solid fa-angle-left"></i> <span>المدونة</span></Link></li>
                <li className=" my-2"><Link className=" text-decoration-none" to='/contact'><i class="fa-solid fa-angle-left"></i> <span>من نحن</span></Link></li>
              </ul>
              </div>
            </div>  
            <div className="item2 w-25 ">
              <div className="m-auto w-75 px-4">
                <div className=" pe-5 mb-4">
                  <h6>التصنيفات</h6>
                </div>
              <ul className=" p-0 list-unstyled">
                <li className=" my-2"><Link className=" text-decoration-none" to='/about/light'><i class="fa-solid fa-angle-left"></i> <span>اضاءة</span></Link></li>
                <li className=" my-2"><Link className=" text-decoration-none" to='/about/portrait'><i class="fa-solid fa-angle-left"></i> <span>بورتيريه</span></Link></li>
                <li className=" my-2"><Link className=" text-decoration-none" to='/about/landscapes'><i class="fa-solid fa-angle-left"></i> <span>مناظر طبيعيه</span></Link></li>
                <li className=" my-2"><Link className=" text-decoration-none" to='/about/technologies'><i class="fa-solid fa-angle-left"></i> <span>تقنيات</span></Link></li>
              </ul>
              </div>
            </div>
            <div className="item2 w-25 ">
              <div className=" w-100 px-4">
                <div className="pe-5 mb-4">
                  <h6>ابقى على اطلاع</h6>
                </div>
                <div>
                  <p>اشترك للحصول على أحدث المقالات والتحديثات.</p>
                  <div>
                    <form>
                    <input type="email" className=" form-control" placeholder="أدخل بريدك الإلكتروني" />
                    <button className=" mt-2 btn bttn w-100 rounded-5">اشترك</button>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className=" d-lg-flex flex-wrap justify-content-between pt-3">
            <div className="">
              <p>© 2026 عدسة. صنع بكل حب جميع الحقوق محفوظة.</p>
            </div>
            <div className=" d-flex gap-2">
              <span>شروط الخدمة</span>
              <span>سياسة الخصوصية</span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
