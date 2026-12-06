import './OurMission.css'



export default function OurMission() {

    return (
    <>
      <section id="Our-mission">
        <div className=" container">
          <div className="span">
            <small className="">من نحن</small>
          </div>
          <div className="head my-4 text-center">
            <h1> مهمتنا هي <span>الإعلام والإلهام</span> </h1>
            <p>مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار المحترفين ونصائح عملية لتطوير مهاراتكم. نحن شغوفون بمشاركة المعرفة ومساعدة المصورين على تنمية مهاراتهم من خلال محتوى عالي الجودة.</p>
          </div>
          
          <div className="d-flex justify-content-center gap-3 text-center mt-4">
            <div className="card1">
              <i class="fa-solid fa-users"></i>
              <h4 className="my-1 fw-bold">+2مليون</h4>
              <small className="">قارئ شهرياً</small>
            </div>
            <div className="card1">
              <i class="fa-solid fa-newspaper "></i>
              <h4 className="my-1 fw-bold">+500</h4>
              <small className="">مقالة منشورة</small>
            </div>
            <div className="card1">
              <i class="fa-solid fa-pen-nib"></i>
              <h4 className="my-1 fw-bold">+50</h4>
              <small className="">كاتب خبير</small>
            </div>
            
            <div className="card1">
              <i class="fa-solid fa-folder-open"></i>
              <h4 className="my-1 fw-bold">+15</h4>
              <small className="">تصنيف</small>
            </div>
            
            
          </div>
        </div>
      </section>
    </>
  )
}
