import { reactLocalStorage } from "reactjs-localstorage";
import Axios from "axios"; 
import AuthHandler from "./AuthHandler";
import Config from "./Config";

class APIHandler {
    async checkLogin() {
        if (AuthHandler.checkTokenExpiry()) {
            try {
                var response = await Axios.post(Config.refreshApiUrl, {
                    refresh: AuthHandler.getRefreshToken(),
                });
                reactLocalStorage.set("token", response.data.access);
                } 
            catch (error) {
                console.error("Failed to refresh token", error);
                AuthHandler.logoutUser();
                window.location = "/";
            }
        }
    }

    async saveCompanyData(
        name,
        licese_no,
        address,
        contact_no,
        email,
        description
    ) {
        await this.checkLogin();

        var response = await Axios.post(
            Config.companyApiUrl,
            {
                name: name,
                licese_no: licese_no,
                address: address,
                contact_no: contact_no,
                email: email,
                description: description,
            },
            {
                headers: { Authorization: "Bearer " + AuthHandler.getLoginToken() } 
            }
        );
        return response;
    }

    async fetchAllCompany() {
        await this.checkLogin();

        var response = await Axios.get(Config.companyApiUrl, {
            headers: { Authorization: "Bearer " + AuthHandler.getLoginToken() },
        });

        return response;
    }

    async fetchAllCompanyAccount() {
        await this.checkLogin();

        var response = await Axios.get(Config.companyAccountApiUrl, {
            headers: { Authorization: "Bearer " + AuthHandler.getLoginToken() },
        });

        return response;
    }

    async fetchCompanyDetails(id) {
        await this.checkLogin();

        var response = await Axios.get(Config.companyApiUrl + "" + id + "/", {
            headers: { Authorization: "Bearer " + AuthHandler.getLoginToken() },
        });

        return response;
    }

    async fetchMedicineByName(name) {
    if (name != "") {
      await this.checkLogin();

      var response = await Axios.get(Config.medicineNameApiUrl + "" + name + "/", {
        headers: { Authorization: "Bearer " + AuthHandler.getLoginToken() },
      });

      return response;
    } else {
      return { data: [] };
    }
  }

    async editCompanyData(
        name,
        licese_no,
        address,
        contact_no,
        email,
        description,
        id
    ) {
        await this.checkLogin();

        var response = await Axios.put(
            Config.companyApiUrl + "" + id + "/",
            {
                name: name,
                licese_no: licese_no,
                address: address,
                contact_no: contact_no,
                email: email,
                description: description,
            },
            {
                headers: { Authorization: "Bearer " + AuthHandler.getLoginToken() } 
            }
        );
        return response;
    }

    async saveCompanyBankData(
        bank_account_no,
        ifsc_no,
        company_id
    ) {
        await this.checkLogin();

        var response = await Axios.post(
            Config.companyBankApiUrl,
        {
            bank_account_no: bank_account_no,
            ifsc_no: ifsc_no,
            company_id: company_id,
        },
        { headers: { Authorization: "Bearer " + AuthHandler.getLoginToken() } }
        );

        return response;
    }

    async fetchCompanyBankDetails(id) {
        await this.checkLogin();

        var response = await Axios.get(Config.companyBankApiUrl + "?company_id=" + id, {
        headers: { Authorization: "Bearer " + AuthHandler.getLoginToken() },
        });

        return response;
    }

    async editCompanyBankData(bank_account_no, ifsc_no, company_id, id) {
        await this.checkLogin();


        var response = await Axios.put(
        Config.companyBankApiUrl + "" + id + "/",
        {
            bank_account_no: bank_account_no,
            ifsc_no: ifsc_no,
            company_id: company_id,
        },
        { headers: { Authorization: "Bearer " + AuthHandler.getLoginToken() } }
        );

        return response;
    }

    async deleteCompanyBankDetails(id) {
    await this.checkLogin();

    var url = Config.companyBankApiUrl + "" + id + "/";
    var response = await Axios.put(
      url,
      {
        is_active: false,
        bank_account_no: "DELETED", 
        ifsc_no: "DELETED",
        company_id: 1
      },
      { headers: { Authorization: "Bearer " + AuthHandler.getLoginToken() } }
    );

    return response;
  }

