import "./Login.css";

export default function Login() {
  return (
    <>
      <section id="login">
        <div className=" container">
          <div className="card-login">
            <div className="iconn">
              <i className=" fa-regular fa-envelope fs-4" />
            </div>
            <h3>
              اشترك في <span>نشرتنا الإخبارية</span>
            </h3>
            <p>
              احصل على نصائح التصوير الحصرية ودروس جديدة مباشرة في بريدك
              الإلكتروني
            </p>
            <div className=" d-flex flex-wrap justify-content-center gap-3 align-items-center mt-4">
              <div>
                <input
                  className=" form-control"
                  type="email"
                  placeholder="أدخل بريدك الإلكتروني"
                />
              </div>
              <button className="buttt text-light">
                <small className="fw-bold">اشترك الان</small>
              </button>
            </div>
            <div className=" d-flex justify-content-center gap-5 mt-4 footer">
                <small>انضم لـ +10,000 مصور</small>
                <small>بدون إزعاج</small>
                <small>إلغاء الاشتراك في أي وقت</small>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
