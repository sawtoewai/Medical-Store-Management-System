class Config{
    static loginUrl = "http://127.0.0.1:8000/api/gettoken/";
    static refreshApiUrl = "http://127.0.0.1:8000/api/refresh_token/";
    static companyApiUrl = "http://127.0.0.1:8000/api/company/";
    static homeApiUrl = "http://127.0.0.1:8000/api/home_api/";
    static customerRequestApiUrl = "http://127.0.0.1:8000/api/customer_request/";
    static medicineNameApiUrl = "http://127.0.0.1:8000/api/medicinebyname/";
    static companyBankApiUrl = "http://127.0.0.1:8000/api/companybank/";
    static companyAccountApiUrl = "http://127.0.0.1:8000/api/companyaccount/";
    static companyOnly = "http://127.0.0.1:8000/api/companyonly/";
    static employeeApiUrl = "http://127.0.0.1:8000/api/employee/";
    static medicineApiUrl = "http://127.0.0.1:8000/api/medicine/";
    static generateBillApiUrl = "http://127.0.0.1:8000/api/generate_bill_api/";
    static employeeBankApiUrl = "http://127.0.0.1:8000/api/employee_all_bank/";
  static employeeBankApiUrlBYID =
    "http://127.0.0.1:8000/api/employee_bankby_id/";
  static employeeSalaryApiUrl =
    "http://127.0.0.1:8000/api/employee_all_salary/";
  static employeeSalaryByIdApiUrl =
    "http://127.0.0.1:8000/api/employee_salaryby_id/";
    static homeUrl = "/home";
    static logoutPageUrl = "/logout";



    static sidebarItem = [
        {index: "0", title: "Home", url: "/home", icons: "home"},
        {index: "1", title: "Company", url: "/company", icons: "business"},
        {index: "2", title: "Add Medicine", url: "/addMedicine", icons: "add_circle"},
        {index: "3", title: "Manage Medicine", url: "/manageMedicine", icons: "medication"},
        {index: "4", title: "Manage Company Account", url: "/manageCompanyAccount", icons: "account_balance_wallet"},
        {index: "5", title: "Manage Employee", url: "/employeeManage", icons: "badge"},
        {index: "6", title: "Generate Bill", url: "/generateBill", icons: "point_of_sale"},
        {index: "7", title: "Customer Request", url: "/customerRequest", icons: "assignment_ind"}
    ];
}

export default Config;