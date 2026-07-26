import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import AuthHandler from "../utils/AuthHandler";
import APIHandler from "../utils/APIHandler";

function MedicineAddComponent() {
  const { id } = useParams();
  const [errorRes, setErrorRes] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [btnMessage, setBtnMessage] = useState(0);
  const [sendData, setSendData] = useState(false);
  const [companyList, setCompanyList] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState("");
  const [medicine, setMedicine] = useState({
    name: "",
    medical_type: "",
    buy_price: "",
    sell_price: "",
    c_gst: "",
    s_gst: "",
    batch_no: "",
    shelf_no: "",
    expire_date: "",
    mfg_date: "",
    description: "",
    in_stock_total: "",
    qty_in_strip: ""
  });

 
  const [saltDetails, setSaltDetails] = useState([
    { salt_name: "", salt_qty: "", salt_qty_type: "", description: "" }
  ]);

  
  useEffect(() => {
    loadCompany();
  }, []);

  const loadCompany = async () => {
    try {
      var apihandler = new APIHandler();
      var response = await apihandler.fetchAllCompany(); 
      let list = response?.data?.data || response?.data || response || [];
      if (Array.isArray(list)) {
        setCompanyList(list);
      }
    } catch (error) {
      console.error("Error loading companies:", error);
    }
  };

  const handleMainInput = (event) => {
    const { name, value } = event.target;
    setMedicine({ ...medicine, [name]: value });
  };

  const handleSaltInput = (index, event) => {
    const { name, value } = event.target;
    const list = [...saltDetails];
    list[index][name] = value;
    setSaltDetails(list);
  };

  const addSaltRow = () => {
    setSaltDetails([
      ...saltDetails,
      { salt_name: "", salt_qty: "", salt_qty_type: "", description: "" }
    ]);
  };

  const removeSaltRow = () => {
    if (saltDetails.length > 1) {
      const list = [...saltDetails];
      list.pop();
      setSaltDetails(list);
    }
  };


  const formSubmit = async (event) => {
    event.preventDefault();
    setBtnMessage(1);
    setSendData(false); 

    try {
      var apihandler = new APIHandler();
      
      if (id) {
        setErrorMessage("Update API method is not implemented in APIHandler yet.");
        setBtnMessage(0);
        setErrorRes(true);
        setSendData(true);
        return;
      } else {
        const b_price = parseFloat(medicine.buy_price) || 0;
        const s_price = parseFloat(medicine.sell_price) || 0;
        const cgst = parseFloat(medicine.c_gst) || 0;
        const sgst = parseFloat(medicine.s_gst) || 0;
        const stock = parseInt(medicine.in_stock_total) || 0;
        const qty_strip = parseInt(medicine.qty_in_strip) || 0;
        var response = await apihandler.saveMedicineData(
          medicine.name,
          medicine.medical_type, 
          b_price,               
          s_price,               
          cgst,                  
          sgst,                  
          medicine.batch_no,
          medicine.shelf_no,
          medicine.expire_date,
          medicine.mfg_date,
          selectedCompany,       
          medicine.description,
          stock,                 
          qty_strip,             
          saltDetails            
        ); 
        
        console.log("Add Medicine API Response:", response);
        setErrorMessage("Medicine Added Successfully!");
      }
      
      setBtnMessage(0);
      setErrorRes(false);
      setSendData(true);
    } catch (error) {
      console.error("API Submit Error Debug:", error);
      setBtnMessage(0);
      setErrorRes(true);
      if (error.response && error.response.data) {
        setErrorMessage(JSON.stringify(error.response.data)); 
      } else {
        setErrorMessage("Network Error or Backend Server Close");
      }
      setSendData(true);
    }
  };

  return (
    <section className="content">
      <div className="container-fluid">
        <div className="block-header">
          <h2>{id ? "EDIT MEDICINE" : "ADD MEDICINE"}</h2>
        </div>
        <div className="row clearfix">
          <div className="col-lg-12 col-md-12 col-sm-12 col-xs-12">
            <div className="card">
              <div className="header">
                <h2>{id ? "Edit Medicine Details" : "Add New Medicine"}</h2>
              </div>
              <div className="body">
                <form onSubmit={formSubmit}>
                  
                  <label htmlFor="name">Name</label>
                  <div className="form-group">
                    <div className="form-line">
                      <input
                        type="text"
                        id="name"
                        name="name"
                        className="form-control"
                        placeholder="Enter Name"
                        value={medicine.name}
                        onChange={handleMainInput}
                        required
                      />
                    </div>
                  </div>
                  
                  <label htmlFor="medical_type">Medicine Type</label>
                  <div className="form-group">
                    <div className="form-line">
                      <input
                        type="text"
                        id="medical_type"
                        name="medical_type"
                        className="form-control"
                        placeholder="Enter Medicine Type"
                        value={medicine.medical_type}
                        onChange={handleMainInput}
                        required
                      />
                    </div>
                  </div>

                  <label htmlFor="buy_price">Buy Price</label>
                  <div className="form-group">
                    <div className="form-line">
                      <input
                        type="text"
                        id="buy_price"
                        name="buy_price"
                        className="form-control"
                        placeholder="Enter Buy Price"
                        value={medicine.buy_price}
                        onChange={handleMainInput}
                        required
                      />
                    </div>
                  </div>

                  <label htmlFor="sell_price">Sell Price</label>
                  <div className="form-group">
                    <div className="form-line">
                      <input
                        type="text"
                        id="sell_price"
                        name="sell_price"
                        className="form-control"
                        placeholder="Enter Sell Price"
                        value={medicine.sell_price}
                        onChange={handleMainInput}
                        required
                      />
                    </div>
                  </div>

                  <label htmlFor="c_gst">C GST</label>
                  <div className="form-group">
                    <div className="form-line">
                      <input
                        type="text"
                        id="c_gst"
                        name="c_gst"
                        className="form-control"
                        placeholder="Enter C GST"
                        value={medicine.c_gst}
                        onChange={handleMainInput}
                        required
                      />
                    </div>
                  </div>

                  <label htmlFor="s_gst">S GST</label>
                  <div className="form-group">
                    <div className="form-line">
                      <input
                        type="text"
                        id="s_gst"
                        name="s_gst"
                        className="form-control"
                        placeholder="Enter S GST"
                        value={medicine.s_gst}
                        onChange={handleMainInput}
                        required
                      />
                    </div>
                  </div>

                  <label htmlFor="batch_no">Batch No.</label>
                  <div className="form-group">
                    <div className="form-line">
                      <input
                        type="text"
                        id="batch_no"
                        name="batch_no"
                        className="form-control"
                        placeholder="Enter Batch No"
                        value={medicine.batch_no}
                        onChange={handleMainInput}
                        required
                      />
                    </div>
                  </div>

                  <label htmlFor="shelf_no">Shelf No.</label>
                  <div className="form-group">
                    <div className="form-line">
                      <input
                        type="text"
                        id="shelf_no"
                        name="shelf_no"
                        className="form-control"
                        placeholder="Enter Shelf No"
                        value={medicine.shelf_no}
                        onChange={handleMainInput}
                      />
                    </div>
                  </div>

                  <label htmlFor="expire_date">Expire Date</label>
                  <div className="form-group">
                    <div className="form-line">
                      <input
                        type="date"
                        id="expire_date"
                        name="expire_date"
                        className="form-control"
                        value={medicine.expire_date}
                        onChange={handleMainInput}
                      />
                    </div>
                  </div>

                  <label htmlFor="mfg_date">Mfg Date</label>
                  <div className="form-group">
                    <div className="form-line">
                      <input
                        type="date"
                        id="mfg_date"
                        name="mfg_date"
                        className="form-control"
                        value={medicine.mfg_date}
                        onChange={handleMainInput}
                      />
                    </div>
                  </div>

                  <label htmlFor="description">Description.</label>
                  <div className="form-group">
                    <div className="form-line">
                      <input
                        type="text"
                        id="description"
                        name="description"
                        className="form-control"
                        placeholder="Enter Description"
                        value={medicine.description}
                        onChange={handleMainInput}
                      />
                    </div>
                  </div>

                  <label htmlFor="in_stock_total">In Stock Total</label>
                  <div className="form-group">
                    <div className="form-line">
                      <input
                        type="text"
                        id="in_stock_total"
                        name="in_stock_total"
                        className="form-control"
                        placeholder="Enter In Stock"
                        value={medicine.in_stock_total}
                        onChange={handleMainInput}
                      />
                    </div>
                  </div>

                  <label htmlFor="qty_in_strip">Qty. in Strip</label>
                  <div className="form-group">
                    <div className="form-line">
                      <input
                        type="text"
                        id="qty_in_strip"
                        name="qty_in_strip"
                        className="form-control"
                        placeholder="Enter Qty in Strip"
                        value={medicine.qty_in_strip}
                        onChange={handleMainInput}
                      />
                    </div>
                  </div>

                  <label htmlFor="company">Company</label>
                  <div className="form-group">
                    <select 
                      className="form-control"
                      value={selectedCompany}
                      onChange={(e) => setSelectedCompany(e.target.value)}
                      required
                    >
                      <option value="">Select Company</option>
                      {companyList.map((item) => (
                        <option key={item.id} value={item.id}>
                          {item.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group row">
                    <div className="col-lg-6">
                      <button className="btn btn-block btn-success" onClick={addSaltRow} type="button">
                        Add Details
                      </button>
                    </div>
                    <div className="col-lg-6">
                      <button 
                        className="btn btn-block btn-danger" 
                        onClick={removeSaltRow} 
                        type="button"
                        disabled={saltDetails.length === 1}
                      >
                        Remove Details
                      </button>
                    </div>
                  </div>

                  {saltDetails.map((item, index) => (
                    <div className="form-group row" key={index}>
                      <div className="col-lg-3">
                        <label>Salt Name</label>
                        <div className="form-line">
                          <input
                            type="text"
                            name="salt_name"
                            className="form-control"
                            placeholder="Enter Salt Name"
                            value={item.salt_name}
                            onChange={(e) => handleSaltInput(index, e)}
                            required
                          />
                        </div>
                      </div>
                      <div className="col-lg-3">
                        <label>Salt Qty</label>
                        <div className="form-line">
                          <input
                            type="text"
                            name="salt_qty"
                            className="form-control"
                            placeholder="Enter Salt Qty"
                            value={item.salt_qty}
                            onChange={(e) => handleSaltInput(index, e)}
                            required
                          />
                        </div>
                      </div>
                      <div className="col-lg-3">
                        <label>Salt Qty Type</label>
                        <div className="form-line">
                          <input
                            type="text"
                            name="salt_qty_type"
                            className="form-control"
                            placeholder="Enter Salt Qty Type"
                            value={item.salt_qty_type}
                            onChange={(e) => handleSaltInput(index, e)}
                            required
                          />
                        </div>
                      </div>
                      <div className="col-lg-3">
                        <label>Description</label>
                        <div className="form-line">
                          <input
                            type="text"
                            name="description"
                            className="form-control"
                            placeholder="Enter Description"
                            value={item.description}
                            onChange={(e) => handleSaltInput(index, e)}
                          />
                        </div>
                      </div>
                    </div>
                  ))}

                  <br />
                  <button
                    type="submit"
                    className="btn btn-primary m-t-15 waves-effect btn-block"
                    disabled={btnMessage !== 0}
                  >
                    {btnMessage === 0 ? "Add Medicine" : "Saving Please Wait.."}
                  </button>
                  <br />

                  {sendData && !errorRes && (
                    <div className="alert alert-success">
                      <strong>Success!</strong> {errorMessage}.
                    </div>
                  )}

                  {sendData && errorRes && (
                    <div className="alert alert-danger" style={{ wordBreak: "break-all" }}>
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

export default MedicineAddComponent;