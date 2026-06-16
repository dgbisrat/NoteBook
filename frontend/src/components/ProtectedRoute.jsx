import { Navigate } from "react-router";
import { useEffect, useState } from "react";
import api from "../lib/axios";

const ProtectedRoute = ({ children }) => {
    const [isValid, setIsValid] = useState(null);
    const token = localStorage.getItem("token");

    useEffect(() => {
        const verifyToken = async () => {
            if (!token) {
                setIsValid(false);
                return;
            }

            try {
                await api.get("/auth/verify");
                setIsValid(true);
            } catch (error) {
                localStorage.removeItem("token");
                setIsValid(false);
            }
        };

        verifyToken();
    }, [token]);

    if (isValid === null) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <div className="loading loading-spinner loading-lg"></div>
                    <p className="mt-4">Verifying...</p>
                </div>
            </div>
        );
    }

    if (!isValid) {
        return <Navigate to="/login" />;
    }

    return children;
};

export default ProtectedRoute;