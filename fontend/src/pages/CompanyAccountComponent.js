import React from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import AuthHandler from "../utils/AuthHandler";
import APIHandler from "../utils/APIHandler";

export function withRouter(Component) {
  return function WrappedComponent(props) {
    const navigate = useNavigate();
    const params = useParams();
    const location = useLocation();

    const history = {
      push: (url) => navigate(url),
      replace: (url) => navigate(url, { replace: true })
    };

    return <Component {...props} history={history} params={params} location={location} />;
  };
}

class CompanyAccountComponent extends React.Component {
  constructor(props) {
    super(props);
    this.formSubmit = this.formSubmit.bind(this);
  }

  state = {
    errorRes: false,
    errorMessage: "",
    btnMessage: 0,
    sendData: false,
    companyAccountdata: [],
    companylist: [],        
    selectedCompany: "", 
    dataLoaded: false,
  };

  async formSubmit(event) {
    event.preventDefault();
    this.setState({ btnMessage: 1 });

    const target = event.target;
    var apiHandler = new APIHandler();
    var response = await apiHandler.saveCompanyTransactionData(
      this.state.selectedCompany,            
      target.transation_type.value,
      target.transation_amount.value,      
      target.transation_date.value,
      target.payment_mode.value
    );
    
    console.log(response);
    
    if (response && response.data) {
      this.setState({ 
        btnMessage: 0,
        errorRes: response.data.error,
        errorMessage: response.data.message,
        sendData: true 
      });
      if (!response.data.error) {
        target.reset();
        this.setState({ selectedCompany: "" });
        this.updateDataAgain();
      }
    } else {
      this.setState({ btnMessage: 0 });
    }
  }

  componentDidMount() {
    this.fetchCompanyAccountData();
  }

  async fetchCompanyAccountData() {
    var apihandler = new APIHandler();
    var companydata = await apihandler.fetchCompanyOnly();
    this.updateDataAgain();
    
    let compList = companydata?.data?.data || companydata?.data || [];
    this.setState({ 
      companylist: Array.isArray(compList) ? compList : [],
      dataLoaded: true 
    });
  }

  async updateDataAgain() {
    var apihandler = new APIHandler();
    var companyAccountdata = await apihandler.fetchAllCompanyAccount();
    let accData = companyAccountdata?.data?.data || companyAccountdata?.data || [];
    this.setState({ 
      companyAccountdata: Array.isArray(accData) ? accData : [] 
    });
  }

  render() {
    const currentCompanyList = Array.isArray(this.state.companylist) ? this.state.companylist : [];
    const currentAccountData = Array.isArray(this.state.companyAccountdata) ? this.state.companyAccountdata : [];

    return (
      <section className="content">
        <div className="container-fluid">
          <div className="block-header">
            <h2>MANAGE COMPANY ACCOUNT</h2>
          </div>
          
          <div className="row clearfix">
            <div className="col-lg-12 col-md-12 col-sm-12 col-xs-12">
              <div className="card">
                <div className="header">
                  <h2>Add Company Account Bill</h2>
                </div>
                <div className="body">
                  <form onSubmit={this.formSubmit}>
                    
                    <div className="row">
                      <div className="col-lg-4">
                        <label htmlFor="company_select">Company</label>
                        <div className="form-group">
                          <div className="form-line">
                            <select 
                              className="form-control"
                              name="company_id"
                              id="company_select"
                              value={this.state.selectedCompany}
                              onChange={(e) => this.setState({ selectedCompany: e.target.value })}
                              required
                            >
                              <option value="">Select Company</option>
                              {currentCompanyList.map((item) => (
                                <option key={item.id} value={item.id}>
                                  {item.name}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>
                      </div>
                    
                      <div className="col-lg-4">
                        <label htmlFor="transation_type">Transation Type</label>
                        <div className="form-group">
                          <div className="form-line">
                            <select
                              id="transation_type"
                              name="transation_type"
                              className="form-control"
                              required
                            >
                              <option value="">Select Type</option>
                              <option value="1">Debit (1)</option>
                              <option value="2">Credit (2)</option>
                            </select>
                          </div>
                        </div>
                      </div>

                      <div className="col-lg-4">
                        <label htmlFor="transation_amount">Transation Amount</label>
                        <div className="form-group">
                          <div className="form-line">
                            <input
                              type="number"
                              id="transation_amount"
                              name="transation_amount"
                              className="form-control"
                              placeholder="Enter Transation Amount"
                              required
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="row">
                      <div className="col-lg-4">
                        <label htmlFor="transation_date">Transation Date</label>
                        <div className="form-group">
                          <div className="form-line">
                            <input
                              type="date"
                              id="transation_date"
                              name="transation_date"
                              className="form-control"
                              required
                            />
                          </div>
                        </div>
                      </div>

                      <div className="col-lg-4">
                        <label htmlFor="payment_mode">Payment Mode</label>
                        <div className="form-group">
                          <div className="form-line">
                            <input
                              type="text"
                              id="payment_mode"
                              name="payment_mode"
                              className="form-control"
                              placeholder="Enter Payment Mode"
                              required
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <br />
                    <button
                      type="submit"
                      className="btn btn-primary m-t-15 waves-effect btn-block"
                      disabled={this.state.btnMessage !== 0}
                    >
                      {this.state.btnMessage === 0
                        ? "Add Company Transaction"
                        : "Adding Company Transaction Please Wait.."}
                    </button>
                    <br />
                    
                    {this.state.errorRes === false && this.state.sendData === true && (
                      <div className="alert alert-success">
                        <strong>Success!</strong> {this.state.errorMessage}.
                      </div>
                    )}
                    {this.state.errorRes === true && this.state.sendData === true && (
                      <div className="alert alert-danger">
                        <strong>Failed!</strong> {this.state.errorMessage}.
                      </div>
                    )}
                  </form>
                </div>
              </div>
            </div>
          </div>
          
          <div className="row clearfix">
            <div className="col-lg-12 col-md-12 col-sm-12 col-xs-12">
              <div className="card">
                <div className="header">
                  {this.state.dataLoaded === false && (
                    <div className="text-center">
                      <div className="preloader pl-size-xl">
                        <div className="spinner-layer">
                          <div className="circle-clipper left"><div className="circle"></div></div>
                          <div className="circle-clipper right"><div className="circle"></div></div>
                        </div>
                      </div>
                    </div>
                  )}
                  <h2>All Companies Account Transactions</h2>
                </div>
                <div className="body table-responsive">
                  <table className="table table-hover">
                    <thead>
                      <tr>
                        <th>#ID</th>
                        <th>Company Name</th>
                        <th>Transation Type</th>
                        <th>Amount</th>
                        <th>Payment Mode</th>
                        <th>Added On</th>
                      </tr>
                    </thead>
                    <tbody>
                      {currentAccountData.map((companyaccount) => (
                        <tr key={companyaccount.id}>
                          <td>{companyaccount.id}</td>
                          <td>{companyaccount.company?.name || companyaccount.company_id || "N/A"}</td>
                          <td>
                            {companyaccount.transation_type == 1 ? "Debit" : "Credit"}
                          </td>
                          <td>{companyaccount.transation_amt || companyaccount.amount}</td>
                          <td>{companyaccount.payment_mode}</td>
                          <td>
                              {companyaccount.transation_date 
                                ? new Date(companyaccount.transation_date).toLocaleDateString() 
                                : "-"}
                            </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </section>
    );
  }
}

export default withRouter(CompanyAccountComponent);