"use client";
import { useEffect, useState } from "react";
import axios from "axios";

export default function ResetPasswordPage() {
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");
    const [token, setToken] = useState("");

    useEffect(() => {
        const urlToken = window.location.search.split("=")[1];
        if(urlToken){
            setToken(urlToken);
        }
    }, []);

    const onResetPassword = async () => {
        try {
            if(token.length > 0){
                setLoading(true);
                const response = await axios.post("/api/users/reset-password", { token, newPassword: password, confirmPassword });
                setMessage(response.data.message);
            }

        } catch (error: any) {
            console.log(error);
            
            setError(error.response.data.error)
        } finally {
            setLoading(false);
        }
    }

    
    return (
        <div className="flex flex-col items-center justify-center min-h-screen py-2">
            <h1>Reset Password</h1>
            <hr />
            {loading && <p>Resetting password...</p>}
            {error && <p className="text-red-500">{error}</p>}
            {message && <p className="text-green-500">{message}</p>}
            <label htmlFor="newPassword">New Password</label>
            <input 
                className=" p-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-gray-600"
                type="password"
                id="newPassword"
                value={password}
                onChange={(e) => setPassword( e.target.value)}
                placeholder="New Password"
            />
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input 
                className=" p-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-gray-600"
                type="password"
                id="confirmPassword"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm Password"
            />
            <button
            disabled={loading}
            onClick={onResetPassword}
            className=" p-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-gray-600">Reset Password</button>
        </div>
    )
}