import './Rate.css'



export default function Rate() {
  return (
    <>
      <section id='rate'> 
        <div className=" container ">
            <div className="title text-center">
                <h3>قيمنا</h3>
                <p>المبادئ التي توجه كل ما نقوم بإنشائه</p>
            </div>
            <div className=" d-flex flex-wrap justify-content-center gap-3">
                
                <div className="card1">
                    <i className="fa-solid fa-bullseye fs-2"></i>
                    <h4 className="my-1 fw-bold">الجودة أولاً</h4>
                    <small className="">محتوى مدروس ومكتوب بخبرة</small>
                </div>
                <div className="card1">
                    <i className="fa-solid fa-bolt fs-2"></i>
                    <h4 className="my-1 fw-bold">تركيز عملي</h4>
                    <small className="">أمثلة واقعية يمكنك تطبيقها اليوم</small>
                </div>
                <div className="card1">
                    <i className="fa-solid fa-handshake fs-2"></i>
                    <h4 className="my-1 fw-bold">المجتمع</h4>
                    <small className="">تعلم مع آلاف المصورين</small>
                </div>
                <div className="card1">
                    <i className="fa-solid fa-rotate fs-2"></i>
                    <h4 className="my-1 fw-bold">دائماً محدث</h4>
                    <small className="">أحدث الاتجاهات وأفضل الممارسات</small>
                </div>
            </div>
        </div>
      </section>
    </>
  )
}
