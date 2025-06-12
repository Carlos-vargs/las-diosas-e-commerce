export default function StatisticsArea() {
  return (
    <section className="fact-area">
      <div className="container">
        <div className="fact-items-wrapper">
          <div className="row g-0 justify-content-center">
            <div className="col-lg-4 col-md-6 col-sm-9">
              <div className="fact-item">
                <div className="chart" data-percent="65">
                  <span className="percentage">
                    65<small>%</small>
                  </span>
                </div>
                <div className="fact-content">
                  <h4 className="title">Active Members</h4>
                  <span>Yes we did it asap software</span>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 col-sm-9">
              <div className="fact-item">
                <div className="chart" data-percent="90">
                  <span className="percentage">
                    90<small>%</small>
                  </span>
                </div>
                <div className="fact-content">
                  <h4 className="title">Projects Done</h4>
                  <span>Yes we did it asap software</span>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 col-sm-9">
              <div className="fact-item">
                <div className="chart" data-percent="80">
                  <span className="percentage">
                    80<small>%</small>
                  </span>
                </div>
                <div className="fact-content">
                  <h4 className="title">Get Rewards</h4>
                  <span>Yes we did it asap software</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