    async fetchCompanyOnly() {
        await this.checkLogin();

        var response = await Axios.get(Config.companyOnly, {
            headers: { Authorization: "Bearer " + AuthHandler.getLoginToken() },
        });

        return response;
    }


    async saveMedicineData(
        name,
        medical_type,
        buy_price,
        sell_price,
        c_gst,
        s_gst,
        batch_no,
        shelf_no,
        expire_date,
        mfg_date,
        company_id,
        description,
        in_stock_total,
        qty_in_strip,
        medicinedetails
    ) {
    await this.checkLogin();

    var response = await Axios.post(
        Config.medicineApiUrl,
        {
            name: name,
            medical_type: medical_type,
            buy_price: buy_price,
            sell_price: sell_price,
            c_gst: c_gst,
            s_gst: s_gst,
            batch_no: batch_no,
            shelf_no: shelf_no,
            expire_date: expire_date,
            mfg_date: mfg_date,
            company_id: company_id,
            description: description,
            in_stock_total: in_stock_total,
            qty_in_strip: qty_in_strip,
            medicine_details: medicinedetails,
        },
        { headers: { Authorization: "Bearer " + AuthHandler.getLoginToken() } }
        );

        return response;
    }

  async fetchAllMedicine() {
        await this.checkLogin();

        var response = await Axios.get(Config.medicineApiUrl, {
            headers: { Authorization: "Bearer " + AuthHandler.getLoginToken() },
        });

        return response;
    }

    
  async fetchMedicineDetails(id) {
        await this.checkLogin();
        var response = await Axios.get(Config.medicineApiUrl + "/" + id + "/", {
            headers: { Authorization: "Bearer " + AuthHandler.getLoginToken() },
        });

        return response;
    }

    async editMedicineData(
        name,
        medical_type,
        buy_price,
        sell_price,
        c_gst,
        s_gst,
        batch_no,
        shelf_no,
        expire_date,
        mfg_date,
        company_id,
        description,
        in_stock_total,
        qty_in_strip,
        medicinedetails,
        id
    ) {
        await this.checkLogin();

        var url = Config.medicineApiUrl + "" + id + "/";

        var response = await Axios.put(
            url,
            {
                name: name,
                medical_type: medical_type,
                buy_price: buy_price,
                sell_price: sell_price,
                c_gst: c_gst,
                s_gst: s_gst,
                batch_no: batch_no,
                shelf_no: shelf_no,
                expire_date: expire_date,
                mfg_date: mfg_date,
                company_id: company_id,
                description: description,
                in_stock_total: in_stock_total,
                qty_in_strip: qty_in_strip,
                medicine_details: medicinedetails,
            },
            { headers: { Authorization: "Bearer " + AuthHandler.getLoginToken() } }
        );

        return response;
    }

    async saveCompanyTransactionData(
        company_id,
        transation_type,
        transation_amount,
        transation_date,
        payment_mode
    ) {
        await this.checkLogin();

        let url = Config.companyAccountApiUrl;
        if (!url.endsWith("/")) url += "/";

        var response = await Axios.post(
            url,
        {
            company_id: company_id,
            transation_type: transation_type,
            transation_amt: transation_amount,
            transation_date: transation_date,
            payment_mode: payment_mode,
        },
        { headers: { Authorization: "Bearer " + AuthHandler.getLoginToken() } }
        );

        return response;
    }

    async fetchEmployee() {
    await this.checkLogin();

    var response = await Axios.get(Config.employeeApiUrl, {
      headers: { Authorization: "Bearer " + AuthHandler.getLoginToken() },
    });

    return response;
  }

  async saveEmployeeData(name, joining_date, phone, address) {
    await this.checkLogin();

    var response = await Axios.post(
      Config.employeeApiUrl,
      {
        name: name,
        joining_date: joining_date,
        phone: phone,
        address: address,
      },
      { headers: { Authorization: "Bearer " + AuthHandler.getLoginToken() } }
    );

    return response;
  }

