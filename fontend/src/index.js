// import React from 'react';
// import { createRoot } from 'react-dom/client';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import Login from './pages/Login';
// import Config from "./utils/Config";
// import MainComponent from './components/MainComponent';
// import CompanyComponent from './pages/CompanyComponent';
// import CompanyDetailsComponent from './pages/CompanyDetailsComponent';
// import CompanyAddBankComponent from './pages/CompanyAddBankComponent';
// import CompanyEditBankComponent from './pages/CompanyEditBankComponent';
// import MedicineAddComponent from './pages/MedicineAddComponent';
// import MedicineManageComponent from './pages/MedicineManageComponent';
// import CompanyAccountComponent from './pages/CompanyAccountComponent';
// import EmployeeDetailsComponent from './pages/EmployeeDetailsComponent';
// import CustomerRequestComponent from './pages/CustomerRequestComponent';
// import EmployeeComponent from './pages/EmployeeComponent';
// import LogoutComponent from './pages/LogoutComponent';
// import HomeComponent from './pages/HomeComponent';
// import { PrivateRouteNew } from './utils/PrivateRouteNew';
// import BillGenerateComponent from './pages/BillGenerateComponent';

// const container = document.getElementById("root");
// const root = createRoot(container);

// root.render(
//     <Router>
//         <Routes>
//             <Route path="/" element={<Login />} />
//             <Route path={Config.logoutPageUrl} element={<LogoutComponent />} />
//             <Route 
//                 path="/home" 
//                 element={
//                     <PrivateRouteNew activepage="0">
//                         <HomeComponent />
//                     </PrivateRouteNew>
//                 } 
//             />
            
//             <Route 
//                 path="/company" 
//                 element={
//                     <PrivateRouteNew activepage="1">
//                         <CompanyComponent />
//                     </PrivateRouteNew>
//                 } 
//             />

//             <Route 
//                 path="/companydetails/:id" 
//                 element={
//                     <PrivateRouteNew activepage="1">
//                         <CompanyDetailsComponent />
//                     </PrivateRouteNew>
//                 } 
//             />

//             <Route 
//                 path="/addCompanyBank/:id" 
//                 element={
//                     <PrivateRouteNew activepage="1">
//                         <CompanyAddBankComponent />
//                     </PrivateRouteNew>
//                 } 
//             />

//             <Route 
//                 path="/editcompanybank/:company_id/:id" 
//                 element={
//                     <PrivateRouteNew activepage="1">
//                         <CompanyEditBankComponent />
//                     </PrivateRouteNew>
//                 } 
//             />

//             <Route 
//                 path="/addMedicine" 
//                 element={
//                     <PrivateRouteNew activepage="2">
//                         <MedicineAddComponent />
//                     </PrivateRouteNew>
//                 } 
//             />

//             <Route 
//                 path="/manageMedicine" 
//                 element={
//                     <PrivateRouteNew activepage="3">
//                         <MedicineManageComponent />
//                     </PrivateRouteNew>
//                 } 
//             />

//             <Route 
//                 path="/manageCompanyAccount" 
//                 element={
//                     <PrivateRouteNew activepage="4">
//                         <CompanyAccountComponent />
//                     </PrivateRouteNew>
//                 } 
//             />

//             <Route 
//                 path="/employeeManage" 
//                 element={
//                     <PrivateRouteNew activepage="5">
//                         <EmployeeComponent />
//                     </PrivateRouteNew>
//                 } 
//             />

//             <Route 
//                 path="/employeedetails/:id" 
//                 element={
//                     <PrivateRouteNew activepage="5">
//                         <EmployeeDetailsComponent />
//                     </PrivateRouteNew>
//                 } 
//             />

//             <Route 
//                 path="/generateBill" 
//                 element={
//                     <PrivateRouteNew activepage="6">
//                         <BillGenerateComponent />
//                     </PrivateRouteNew>
//                 } 
//             />

//             <Route 
//                 path="/customerRequest" 
//                 element={
//                     <PrivateRouteNew activepage="7">
//                         <CustomerRequestComponent />
//                     </PrivateRouteNew>
//                 } 
//             />

//         </Routes>
//     </Router>
// );



