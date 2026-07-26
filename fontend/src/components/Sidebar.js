import React from "react";
import { Link } from "react-router-dom";
import usericon from "../images/user.png";
import Config from "../utils/Config";

class Sidebar extends React.Component {
  state = {
    defaultClass: "btn-group user-helper-dropdown",
  };
  constructor(props){
    super(props)
    this.divref=React.createRef();
    this.divref2=React.createRef();
  }
  componentDidMount(){
    document.addEventListener("mousedown",this.handleMouseClick,false)
  }
  UNSAFE_componentWillMount(){
    document.removeEventListener("mousedown",this.handleMouseClick,false)
  }
  handleMouseClick = (event) => {
    if(event.target==this.divref?.current || event.target === this.divref2?.current){
        console.log("Click Element");
        return;
    }else{
        console.log("Click Outside");
        this.setState({defaultClass: "btn-group user-helper-dropdown"});
    }
  };
  showLogoutMenu = () => {
    if(this.state.defaultClass=="btn-group user-helper-dropdown"){
      this.setState({defaultClass: "btn-group user-helper-dropdown open"})
    }else{
        this.setState({defaultClass: "btn-group user-helper-dropdown"});
    }
  };
    render() {
        // if(window.screen.with>1150){
        //   document.getElementById("root").className = "theme-red";
        // }
        // else{
        //   document.getElementById("root").className = "theme-red ls-closed";
        // }

        return (
            <section>
        
        <aside id="leftsidebar" className="sidebar">
            
            <div className="user-info">
                <div className="image">
                    <img src={usericon} width="48" height="48" alt="User"/>
                </div>
                <div className="info-container">
                    <div className="name" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">John Doe</div>
                    <div className="email">john.doe@example.com</div>
                    <div className={this.state.defaultClass}>  
                        <i 
                          className="material-icons" 
                          data-toggle="dropdown" 
                          aria-haspopup="true" 
                          aria-expanded="true"
                          onClick={this.showLogoutMenu}
                          ref={this.divref}
                        >
                          keyboard_arrow_down
                          </i>
                        <ul className="dropdown-menu pull-right">
                            {/* <li>
                              <a 
                                href="javascript:void(0);" 
                                className=" waves-effect waves-block"
                              >
                                <i className="material-icons">person</i>Profile</a></li>
                                <li role="separator" className="divider"></li>
                                <li><a href="javascript:void(0);" className=" waves-effect waves-block"><i className="material-icons">group</i>Followers</a></li>
                                <li><a href="javascript:void(0);" className=" waves-effect waves-block"><i className="material-icons">shopping_cart</i>Sales</a></li>
                                <li><a href="javascript:void(0);" className=" waves-effect waves-block"><i className="material-icons">favorite</i>Likes</a></li>
                                <li role="separator" className="divider"></li> */}
                                <li>
                                    <a 
                                        href={Config.logoutPageUrl}
                                        className=" waves-effect waves-block"
                                        ref={this.divref2}
                                    >
                                        <i className="material-icons">input</i>Sign Out
                                    </a>
                                </li>
                        </ul>
                    </div>
                </div>
            </div>
            
            

            <div className="menu">
                <div className="slimScrollDiv" 
                    style={{position: "relative" ,
                    overflow: "hidden" ,
                    width: "auto" }}>
                    <ul className="list" 
                        style={{overflow: "hidden" ,
                        width: "auto" }}
                    >
                        {Config.sidebarItem.map((item)=> (
                            <li 
                                key={item.index}
                                className={item.index == this.props.activepage ? "active" : ""}
                            >
                            <Link
                                to={item.url} 
                                className="toggled waves-effect waves-block"
                            >
                                <i className="material-icons">{item.icons}</i>
                                <span>{item.title}</span>
                            </Link>
                            </li>
                        ))}
                    {/* <li className="header">MAIN NAVIGATION</li> */}
                    

                    {/* <li>
                        <a href="pages/typography.html" className=" waves-effect waves-block">
                            <i className="material-icons">text_fields</i>
                            <span>Typography</span>
                        </a>
                    </li> */}

                    {/* <li>
                        <a href="pages/helper-classNamees.html" className=" waves-effect waves-block">
                            <i className="material-icons">layers</i>
                            <span>Helper classNamees</span>
                        </a>
                    </li> */}

                    {/* <li>
                        <a href="javascript:void(0);" className="menu-toggle waves-effect waves-block">
                            <i className="material-icons">widgets</i>
                            <span>Widgets</span>
                        </a>
                        <ul className="ml-menu">
                            <li>
                                <a href="javascript:void(0);" className="menu-toggle waves-effect waves-block">
                                    <span>Cards</span>
                                </a>
                                <ul className="ml-menu">
                                    <li>
                                        <a href="pages/widgets/cards/basic.html" className=" waves-effect waves-block">Basic</a>
                                    </li>
                                    <li>
                                        <a href="pages/widgets/cards/colored.html" className=" waves-effect waves-block">Colored</a>
                                    </li>
                                    <li>
                                        <a href="pages/widgets/cards/no-header.html" className=" waves-effect waves-block">No Header</a>
                                    </li>
                                </ul>
                            </li>
                            <li>
                                <a href="javascript:void(0);" className="menu-toggle waves-effect waves-block">
                                    <span>Infobox</span>
                                </a>
                                <ul className="ml-menu">
                                    <li>
                                        <a href="pages/widgets/infobox/infobox-1.html" className=" waves-effect waves-block">Infobox-1</a>
                                    </li>
                                    <li>
                                        <a href="pages/widgets/infobox/infobox-2.html" className=" waves-effect waves-block">Infobox-2</a>
                                    </li>
                                    <li>
                                        <a href="pages/widgets/infobox/infobox-3.html" className=" waves-effect waves-block">Infobox-3</a>
                                    </li>
                                    <li>
                                        <a href="pages/widgets/infobox/infobox-4.html" className=" waves-effect waves-block">Infobox-4</a>
                                    </li>
                                    <li>
                                        <a href="pages/widgets/infobox/infobox-5.html" className=" waves-effect waves-block">Infobox-5</a>
                                    </li>
                                </ul>
                            </li>
                        </ul>
                    </li> */}

                    {/* <li>
                        <a href="javascript:void(0);" className="menu-toggle waves-effect waves-block">
                            <i className="material-icons">swap_calls</i>
                            <span>User Interface (UI)</span>
                        </a>
                        <ul className="ml-menu">
                            <li>
                                <a href="pages/ui/alerts.html" className=" waves-effect waves-block">Alerts</a>
                            </li>
                            <li>
                                <a href="pages/ui/animations.html" className=" waves-effect waves-block">Animations</a>
                            </li>
                            <li>
                                <a href="pages/ui/badges.html" className=" waves-effect waves-block">Badges</a>
                            </li>

                            <li>
                                <a href="pages/ui/breadcrumbs.html" className=" waves-effect waves-block">Breadcrumbs</a>
                            </li>
                            <li>
                                <a href="pages/ui/buttons.html" className=" waves-effect waves-block">Buttons</a>
                            </li>
                            <li>
                                <a href="pages/ui/collapse.html" className=" waves-effect waves-block">Collapse</a>
                            </li>
                            <li>
                                <a href="pages/ui/colors.html" className=" waves-effect waves-block">Colors</a>
                            </li>
                            <li>
                                <a href="pages/ui/dialogs.html" className=" waves-effect waves-block">Dialogs</a>
                            </li>
                            <li>
                                <a href="pages/ui/icons.html" className=" waves-effect waves-block">Icons</a>
                            </li>
                            <li>
                                <a href="pages/ui/labels.html" className=" waves-effect waves-block">Labels</a>
                            </li>
                            <li>
                                <a href="pages/ui/list-group.html" className=" waves-effect waves-block">List Group</a>
                            </li>
                            <li>
                                <a href="pages/ui/media-object.html" className=" waves-effect waves-block">Media Object</a>
                            </li>
                            <li>
                                <a href="pages/ui/modals.html" className=" waves-effect waves-block">Modals</a>
                            </li>
                            <li>
                                <a href="pages/ui/notifications.html" className=" waves-effect waves-block">Notifications</a>
                            </li>
                            <li>
                                <a href="pages/ui/pagination.html" className=" waves-effect waves-block">Pagination</a>
                            </li>
                            <li>
                                <a href="pages/ui/preloaders.html" className=" waves-effect waves-block">Preloaders</a>
                            </li>
                            <li>
                                <a href="pages/ui/progressbars.html" className=" waves-effect waves-block">Progress Bars</a>
                            </li>
                            <li>
                                <a href="pages/ui/range-sliders.html" className=" waves-effect waves-block">Range Sliders</a>
                            </li>
                            <li>
                                <a href="pages/ui/sortable-nestable.html" className=" waves-effect waves-block">Sortable &amp; Nestable</a>
                            </li>
                            <li>
                                <a href="pages/ui/tabs.html" className=" waves-effect waves-block">Tabs</a>
                            </li>
                            <li>
                                <a href="pages/ui/thumbnails.html" className=" waves-effect waves-block">Thumbnails</a>
                            </li>
                            <li>
                                <a href="pages/ui/tooltips-popovers.html" className=" waves-effect waves-block">Tooltips &amp; Popovers</a>
                            </li>
                            <li>
                                <a href="pages/ui/waves.html" className=" waves-effect waves-block">Waves</a>
                            </li>
                        </ul>
                    </li> */}

                    {/* <li>
                        <a href="javascript:void(0);" className="menu-toggle waves-effect waves-block">
                            <i className="material-icons">assignment</i>
                            <span>Forms</span>
                        </a>
                        <ul className="ml-menu">
                            <li>
                                <a href="pages/forms/basic-form-elements.html" className=" waves-effect waves-block">Basic Form Elements</a>
                            </li>
                            <li>
                                <a href="pages/forms/advanced-form-elements.html" className=" waves-effect waves-block">Advanced Form Elements</a>
                            </li>
                            <li>
                                <a href="pages/forms/form-examples.html" className=" waves-effect waves-block">Form Examples</a>
                            </li>
                            <li>
                                <a href="pages/forms/form-validation.html" className=" waves-effect waves-block">Form Validation</a>
                            </li>
                            <li>
                                <a href="pages/forms/form-wizard.html" className=" waves-effect waves-block">Form Wizard</a>
                            </li>
                            <li>
                                <a href="pages/forms/editors.html" className=" waves-effect waves-block">Editors</a>
                            </li>
                        </ul>
                    </li> */}

                    {/* <li>
                        <a href="javascript:void(0);" className="menu-toggle waves-effect waves-block">
                            <i className="material-icons">view_list</i>
                            <span>Tables</span>
                        </a>
                        <ul className="ml-menu">
                            <li>
                                <a href="pages/tables/normal-tables.html" className=" waves-effect waves-block">Normal Tables</a>
                            </li>
                            <li>
                                <a href="pages/tables/jquery-datatable.html" className=" waves-effect waves-block">Jquery Datatables</a>
                            </li>
                            <li>
                                <a href="pages/tables/editable-table.html" className=" waves-effect waves-block">Editable Tables</a>
                            </li>
                        </ul>
                    </li> */}

                    {/* <li>
                        <a href="javascript:void(0);" className="menu-toggle waves-effect waves-block">
                            <i className="material-icons">perm_media</i>
                            <span>Medias</span>
                        </a>
                        <ul className="ml-menu">
                            <li>
                                <a href="pages/medias/image-gallery.html" className=" waves-effect waves-block">Image Gallery</a>
                            </li>
                            <li>
                                <a href="pages/medias/carousel.html" className=" waves-effect waves-block">Carousel</a>
                            </li>
                        </ul>
                    </li> */}

                    {/* <li>
                        <a href="javascript:void(0);" className="menu-toggle waves-effect waves-block">
                            <i className="material-icons">pie_chart</i>
                            <span>Charts</span>
                        </a>
                        <ul className="ml-menu">
                            <li>
                                <a href="pages/charts/morris.html" className=" waves-effect waves-block">Morris</a>
                            </li>
                            <li>
                                <a href="pages/charts/flot.html" className=" waves-effect waves-block">Flot</a>
                            </li>
                            <li>
                                <a href="pages/charts/chartjs.html" className=" waves-effect waves-block">ChartJS</a>
                            </li>
                            <li>
                                <a href="pages/charts/sparkline.html" className=" waves-effect waves-block">Sparkline</a>
                            </li>
                            <li>
                                <a href="pages/charts/jquery-knob.html" className=" waves-effect waves-block">Jquery Knob</a>
                            </li>
                        </ul>
                    </li> */}

                    {/* <li>
                        <a href="javascript:void(0);" className="menu-toggle waves-effect waves-block">
                            <i className="material-icons">content_copy</i>
                            <span>Example Pages</span>
                        </a>
                        <ul className="ml-menu">
                            <li>
                                <a href="pages/examples/profile.html" className=" waves-effect waves-block">Profile</a>
                            </li>
                            <li>
                                <a href="pages/examples/sign-in.html" className=" waves-effect waves-block">Sign In</a>
                            </li>
                            <li>
                                <a href="pages/examples/sign-up.html" className=" waves-effect waves-block">Sign Up</a>
                            </li>
                            <li>
                                <a href="pages/examples/forgot-password.html" className=" waves-effect waves-block">Forgot Password</a>
                            </li>
                            <li>
                                <a href="pages/examples/blank.html" className=" waves-effect waves-block">Blank Page</a>
                            </li>
                            <li>
                                <a href="pages/examples/404.html" className=" waves-effect waves-block">404 - Not Found</a>
                            </li>
                            <li>
                                <a href="pages/examples/500.html" className=" waves-effect waves-block">500 - Server Error</a>
                            </li>
                        </ul>
                    </li> */}

                    {/* <li>
                        <a href="javascript:void(0);" className="menu-toggle waves-effect waves-block">
                            <i className="material-icons">map</i>
                            <span>Maps</span>
                        </a>
                        <ul className="ml-menu">
                            <li>
                                <a href="pages/maps/google.html" className=" waves-effect waves-block">Google Map</a>
                            </li>
                            <li>
                                <a href="pages/maps/yandex.html" className=" waves-effect waves-block">YandexMap</a>
                            </li>
                            <li>
                                <a href="pages/maps/jvectormap.html" className=" waves-effect waves-block">jVectorMap</a>
                            </li>
                        </ul>
                    </li> */}

                    {/* <li>
                        <a href="javascript:void(0);" className="menu-toggle waves-effect waves-block">
                            <i className="material-icons">trending_down</i>
                            <span>Multi Level Menu</span>
                        </a>
                        <ul className="ml-menu">
                            <li>
                                <a href="javascript:void(0);" className=" waves-effect waves-block">
                                    <span>Menu Item</span>
                                </a>
                            </li>
                            <li>
                                <a href="javascript:void(0);" className=" waves-effect waves-block">
                                    <span>Menu Item - 2</span>
                                </a>
                            </li>
                            <li>
                                <a href="javascript:void(0);" className="menu-toggle waves-effect waves-block">
                                    <span>Level - 2</span>
                                </a>
                                <ul className="ml-menu">
                                    <li>
                                        <a href="javascript:void(0);" className=" waves-effect waves-block">
                                            <span>Menu Item</span>
                                        </a>
                                    </li>
                                    <li>
                                        <a href="javascript:void(0);" className="menu-toggle waves-effect waves-block">
                                            <span>Level - 3</span>
                                        </a>
                                        <ul className="ml-menu">
                                            <li>
                                                <a href="javascript:void(0);" className=" waves-effect waves-block">
                                                    <span>Level - 4</span>
                                                </a>
                                            </li>
                                        </ul>
                                    </li>
                                </ul>
                            </li>
                        </ul>
                    </li> */}

                    {/* <li>
                        <a href="pages/changelogs.html" className=" waves-effect waves-block">
                            <i className="material-icons">update</i>
                            <span>Changelogs</span>
                        </a>
                    </li>
                    <li className="header">LABELS</li>
                    <li>
                        <a href="javascript:void(0);" className=" waves-effect waves-block">
                            <i className="material-icons col-red">donut_large</i>
                            <span>Important</span>
                        </a>
                    </li>
                    <li>
                        <a href="javascript:void(0);" className=" waves-effect waves-block">
                            <i className="material-icons col-amber">donut_large</i>
                            <span>Warning</span>
                        </a>
                    </li>
                    <li>
                        <a href="javascript:void(0);" className=" waves-effect waves-block">
                            <i className="material-icons col-light-blue">donut_large</i>
                            <span>Information</span>
                        </a>
                    </li> */}
                    
                    </ul>
                    <div className="slimScrollBar" 
                        style={{background: "rgba(0, 0, 0, 0.5)" ,
                        width: "4px" ,
                        position: "absolute" ,
                        top: "0px" ,
                        opacity: "0.4" ,
                        display: "block" ,
                        borderRaadius: "0px" ,
                        zIndex: "99" ,
                        right: "1px" ,
                        height: "241.587097px"}}>
                    </div>
                    <div className="slimScrollRail" 
                        style={{width: "4px" ,
                        height: "100%" ,
                        position: "absolute" ,
                        top: "0px" ,
                        display: "none" ,
                        borderRadius: "0px" ,
                        background: "rgb(51, 51, 51)" ,
                        opacity: "0.2" ,
                        zIndex: "90" ,
                        right: "1px"}}>
                    </div>
                </div>
            </div>

            <div className="legal">
                <div className="copyright">
                    © 2016 - 2017 <a href="#">AdminBSB - Material Design</a>.
                </div>
                <div className="version">
                    <b>Version: </b> 1.0.5
                </div>
            </div>
        </aside>
    </section>
        );
    }
}


export default Sidebar;





