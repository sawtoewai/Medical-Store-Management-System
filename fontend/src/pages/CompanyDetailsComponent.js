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

    const match = { params: params };

    return (
      <Component 
        {...props} 
        history={history} 
        match={match} 
        params={params} 
        location={location} 
      />
    );
  };
}

class CompanyDetailsComponent extends React.Component {
  constructor(props) {
    super(props);
  }

  state = {
    errorRes: false,
    errorMessage: "",
    btnMessage: 0,
    sendData: false,
    companyBank: [],
    name: "",
    licese_no: "",
    address: "",
    contact_no: "",
    email: "",
    description: "",
    dataLoaded: false,
  };

  handleInputChange = (event) => {
    this.setState({
      [event.target.name]: event.target.value,
    });
  };

  formSubmit = async (event) => {
    event.preventDefault();
    this.setState({ btnMessage: 1 });

    const { name, licese_no, address, contact_no, email, description } = this.state;

    console.log("Sending Updated Data: ", { name, licese_no, address, contact_no, email, description });

    var apiHandler = new APIHandler();
    var response = await apiHandler.editCompanyData(
      name,
      licese_no,
      address,
      contact_no,
      email,
      description,
      this.props.match.params.id
    );
    
    console.log("Server Response: ", response);

    this.setState({
      btnMessage: 0,
      errorRes: response.data.error,
      errorMessage: response.data.message,
      sendData: true
    });
  };

  componentDidMount() {
    this.fetchCompanyData();
  }

  
  fetchCompanyData = async () => {
    try {
      var apihandler = new APIHandler();
      const companyId = this.props.match.params.id;

      var companydata = await apihandler.fetchCompanyDetails(companyId);
      console.log("Backend Company Data:", companydata);

      var bankDataResponse = await apihandler.fetchCompanyBankDetails(companyId);
      console.log("Backend Bank Data:", bankDataResponse);

      let details = companydata?.data?.data || companydata?.data || companydata;
      let bankList = [];
      if (bankDataResponse && bankDataResponse.data) {
        if (Array.isArray(bankDataResponse.data)) {
          bankList = bankDataResponse.data;
        } else if (bankDataResponse.data.data && Array.isArray(bankDataResponse.data.data)) {
          bankList = bankDataResponse.data.data;
        } else {
          bankList = [bankDataResponse.data];
        }
      }

      console.log("Final Processed Bank List Before Filter:", bankList);

      if (details) {
        const activeBankList = bankList.filter(
          (bank) => bank.bank_account_no !== "DELETED" && bank.ifsc_no !== "DELETED"
        );

        this.setState({
          companyBank: activeBankList,
          name: details.name || "",
          licese_no: details.licese_no || "",
          address: details.address || "",
          contact_no: details.contact_no || "",
          email: details.email || "",
          description: details.description || "",
          dataLoaded: true
        });
      } else {
        this.setState({ dataLoaded: true });
      }
    } catch (error) {
      console.error("Error fetching data from APIs:", error);
      this.setState({ dataLoaded: true });
    }
  }

  viewCompanyDetails = (company_id) => {
    console.log(company_id);
    console.log(this.props);
  };

  AddCompanyBank = () => {
    this.props.history.push("/addCompanyBank/" + this.props.match.params.id);
  };

  EditCompanyBank = (company_bank_id) => {
    console.log(company_bank_id);
    this.props.history.push(
      "/editcompanybank/" + this.props.match.params.id + "/" + company_bank_id
    );
  };

  DeleteCompanyBank = async (company_bank_id) => {
    if (window.confirm("Are you sure you want to delete this bank account?")) {
      try {
        var apihandler = new APIHandler();
        var response = await apihandler.deleteCompanyBankDetails(company_bank_id);
        if (response && (response.status === 200 || response.data?.error === false)) {
          alert("Bank details deleted successfully!");
          this.fetchCompanyData(); 
        } else {
          alert("Failed to delete: " + (response?.data?.message || "Server Error"));
        }
      } catch (error) {
        console.error("Error deleting bank:", error);
        alert("Something went wrong!");
      }
    }
  };