import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter as Router, Routes, Route, useNavigate, useParams, useLocation } from 'react-router-dom';
import Login from './pages/Login';
import Config from "./utils/Config";
import MainComponent from './components/MainComponent';
import CompanyComponent from './pages/CompanyComponent';
import CompanyDetailsComponent from './pages/CompanyDetailsComponent';
import CompanyAddBankComponent from './pages/CompanyAddBankComponent';
import CompanyEditBankComponent from './pages/CompanyEditBankComponent';
import MedicineAddComponent from './pages/MedicineAddComponent';
import MedicineManageComponent from './pages/MedicineManageComponent';
import CompanyAccountComponent from './pages/CompanyAccountComponent';
import EmployeeDetailsComponent from './pages/EmployeeDetailsComponent';
import CustomerRequestComponent from './pages/CustomerRequestComponent';
import EmployeeComponent from './pages/EmployeeComponent';
import LogoutComponent from './pages/LogoutComponent';
import HomeComponent from './pages/HomeComponent';
import { PrivateRouteNew } from './utils/PrivateRouteNew';
import BillGenerateComponent from './pages/BillGenerateComponent';

// 💡 ဖြတ်လမ်းနည်း - တခြားဖိုင်တွေ လိုက်ပြင်စရာမလိုအောင် Route အဆင့်မှာတင် params တွေကို ထည့်ပေးမယ့် Wrapper
function RouteWrapper({ children }) {
  const navigate = useNavigate();
  const params = useParams();
  const location = useLocation();

  const history = {
    push: (url) => navigate(url),
    replace: (url) => navigate(url, { replace: true })
  };
  const match = { params };

  // ကလေး component တွေဆီကို props အနေနဲ့ အတင်းထည့်ပေးလိုက်တာပါ
  return React.cloneElement(children, { history, match, params, location });
}

const container = document.getElementById("root");
const root = createRoot(container);

root.render(
    <Router>
        <Routes>
            <Route path="/" element={<Login />} />
            <Route path={Config.logoutPageUrl} element={<LogoutComponent />} />
            <Route 
                path="/home" 
                element={
                    <PrivateRouteNew activepage="0">
                        <HomeComponent />
                    </PrivateRouteNew>
                } 
            />
            
            <Route 
                path="/company" 
                element={
                    <PrivateRouteNew activepage="1">
                        <CompanyComponent />
                    </PrivateRouteNew>
                } 
            />

            {/* ✅ RouteWrapper နဲ့ အုပ်ပေးလိုက်လို့ ဘာဖိုင်မှ လိုက်ပြင်စရာမလိုတော့ပါဘူး */}
            <Route 
                path="/companydetails/:id" 
                element={
                    <PrivateRouteNew activepage="1">
                        <RouteWrapper><CompanyDetailsComponent /></RouteWrapper>
                    </PrivateRouteNew>
                } 
            />

            <Route 
                path="/addCompanyBank/:id" 
                element={
                    <PrivateRouteNew activepage="1">
                        <RouteWrapper><CompanyAddBankComponent /></RouteWrapper>
                    </PrivateRouteNew>
                } 
            />

            <Route 
                path="/editcompanybank/:company_id/:id" 
                element={
                    <PrivateRouteNew activepage="1">
                        <RouteWrapper><CompanyEditBankComponent /></RouteWrapper>
                    </PrivateRouteNew>
                } 
            />

            <Route 
                path="/addMedicine" 
                element={
                    <PrivateRouteNew activepage="2">
                        <MedicineAddComponent />
                    </PrivateRouteNew>
                } 
            />

            <Route 
                path="/manageMedicine" 
                element={
                    <PrivateRouteNew activepage="3">
                        <MedicineManageComponent />
                    </PrivateRouteNew>
                } 
            />

            <Route 
                path="/manageCompanyAccount" 
                element={
                    <PrivateRouteNew activepage="4">
                        <CompanyAccountComponent />
                    </PrivateRouteNew>
                } 
            />

            <Route 
                path="/employeeManage" 
                element={
                    <PrivateRouteNew activepage="5">
                        <EmployeeComponent />
                    </PrivateRouteNew>
                } 
            />

            <Route 
                path="/employeedetails/:id" 
                element={
                    <PrivateRouteNew activepage="5">
                        <RouteWrapper><EmployeeDetailsComponent /></RouteWrapper>
                    </PrivateRouteNew>
                } 
            />

            <Route 
                path="/generateBill" 
                element={
                    <PrivateRouteNew activepage="6">
                        <BillGenerateComponent />
                    </PrivateRouteNew>
                } 
            />

            <Route 
                path="/customerRequest" 
                element={
                    <PrivateRouteNew activepage="7">
                        <CustomerRequestComponent />
                    </PrivateRouteNew>
                } 
            />

        </Routes>
    </Router>
);