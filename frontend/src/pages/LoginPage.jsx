import React, { useState } from "react";
import { ArrowLeftIcon } from "lucide-react";
import { Link, useNavigate } from "react-router";
import toast from "react-hot-toast";
import api from "../lib/axios";

const LoginPage = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!email.trim() || !password.trim()) {
            return toast.error("Both fields are required");
        }

        setLoading(true);

        try {
            const res = await api.post("/auth/login", {
                email,
                password
            });

            if (!res.data.token) {
                toast.error("No token received from backend");
                return;
            }

            localStorage.setItem("token", res.data.token);
            
            if (res.data.user) {
                localStorage.setItem("user", JSON.stringify(res.data.user));
            }

            toast.success("Logged in successfully!");
            navigate("/");

        } catch (error) {
            console.error("Login error:", error);
            toast.error(
                error.response?.data?.message || "Login failed!"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-base-200">
            <div className="container mx-auto px-4 py-8">
                <div className="max-w-xl mx-auto">
                    <Link to="/" className="btn btn-ghost mb-6">
                        <ArrowLeftIcon className="size-5" />
                        Back
                    </Link>

                    <div className="card bg-base-100 shadow-xl">
                        <div className="card-body">
                            <h2 className="card-title text-3xl mb-5">Login</h2>

                            <form onSubmit={handleSubmit}>
                                <div className="form-control mb-4">
                                    <label className="label">
                                        <span className="label-text">Email</span>
                                    </label>
                                    <input
                                        type="email"
                                        className="input input-bordered"
                                        placeholder="Enter your email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                    />
                                </div>

                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text">Password</span>
                                    </label>
                                    <input
                                        type="password"
                                        className="input input-bordered"
                                        placeholder="Enter your password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                    />
                                </div>

                                <div className="mt-4">
                                    Don't have an account?
                                    <Link to="/signup" className="link link-primary ml-2">
                                        Sign Up
                                    </Link>
                                </div>

                                <button
                                    className="btn btn-primary w-full mt-6"
                                    disabled={loading}
                                >
                                    {loading ? "Logging In..." : "Login"}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;