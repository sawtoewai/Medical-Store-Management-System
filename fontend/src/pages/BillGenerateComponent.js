import React from "react";
import AuthHandler from "../utils/AuthHandler";
import APIHandler from "../utils/APIHandler";
import { Link } from "react-router-dom";
import AutoCompleteMedicine from "../components/AutoCompleteMedicine";

class BillGenerateComponent extends React.Component {
  constructor(props) {
    super(props);
    this.formSubmit = this.formSubmit.bind(this);
  }

  state = {
    errorRes: false,
    errorMessage: "",
    btnMessage: 0,
    sendData: false,
    medicineDetails: [
      {
        sr_no: 1,
        id: 0,
        medicine_name: "",
        qty: "",
        qty_type: "",
        unit_price: "",
        c_gst: "",
        s_gst: "",
        amount: "",
      },
    ],
    currentSrno: 1,
  };

  async formSubmit(event) {
    event.preventDefault();
    this.setState({ btnMessage: 1 });

    var customer_name = event.target.customer_name.value;
    var address = event.target.address.value;
    var phone = event.target.phone.value;

    var apiHandler = new APIHandler();
    try {
      var response = await apiHandler.generateBill(
        customer_name,
        address,
        phone,
        this.state.medicineDetails
      );
      
      this.setState({
        btnMessage: 0,
        errorRes: response.data.error,
        errorMessage: response.data.message,
        sendData: true
      });

      if (!response.data.error) {
        this.billGeneratePrint(customer_name, address, phone, this.state.medicineDetails);
      }
    } catch (error) {
      console.error(error);
      this.setState({ btnMessage: 0, errorRes: true, errorMessage: "Server Error Occurred!", sendData: true });
    }
  }

  billGeneratePrint(customer_name, address, phone, medicineDetails) {
    var billDetails =
      "<style> table{ width:100%;border-collapse:collapse; } td{ padding:5px } th { padding:5px } </style><div>";
    billDetails += "<table border='1'>";
    billDetails += "<tr><td style='text-align:center' colspan='7'><b>Bill For Customer</b></td></tr>";
    billDetails += "<tr><td colspan='2'><b>Name :</b> " + customer_name + "</td>";
    billDetails += "<td colspan='3'><b>Address :</b> " + address + "</td>";
    billDetails += "<td colspan='2'><b>Phone :</b> " + phone + "</td></tr>";
    
    billDetails += "<tr><th>SR NO.</th><th>Name</th><th>QTY</th><th>QTY TYPE</th><th>UNIT PRICE</th><th>GST</th><th>AMOUNT</th></tr>";
    
    var totalamt = 0;

    for (var i = 0; i < medicineDetails.length; i++) {
      billDetails += "<tr>";
      billDetails += "<td>" + medicineDetails[i].sr_no + "</td>";
      billDetails += "<td>" + medicineDetails[i].medicine_name + "</td>";
      billDetails += "<td>" + medicineDetails[i].qty + "</td>";
      billDetails += "<td>" + medicineDetails[i].qty_type + "</td>";
      billDetails += "<td>" + medicineDetails[i].unit_price + "</td>";
      billDetails += "<td>" + (parseFloat(medicineDetails[i].c_gst || 0) + parseFloat(medicineDetails[i].s_gst || 0)) + "%</td>";
      billDetails += "<td>" + medicineDetails[i].amount + "</td>";
      billDetails += "</tr>";

      totalamt += parseFloat(medicineDetails[i].amount || 0);
    }

    billDetails += "<tr><td colspan='6' style='text-align:right;font-weight:bold;background:green;color:white'>Total :</td>";
    billDetails += "<td style='font-weight:bold;background:green;color:white'>" + totalamt + "</td></tr>";
    billDetails += "</table></div>";

    var mywindow = window.open("", "Bill Print", "height=650&width=900&top=100&left=100");
    
    if (mywindow === null || typeof mywindow === 'undefined') {
        alert("⚠️ Popup Window not open so Browser Address Bar Right Side Popup Blocker Allow");
        return;
    }

    mywindow.document.write(billDetails);
    mywindow.document.close(); 
    mywindow.print();
  }

  AddMedicineDetails = () => {
    this.setState(prevState => {
      const nextSrNo = prevState.currentSrno + 1;
      return {
        currentSrno: nextSrNo,
        medicineDetails: [
          ...prevState.medicineDetails,
          {
            sr_no: nextSrNo,
            id: 0,
            medicine_name: "",
            qty: "",
            qty_type: "",
            unit_price: "",
            c_gst: "",
            s_gst: "",
            amount: "",
          }
        ]
      };
    });
  };

  RemoveMedicineDetails = () => {
    if (this.state.medicineDetails.length > 1) {
      this.setState(prevState => ({
        currentSrno: prevState.currentSrno - 1,
        medicineDetails: prevState.medicineDetails.slice(0, -1)
      }));
    }
  };

