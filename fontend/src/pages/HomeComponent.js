import React from "react";
import APIHandler from "../utils/APIHandler";
import CanvasJSReact from '@canvasjs/react-charts';
 
var CanvasJS = CanvasJSReact.CanvasJS;
var CanvasJSChart = CanvasJSReact.CanvasJSChart;

class HomeComponent extends React.Component {

    constructor(props){
        super(props);
        this.chart = React.createRef();
    }

    state = {
        customer_request: 0,
        total_sales: 0,
        total_medicines: 0,
        total_company: 0,
        total_employee: 0,
        total_profit: 0,
        total_sales_amount: 0,
        medicine_expire_in_week: 0,
        completed_request: 0,
        pending_request: 0,
        today_sales_amount: 0,
        total_sales_profit: 0,
        profitChartOption: {},
        sellChartOption: {}
    }

    componentDidMount() {
        this.fetchHomePage();
    }

    async fetchHomePage() {
        var apihandler = new APIHandler();
        var homedata = await apihandler.fetchHomePage();
        
        console.log("Backend Response:", homedata);
        
        const data = homedata.data && homedata.data.data ? homedata.data.data : homedata.data; 

        const profitChartOption = {
            animationEnabled: true,
            title:{
                text: "Total Profit Chart"
            },
            axisX: {
                valueFormatString: "YYYY-MM-DD"
            },
            axisY: {
                title: "Profit (Amount)",
                prefix: "$"
            },
            data: [{
                yValueFormatString: "$#,###",
                xValueFormatString: "YYYY-MM-DD",
                type: "spline",
                dataPoints: data.profit_chart ? data.profit_chart.map(item => ({
                    x: new Date(item.date),
                    y: item.amt
                })) : []
            }]
        };

        const sellChartOption = {
            animationEnabled: true,
            title:{
                text: "Total Sell Chart"
            },
            axisX: {
                valueFormatString: "YYYY-MM-DD"
            },
            axisY: {
                title: "Sales (Amount)",
                prefix: "$"
            },
            data: [{
                yValueFormatString: "$#,###",
                xValueFormatString: "YYYY-MM-DD",
                type: "spline",
                dataPoints: data.sell_chart ? data.sell_chart.map(item => ({
                    x: new Date(item.date),
                    y: item.amt
                })) : []
            }]
        };

        
        this.setState({
            customer_request: data.customer_request || 0,
            total_sales: data.bill_count || 0,                 
            total_medicines: data.medicine_count || 0,         
            total_company: data.company_count || 0,             
            total_employee: data.employee_count || 0,           
            total_profit: data.profit_total || 0,               
            total_sales_amount: data.sell_total || 0,          
            medicine_expire_in_week: data.medicine_expire_serializer_data || 0, 
            completed_request: data.request_completed || 0,     
            pending_request: data.request_pending || 0,         
            today_sales_amount: data.sell_amt_today || 0,       
            total_sales_profit: data.profit_amt_today || 0,     
            profitChartOption: profitChartOption,
            sellChartOption: sellChartOption
        });
    }

