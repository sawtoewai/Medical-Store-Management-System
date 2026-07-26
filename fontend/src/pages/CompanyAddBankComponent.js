import React, { useState } from "react";
import { Link, useParams } from "react-router-dom";
import AuthHandler from "../utils/AuthHandler";
import APIHandler from "../utils/APIHandler";

function CompanyAddBankComponent() {
  const { id } = useParams();

  const [errorRes, setErrorRes] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [btnMessage, setBtnMessage] = useState(0);
  const [sendData, setSendData] = useState(false);

  const formSubmit = async (event) => {
    event.preventDefault();
    setBtnMessage(1);

    const bankAccountNo = event.target.bank_account_no.value;
    const ifscNo = event.target.ifsc_no.value;

    try {
      const apiHandler = new APIHandler();
      const response = await apiHandler.saveCompanyBankData(bankAccountNo, ifscNo, id);
      
      console.log(response);
      
      setErrorRes(response.data.error);
      setErrorMessage(response.data.message);
      setSendData(true);
    } catch (error) {
      console.error("API Error:", error);
      setErrorRes(true);
      setErrorMessage("Something went wrong. Please try again.");
      setSendData(true);
    } finally {
      setBtnMessage(0);
    }
  };

  return (
    <section className="content">
      <div className="container-fluid">
        <div className="block-header">
          <h2>MANAGE COMPANY</h2>
        </div>
        <div className="row clearfix">
          <div className="col-lg-12 col-md-12 col-sm-12 col-xs-12">
            <div className="card">
              <div className="header">
                <h2>Add Company Bank #{id}</h2>
              </div>
              <div className="body">
                <form onSubmit={formSubmit}>
                  <label htmlFor="bank_account_no">Account No</label>
                  <div className="form-group">
                    <div className="form-line">
                      <input
                        type="text"
                        id="bank_account_no"
                        name="bank_account_no"
                        className="form-control"
                        placeholder="Enter Company Account No."
                        required
                      />
                    </div>
                  </div>
                  
                  <label htmlFor="ifsc_no">IFSC No.</label>
                  <div className="form-group">
                    <div className="form-line">
                      <input
                        type="text"
                        id="ifsc_no"
                        name="ifsc_no"
                        className="form-control"
                        placeholder="Enter IFSC Code."
                        required
                      />
                    </div>
                  </div>

                  <br />
                  <button
                    type="submit"
                    className="btn btn-primary m-t-15 waves-effect btn-block"
                    disabled={btnMessage !== 0}
                  >
                    {btnMessage === 0
                      ? "Add Company Bank"
                      : "Adding Company Bank Please Wait.."}
                  </button>
                  <br />

                  {sendData && !errorRes && (
                    <div className="alert alert-success">
                      <strong>Success!</strong> {errorMessage}.
                      <Link to={`/companydetails/${id}`} className="btn btn-info ml-2">
                        Back to Company Details
                      </Link>
                    </div>
                  )}

                  {sendData && errorRes && (
                    <div className="alert alert-danger">
                      <strong>Failed!</strong> {errorMessage}.
                    </div>
                  )}
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CompanyAddBankComponent;