  showDataInInputs = (index, item) => {
    const updatedDetails = [...this.state.medicineDetails];
    
    const sellPrice = parseFloat(item.sell_price || 0);
    const cGst = parseFloat(item.c_gst || 0);
    const sGst = parseFloat(item.s_gst || 0);

    updatedDetails[index] = {
      ...updatedDetails[index],
      id: item.id,
      qty: 1,
      qty_type: "Pieces",
      unit_price: sellPrice,
      c_gst: cGst,
      s_gst: sGst,
      medicine_name: item.name,
      amount: sellPrice + cGst + sGst
    };

    this.setState({ medicineDetails: updatedDetails });
  };

  qtyChangeUpdate = (event) => {
    const value = parseInt(event.target.value || 0);
    const index = event.target.dataset.index;
    const updatedDetails = [...this.state.medicineDetails];

    const unitPrice = parseFloat(updatedDetails[index].unit_price || 0);
    const cGst = parseFloat(updatedDetails[index].c_gst || 0);
    const sGst = parseFloat(updatedDetails[index].s_gst || 0);

    updatedDetails[index].qty = value;
    updatedDetails[index].amount = (unitPrice + cGst + sGst) * value;

    this.setState({ medicineDetails: updatedDetails });
  };

  render() {
    return (
      <section className="content">
        <div className="container-fluid">
          <div className="block-header">
            <h2>Generate Bill</h2>
          </div>
          <div className="row clearfix">
            <div className="col-lg-12 col-md-12 col-sm-12 col-xs-12">
              <div className="card">
                <div className="header">
                  <h2>Generate Bill for Customers</h2>
                </div>
                <div className="body">
                  <form onSubmit={this.formSubmit}>
                    <div className="row">
                      <div className="col-lg-6">
                        <label>Customer Name :</label>
                        <div className="form-group">
                          <div className="form-line">
                            <input type="text" id="customer_name" name="customer_name" className="form-control" placeholder="Enter Customer Name " required />
                          </div>
                        </div>
                      </div>
                      <div className="col-lg-6">
                        <label>Address : </label>
                        <div className="form-group">
                          <div className="form-line">
                            <input type="text" id="address" name="address" className="form-control" placeholder="Enter Address." required />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="row">
                      <div className="col-lg-6">
                        <label>Phone :</label>
                        <div className="form-group">
                          <div className="form-line">
                            <input type="text" id="phone" name="phone" className="form-control" placeholder="Enter Customer Phone " required />
                          </div>
                        </div>
                      </div>
                    </div>

                    <br />
                    <h4>Medicine Details</h4>
                    {this.state.medicineDetails.map((item, index) => (
                      <div className="row" key={index}>
                        <div className="col-lg-1">
                          <label>SR No : </label>
                          <div className="form-group">
                            <div className="form-line">
                              <input type="text" className="form-control" value={item.sr_no} readOnly />
                            </div>
                          </div>
                        </div>
                        <div className="col-lg-3">
                          <label>Medicine Name : </label>
                          <div className="form-group">
                            <div className="form-line">
                              <AutoCompleteMedicine itemPostion={index} showDataInInputs={this.showDataInInputs} />
                            </div>
                          </div>
                        </div>
                        <div className="col-lg-2">
                          <label>Qty : </label>
                          <div className="form-group">
                            <div className="form-line">
                              <input type="number" className="form-control" placeholder="Qty" value={item.qty} data-index={index} onChange={this.qtyChangeUpdate} />
                            </div>
                          </div>
                        </div>
                        <div className="col-lg-2">
                          <label>Qty Type : </label>
                          <div className="form-group">
                            <div className="form-line">
                              <input type="text" className="form-control" placeholder="Type" value={item.qty_type} readOnly />
                            </div>
                          </div>
                        </div>
                        <div className="col-lg-2">
                          <label>Unit Price : </label>
                          <div className="form-group">
                            <div className="form-line">
                              <input type="text" className="form-control" value={item.unit_price} readOnly />
                            </div>
                          </div>
                        </div>
                        <div className="col-lg-2">
                          <label>Amount : </label>
                          <div className="form-group">
                            <div className="form-line">
                              <input type="text" className="form-control" value={item.amount} readOnly />
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                    
                    <div className="row">
                      <div className="col-lg-6">
                        <button onClick={this.AddMedicineDetails} className="btn btn-block btn-success" type="button">
                          ADD MEDICINE DETAILS
                        </button>
                      </div>
                      <div className="col-lg-6">
                        <button onClick={this.RemoveMedicineDetails} className="btn btn-block btn-warning" type="button">
                          REMOVE MEDICINE DETAILS
                        </button>
                      </div>
                    </div>
                    
                    <button type="submit" className="btn btn-primary m-t-15 waves-effect btn-block" disabled={this.state.btnMessage !== 0}>
                      {this.state.btnMessage === 0 ? "Generate Bill" : "Generating Bill Please Wait.."}
                    </button>
                    
                    <br />
                    {this.state.sendData && !this.state.errorRes && (
                      <div className="alert alert-success"><strong>Success!</strong> {this.state.errorMessage}.</div>
                    )}
                    {this.state.sendData && this.state.errorRes && (
                      <div className="alert alert-danger"><strong>Failed!</strong> {this.state.errorMessage}.</div>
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
}

export default BillGenerateComponent;