    render() {
        return (
            <section className="content">
                <div className="container-fluid">
                    <div className="block-header">
                        <h2>DASHBOARD</h2>
                    </div>

                    
                    <div className="row clearfix">
                        <div className="col-lg-3 col-md-3 col-sm-6 col-xs-12">
                            <div className="info-box bg-pink hover-expand-effect">
                                <div className="icon">
                                    <i className="material-icons">bookmark</i>
                                </div>
                                <div className="content">
                                    <div className="text">TOTAL REQUEST</div>
                                    <div className="number count-to">{this.state.customer_request}</div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-3 col-sm-6 col-xs-12">
                            <div className="info-box bg-cyan hover-expand-effect">
                                <div className="icon">
                                    <i className="material-icons">bookmark</i>
                                </div>
                                <div className="content">
                                    <div className="text">TOTAL SALES</div>
                                    <div className="number count-to">{this.state.total_sales}</div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-3 col-sm-6 col-xs-12">
                            <div className="info-box bg-light-green hover-expand-effect">
                                <div className="icon">
                                    <i className="material-icons">bookmark</i>
                                </div>
                                <div className="content">
                                    <div className="text">TOTAL MEDICINES</div>
                                    <div className="number count-to">{this.state.total_medicines}</div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-3 col-sm-6 col-xs-12">
                            <div className="info-box bg-orange hover-expand-effect">
                                <div className="icon">
                                    <i className="material-icons">bookmark</i>
                                </div>
                                <div className="content">
                                    <div className="text">TOTAL COMPANY</div>
                                    <div className="number count-to">{this.state.total_company}</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    
                    <div className="row clearfix">
                        <div className="col-lg-3 col-md-3 col-sm-6 col-xs-12">
                            <div className="info-box bg-pink hover-expand-effect">
                                <div className="icon">
                                    <i className="material-icons">bookmark</i>
                                </div>
                                <div className="content">
                                    <div className="text">TOTAL EMPLOYEE</div>
                                    <div className="number count-to">{this.state.total_employee}</div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-3 col-sm-6 col-xs-12">
                            <div className="info-box bg-cyan hover-expand-effect">
                                <div className="icon">
                                    <i className="material-icons">bookmark</i>
                                </div>
                                <div className="content">
                                    <div className="text">TOTAL PROFIT</div>
                                    <div className="number count-to">{this.state.total_profit}</div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-3 col-sm-6 col-xs-12">
                            <div className="info-box bg-light-green hover-expand-effect">
                                <div className="icon">
                                    <i className="material-icons">bookmark</i>
                                </div>
                                <div className="content">
                                    <div className="text">TOTAL SALES AMOUNT</div>
                                    <div className="number count-to">{this.state.total_sales_amount}</div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-3 col-sm-6 col-xs-12">
                            <div className="info-box bg-orange hover-expand-effect">
                                <div className="icon">
                                    <i className="material-icons">bookmark</i>
                                </div>
                                <div className="content">
                                    <div className="text">MEDICINE EXPIRE IN WEEK</div>
                                    <div className="number count-to">{this.state.medicine_expire_in_week}</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    
                    <div className="row clearfix">
                        <div className="col-lg-3 col-md-3 col-sm-6 col-xs-12">
                            <div className="info-box bg-pink hover-expand-effect">
                                <div className="icon">
                                    <i className="material-icons">bookmark</i>
                                </div>
                                <div className="content">
                                    <div className="text">COMPLETED REQUEST</div>
                                    <div className="number count-to">{this.state.completed_request}</div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-3 col-sm-6 col-xs-12">
                            <div className="info-box bg-cyan hover-expand-effect">
                                <div className="icon">
                                    <i className="material-icons">bookmark</i>
                                </div>
                                <div className="content">
                                    <div className="text">PENDING REQUEST</div>
                                    <div className="number count-to">{this.state.pending_request}</div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-3 col-sm-6 col-xs-12">
                            <div className="info-box bg-light-green hover-expand-effect">
                                <div className="icon">
                                    <i className="material-icons">bookmark</i>
                                </div>
                                <div className="content">
                                    <div className="text">TODAY SALES AMOUNT</div>
                                    <div className="number count-to">{this.state.today_sales_amount}</div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-3 col-sm-6 col-xs-12">
                            <div className="info-box bg-orange hover-expand-effect">
                                <div className="icon">
                                    <i className="material-icons">bookmark</i>
                                </div>
                                <div className="content">
                                    <div className="text">TOTAL SALES PROFIT</div>
                                    <div className="number count-to">{this.state.total_sales_profit}</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    
                    <div className="row clearfix">
                        <div className="col-lg-12 col-md-12 col-sm-12 col-xs-12">
                             <div className="card">
                                <div className="header">
                                    <h2>Profit Chart</h2>
                                </div>
                                <div className="body">
                                    {this.state.profitChartOption.data && this.state.profitChartOption.data[0].dataPoints.length > 0 ? (
                                        <CanvasJSChart options={this.state.profitChartOption} />
                                    ) : (
                                        <p style={{padding: "20px", textAlign: "center"}}>No Profit Chart Data Available</p>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="row clearfix">
                        <div className="col-lg-12 col-md-12 col-sm-12 col-xs-12">
                             <div className="card">
                                <div className="header">
                                    <h2>Sell Chart</h2>
                                </div>
                                <div className="body">
                                    {this.state.sellChartOption.data && this.state.sellChartOption.data[0].dataPoints.length > 0 ? (
                                        <CanvasJSChart options={this.state.sellChartOption} />
                                    ) : (
                                        <p style={{padding: "20px", textAlign: "center"}}>No Sell Chart Data Available</p>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        );
    }
}

export default HomeComponent;