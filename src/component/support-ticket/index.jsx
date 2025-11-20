import React from "react";
import { Link } from "react-router-dom";

const index = () => {
  return (
    <>
      <div className="support-ticket">
        <div className="container">
          <div className="card">
            <div className="card-body">
              <div className="top-heading">
                <h3>Support Tickets</h3>
              </div>
              <div className="sponsored-main">
                <div className="subscription-toggel">
                </div>
                <div className="form-flex">
                  <div className="form-inner-flex-50">
                    <div className="form-inputs">
                      <label className="form-label">Subject</label>
                      <input type="text" placeholder="$500" />
                    </div>
                  </div>
                  <div className="form-inner-flex-50">
                    <div className="form-inputs">
                      <label className="form-label">Category</label>
                      <input type="text" placeholder="haierhh:G" />
                    </div>
                  </div>
                  <div className="form-inner-flex-100">
                    <div className="form-inputs">
                      <label className="form-label">Priority</label>
                      <input type="text" placeholder="irogdkg" />
                    </div>
                  </div>
                  <div className="form-inner-flex-100">
                    <div className="form-inputs">
                      <label className="form-label">Description </label>
                      <textarea
                        cols={4}
                        rows={4}
                        type="text"
                        placeholder="aiwvgoifbm"
                      />
                    </div>
                  </div>
                </div>
                <div className="sponsored-btn">
                  <Link to="#" className="btn btn-primary">
                    Continue to payment
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default index;
