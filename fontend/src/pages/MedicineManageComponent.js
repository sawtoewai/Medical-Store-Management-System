import React, { useState, useEffect } from "react";
import AuthHandler from "../utils/AuthHandler";
import APIHandler from "../utils/APIHandler";

function MedicineManageComponent() {
  const [errorRes, setErrorRes] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [btnMessage, setBtnMessage] = useState(0);
  const [sendData, setSendData] = useState(false);
  
  const [companyList, setCompanyList] = useState([]);
  const [medicineDataList, setMedicineDataList] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState("");
  const [dataLoaded, setDataLoaded] = useState(false);


  const [medicineId, setMedicineId] = useState(0);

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

  const [saltDetails, setSaltDetails] = useState([]);
  const [totalSaltList, setTotalSaltList] = useState(0);

 
  useEffect(() => {
    LoadInitialData();
  }, []);

 
  const LoadInitialData = async () => {
    try {
      setDataLoaded(false);
      var apihandler = new APIHandler();
      
     
      var companyResponse = await apihandler.fetchAllCompany();
      let compList = companyResponse?.data?.data || companyResponse?.data || [];
      if (Array.isArray(compList)) {
        setCompanyList(compList);
      }

      
      var medicineResponse = await apihandler.fetchAllMedicine(); 
      let medList = medicineResponse?.data?.data || medicineResponse?.data || [];
      if (Array.isArray(medList)) {
        setMedicineDataList(medList);
      }

      setDataLoaded(true);
    } catch (error) {
      console.error("Error loading initial data:", error);
      setDataLoaded(true);
    }
  };

  
  const viewMedicineDetails = (index) => {
    const selectedMed = medicineDataList[index];
    if (selectedMed) {
      setMedicineId(selectedMed.id);
      
      setMedicine({
        name: selectedMed.name || "",
        medical_type: selectedMed.medical_typ || selectedMed.medical_type || "",
        buy_price: selectedMed.buy_price || "",
        sell_price: selectedMed.sell_price || "",
        c_gst: selectedMed.c_gst || "",
        s_gst: selectedMed.s_gst || "",
        batch_no: selectedMed.batch_no || "",
        shelf_no: selectedMed.shelf_no || "",
        expire_date: selectedMed.expire_date || "",
        mfg_date: selectedMed.mfg_date || "",
        description: selectedMed.description || "",
        in_stock_total: selectedMed.in_stock_total || "",
        qty_in_strip: selectedMed.qty_in_strip || ""
      });
      
      setSelectedCompany(selectedMed.company_id || selectedMed.company?.id || "");
      
      let salts = selectedMed.medicine_details || selectedMed.medicinedetails || [];
      if (salts.length > 0) {
        setSaltDetails(JSON.parse(JSON.stringify(salts))); 
        setTotalSaltList(salts.length);
      } else {
        setSaltDetails([]);
        setTotalSaltList(0);
      }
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
      { salt_name: "", salt_qty: "", salt_qty_type: "", description: "", id: 0 }
    ]);
  };

  const removeSaltRow = () => {
    
    if (medicineId !== 0 && saltDetails.length === totalSaltList) {
      return; 
    }
    if (saltDetails.length > 0) {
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
      
      const b_price = parseFloat(medicine.buy_price) || 0;
      const s_price = parseFloat(medicine.sell_price) || 0;
      const cgst = parseFloat(medicine.c_gst) || 0;
      const sgst = parseFloat(medicine.s_gst) || 0;
      const stock = parseInt(medicine.in_stock_total) || 0;
      const qty_strip = parseInt(medicine.qty_in_strip) || 0;

     
      if (medicineId !== 0) {
        var response = await apihandler.editMedicineData(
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
          saltDetails,
          medicineId 
        );
        setErrorMessage(response?.data?.message || "Medicine Updated Successfully!");
      } else {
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
        setErrorMessage(response?.data?.message || "Medicine Added Successfully!");
      }
      
      setBtnMessage(0);
      setErrorRes(response?.data?.error || false);
      setSendData(true);
      
     
      LoadInitialData();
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
          <h2>{medicineId !== 0 ? "EDIT MEDICINE" : "MANAGE MEDICINE"}</h2>
        </div>

        <div className="row clearfix">
          <div className="col-lg-12 col-md-12 col-sm-12 col-xs-12">
            <div className="card">
              <div className="header">
                {!dataLoaded && (
                  <div className="text-center">
                    <div className="preloader pl-size-xl">
                      <div className="spinner-layer">
                        <div className="circle-clipper left"><div className="circle"></div></div>
                        <div className="circle-clipper right"><div className="circle"></div></div>
                      </div>
                    </div>
                  </div>
                )}
                <h2>All Medicine</h2>
              </div>
              <div className="body table-responsive">
                <table className="table table-hover">
                  <thead>
                    <tr>
                      <th>#ID</th>
                      <th>NAME</th>
                      <th>Medical Type</th>
                      <th>Buy Price</th>
                      <th>Sell Price</th>
                      <th>Batch No</th>
                      <th>Shelf No</th>
                      <th>Expire Date</th>
                      <th>Mfg Date</th>
                      <th>In Stock</th>
                      <th>Company</th>
                      <th>Added On</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {medicineDataList && medicineDataList.map((med, index) => (
                      <tr key={med.id}>
                        <td>{med.id}</td>
                        <td>{med.name}</td>
                        <td>{med.medical_typ || med.medical_type}</td>
                        <td>{med.buy_price}</td>
                        <td>{med.sell_price}</td>
                        <td>{med.batch_no}</td>
                        <td>{med.shelf_no}</td>
                        <td>{med.expire_date}</td>
                        <td>{med.mfg_date}</td>
                        <td>{med.in_stock_total}</td>
                        <td>{med.company?.name || "N/A"}</td>
                        <td>
                          {med.added_on ? new Date(med.added_on).toLocaleString() : "N/A"}
                        </td>
                        <td>
                          <button
                            className="btn btn-block btn-warning"
                            onClick={() => viewMedicineDetails(index)} 
                            type="button"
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


        <div className="row clearfix">
          <div className="col-lg-12 col-md-12 col-sm-12 col-xs-12">
            <div className="card">
              <div className="header">
                <h2>{medicineId !== 0 ? "Edit Medicine Details" : "Manage Medicine"}</h2>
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
                        disabled={saltDetails.length === 0}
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
                            value={item.salt_name || ""}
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
                            value={item.salt_qty || ""}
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
                            value={item.salt_qty_type || ""}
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
                            value={item.description || ""}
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
                    {btnMessage === 0 ? (medicineId !== 0 ? "Edit Medicine" : "Add Medicine") : "Saving Please Wait.."}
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

export default MedicineManageComponent;