  render() {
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
                  <h2>EDIT Company</h2>
                </div>
                <div className="body">
                  <form onSubmit={this.formSubmit}>
                    <label htmlFor="name">Name</label>
                    <div className="form-group">
                      <div className="form-line">
                        <input
                          type="text"
                          id="name"
                          name="name"
                          className="form-control"
                          placeholder="Enter Company Name"
                          value={this.state.name} 
                          onChange={this.handleInputChange} 
                        />
                      </div>
                    </div>

                    <label htmlFor="licese_no">Licese No.</label>
                    <div className="form-group">
                      <div className="form-line">
                        <input
                          type="text"
                          id="licese_no"
                          name="licese_no"
                          className="form-control"
                          placeholder="Enter Licese No."
                          value={this.state.licese_no}
                          onChange={this.handleInputChange}
                        />
                      </div>
                    </div>

                    <label htmlFor="address">Address</label>
                    <div className="form-group">
                      <div className="form-line">
                        <input
                          type="text"
                          id="address"
                          name="address"
                          className="form-control"
                          placeholder="Enter Company Address"
                          value={this.state.address}
                          onChange={this.handleInputChange}
                        />
                      </div>
                    </div>

                    <label htmlFor="contact_no">Contact No.</label>
                    <div className="form-group">
                      <div className="form-line">
                        <input
                          type="text"
                          id="contact_no"
                          name="contact_no"
                          className="form-control"
                          placeholder="Enter Contact No."
                          value={this.state.contact_no}
                          onChange={this.handleInputChange}
                        />
                      </div>
                    </div>

                    <label htmlFor="email">Email</label>
                    <div className="form-group">
                      <div className="form-line">
                        <input
                          type="text"
                          id="email"
                          name="email"
                          className="form-control"
                          placeholder="Enter Company Email"
                          value={this.state.email}
                          onChange={this.handleInputChange}
                        />
                      </div>
                    </div>

                    <label htmlFor="description">Description</label>
                    <div className="form-group">
                      <div className="form-line">
                        <input
                          type="text"
                          id="description"
                          name="description"
                          className="form-control"
                          placeholder="Enter Description"
                          value={this.state.description}
                          onChange={this.handleInputChange}
                        />
                      </div>
                    </div>
                    <br />
                    <button
                      type="submit"
                      className="btn btn-primary m-t-15 waves-effect btn-block"
                      disabled={this.state.btnMessage !== 0}
                    >
                      {this.state.btnMessage === 0
                        ? "Edit Company"
                        : "Editing Company Please Wait.."}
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
                  <h2>Company Bank</h2>
                  <div className="header-dropdown m-r--5">
                    <button className="btn btn-info" onClick={this.AddCompanyBank}>
                      Add Company Bank
                    </button>
                  </div>
                </div>
                <div className="body table-responsive">
                  <table className="table table-hover">
                    <thead>
                      <tr>
                        <th>#ID</th>
                        <th>Account No.</th>
                        <th>IFSC Code</th>
                        <th>Added On</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {this.state.companyBank && this.state.companyBank.length > 0 ? (
                        this.state.companyBank.map((bank) => (
                          <tr key={bank.id}>
                            <td>{bank.id}</td>
                            <td>{bank.bank_account_no || bank.account_no || "-"}</td>
                            <td>{bank.ifsc_no || bank.ifsc_code || "-"}</td>
                            <td>{bank.added_on ? new Date(bank.added_on).toLocaleString() : "-"}</td>
                            <td>
                              <button
                                className="btn btn-warning"
                                style={{ marginRight: "5px" }}
                                onClick={() => this.EditCompanyBank(bank.id)}
                              >
                                EDIT
                              </button>
                              <button 
                                className="btn btn-danger"
                                style={{ marginRight: "5px" }}
                                onClick={() => this.DeleteCompanyBank(bank.id)}
                              >
                              DELETE
                            </button>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="5" className="text-center">No Bank Data Found</td>
                        </tr>
                      )}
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

export default withRouter(CompanyDetailsComponent);