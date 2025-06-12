export default function ProductVideo() {
  return (
    <div className="video-area video-bg" data-background="img/bg/video_bg.jpg">
      <div className="video-bg-overlay"></div>
      <div className="container">
        <div className="row">
          <div className="col-12">
            <div className="video-btn">
              <a
                href="#"
                className="popup-video ripple-white"
              >
                <i className="fas fa-play"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="video-shape one">
        <img src="img/others/video_shape01.png" alt="shape" />
      </div>
      <div className="video-shape two">
        <img src="img/others/video_shape02.png" alt="shape" />
      </div>
    </div>
  );
}
