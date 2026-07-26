import axios from "axios";
import Config from "./Config";
import { reactLocalStorage } from "reactjs-localstorage";

class AuthHandler {
    static login(username, password, callback) {
        axios
          .post(Config.loginUrl, { username, password })
          .then((response) => {
            if (response.status === 200) {
              reactLocalStorage.set("token", response.data.access);
              reactLocalStorage.set("refresh", response.data.refresh);
              callback({ 
                error: false, 
                message: "Login Successful..." 
              });
            }
          })
          .catch((error) => {
            callback({ 
              error: true, 
              message: "Error During Login: Invalid Login Details..",
            });
          });
    }

    static loggedIn() {
      return !!(reactLocalStorage.get("token") && reactLocalStorage.get("refresh"));
    }

    static getLoginToken() {
      return reactLocalStorage.get("token");
    }

    static getRefreshToken() {
      return reactLocalStorage.get("refresh");
    }

    static logoutUser() {
      reactLocalStorage.remove("token");
      reactLocalStorage.remove("refresh");
    }

    static checkTokenExpiry() {
      let expire = false;
      const token = this.getLoginToken();
      
      if (!token) return true;

      const tokenArray = token.split(".");
      if (tokenArray.length < 2) return true;

      const jwt = JSON.parse(atob(tokenArray[1]));
      if (jwt && jwt.exp && Number.isFinite(jwt.exp)) {
        expire = jwt.exp * 1000;
      } else {
        expire = false;
      }
      
      if (!expire) {
        return false; 
      }
      return Date.now() > expire;
    }
}

export default AuthHandler;