  async fetchEmployeeById(id) {
    await this.checkLogin();

    var response = await Axios.get(Config.employeeApiUrl + "" + id + "/", {
      headers: { Authorization: "Bearer " + AuthHandler.getLoginToken() },
    });

    return response;
  }

  async editEmployeeData(name, joining_date, phone, address, id) {
    await this.checkLogin();

    var response = await Axios.put(
      Config.employeeApiUrl + "" + id + "/",
      {
        name: name,
        joining_date: joining_date,
        phone: phone,
        address: address,
      },
      { headers: { Authorization: "Bearer " + AuthHandler.getLoginToken() } }
    );

    return response;
  }

  async fetchSalaryEmployee(id) {
    await this.checkLogin();

    let baseUrl = Config.employeeSalaryByIdApiUrl;
    if (!baseUrl.endsWith("/")) baseUrl += "/";
    var response = await Axios.get(baseUrl + id + "/", {
      headers: { Authorization: "Bearer " + AuthHandler.getLoginToken() },
    });

    return response;
  }

  async fetchBankEmployee(id) {
    await this.checkLogin();

    let baseUrl = Config.employeeBankApiUrlBYID;
    if (!baseUrl.endsWith("/")) baseUrl += "/";
    var response = await Axios.get(baseUrl + id + "/", {
      headers: { Authorization: "Bearer " + AuthHandler.getLoginToken() },
    });

    return response;
  }

  async AddEmployeeSalaryData(salary_date, salary_amount, employee_id) {
    await this.checkLogin();

    var response = await Axios.post(
      Config.employeeSalaryApiUrl,
      {
        salary_date: salary_date,
        salary_amount: salary_amount,
        employee_id: employee_id,
      },
      { headers: { Authorization: "Bearer " + AuthHandler.getLoginToken() } }
    );

    return response;
  }

  async AddEmployeeBankData(bank_account_no, ifsc_no, employee_id) {
    await this.checkLogin();

    const currentDateTime = new Date().toISOString();
    var response = await Axios.post(
      Config.employeeBankApiUrl,
      {
        bank_account_no: bank_account_no,
        ifsc_no: ifsc_no,
        employee_id: employee_id, 
        added_on: currentDateTime 
      },
      { headers: { Authorization: "Bearer " + AuthHandler.getLoginToken() } }
    );

    return response;
  }

  async generateBill(name, address, phone, medicineDetails) {
    await this.checkLogin();

    var response = await Axios.post(
      Config.generateBillApiUrl,
      {
        name: name,
        address: address,
        contact: phone,
        medicine_details: medicineDetails,
      },
      {
        headers: { Authorization: "Bearer " + AuthHandler.getLoginToken() },
      }
    );

    return response;
  }

  async fetchAllCustomerRequest() {
        await this.checkLogin();

        var response = await Axios.get(Config.customerRequestApiUrl, {
            headers: { Authorization: "Bearer " + AuthHandler.getLoginToken() },
        });

        return response;
    }

async saveCustomerRequestData(name, phone, medicine_details, prescription) {
    await this.checkLogin();
    var formData = new FormData();
    formData.append("customer_name", name);
    formData.append("phone", phone);
    formData.append("medicine_details", medicine_details);
    formData.append("prescription", prescription);

    var response = await Axios.post(Config.customerRequestApiUrl, formData, {
      headers: {
        Authorization: "Bearer " + AuthHandler.getLoginToken(),
        "Content-Type": "multipart/form-data",
      },
    });

    return response;
  }

  async updateCustomerRequest(customer_id, name, phone, medicine_details) {
    await this.checkLogin();

    var response = await Axios.put(
      Config.customerRequestApiUrl + "" + customer_id + "/",
      {
        customer_name: name,
        phone: phone,
        medicine_details: medicine_details,
        status: 1,
      },
      { headers: { Authorization: "Bearer " + AuthHandler.getLoginToken() } }
    );
    return response;
  }

  async fetchHomePage() {
    await this.checkLogin();

    var response = await Axios.get(Config.homeApiUrl, {
      headers: { Authorization: "Bearer " + AuthHandler.getLoginToken() },
    });

    return response;
  }

  
}

export default APIHandler;