import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import AuthHandler from './AuthHandler';

export var PrivateRoute = () => {
    var isAuthenticated = AuthHandler.loggedIn();
    
    return isAuthenticated ? <Outlet /> : <Navigate to="/" replace />;
};