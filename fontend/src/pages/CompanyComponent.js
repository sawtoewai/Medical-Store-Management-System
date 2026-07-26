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

class CompanyComponent extends React.Component {
  constructor(props) {
    super(props);
  }

  state = {
    errorRes: false,
    errorMessage: "",
    btnMessage: 0,
    sendData: false,
    companyDataList: [],
    dataLoaded: false,
  };

  formSubmit = async (event) => {
    event.preventDefault();
    this.setState({ btnMessage: 1 });

    const target = event.target;
    const name = target.name.value;
    const license_no = target.licese_no.value; 
    const address = target.address.value;
    const contact_no = target.contact_no.value;
    const email = target.email.value;
    const description = target.description.value;

    console.log("Submitting Data: ", { name, license_no, address, contact_no, email, description });

    var apiHandler = new APIHandler();
    var response = await apiHandler.saveCompanyData(
      name,
      license_no,
      address,
      contact_no,
      email,
      description
    );
    
    console.log("API Response: ", response);
    this.setState({ 
      btnMessage: 0,
      errorRes: response.data.error,
      errorMessage: response.data.message,
      sendData: true
    }, () => {
      if (!response.data.error) {
        this.fetchCompanyData();
        target.reset(); 
      }
    });
  }

  componentDidMount() {
    this.fetchCompanyData();
  }

  async fetchCompanyData() {
    var apihandler = new APIHandler();
    var companydata = await apihandler.fetchAllCompany();
    console.log(companydata);
    this.setState({ 
      companyDataList: companydata.data.data || [],
      dataLoaded: true 
    });
  }

  viewCompanyDetails = (company_id) => {
    this.props.history.push("/companydetails/" + company_id);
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
                  <h2>Add Company</h2>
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
                          required
                        />
                      </div>
                    </div>
                    
                    <label htmlFor="licese_no">License No.</label>
                    <div className="form-group">
                      <div className="form-line">
                        <input
                          type="text"
                          id="licese_no"
                          name="licese_no"
                          className="form-control"
                          placeholder="Enter License No."
                          required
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
                          required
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
                          required
                        />
                      </div>
                    </div>

                    <label htmlFor="email">Email</label>
                    <div className="form-group">
                      <div className="form-line">
                        <input
                          type="email"
                          id="email"
                          name="email"
                          className="form-control"
                          placeholder="Enter Company Email"
                          required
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
                        ? "Add Company"
                        : "Adding Company Please Wait.."}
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
                  <h2>All Companies</h2>
                </div>
                <div className="body table-responsive">
                  <table className="table table-hover">
                    <thead>
                      <tr>
                        <th>#ID</th>
                        <th>NAME</th>
                        <th>License NO.</th>
                        <th>Address</th>
                        <th>Contact</th>
                        <th>Email</th>
                        <th>Description</th>
                        <th>Added On</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {this.state.companyDataList && this.state.companyDataList.map((company) => (
                        <tr key={company.id}>
                          <td>{company.id}</td>
                          <td>{company.name}</td>
                          <td>{company.license_no}</td>
                          <td>{company.address}</td>
                          <td>{company.contact_no}</td>
                          <td>{company.email}</td>
                          <td>{company.description}</td>
                          <td>{company.added_on ? new Date(company.added_on).toLocaleString() : "-"}</td>
                          <td>
                            <button
                              className="btn btn-block btn-warning"
                              onClick={() => this.viewCompanyDetails(company.id)}
                            >
                              View
                            </button>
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


export default withRouter(CompanyComponent);