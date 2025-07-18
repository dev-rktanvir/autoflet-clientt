import React, { use } from 'react';
import { AuthContext } from './AuthProvider';
import { Navigate } from 'react-router';

const PrivateRoute = ({ children }) => {
    const { user, loading } = use(AuthContext);
    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-[100px]">
                <span className="loading loading-spinner text-primary loading-lg"></span>
            </div>
        );
    }
    if (user && user?.email) {
        return children;
    }
    return <Navigate state={{ from: location.pathname }} replace to='/login'></Navigate>
};

export default PrivateRoute;