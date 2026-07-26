import React from 'react';
import { Navigate } from 'react-router-dom';
import AuthHandler from './AuthHandler';
import MainComponent from '../components/MainComponent';

export var PrivateRouteNew = ({ children, activepage, ...rest }) => {
    var isAuthenticated = AuthHandler.loggedIn();


    return isAuthenticated ? (
        <MainComponent page={children} activepage={activepage} {...rest} />
    ) : (
        <Navigate to="/" replace />
    );
};