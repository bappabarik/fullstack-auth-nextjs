"use client"
import { useState } from "react"
import axios from "axios";



export default function ForgetPasswordPage() {
    const [email, setEmail] = useState("")
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(false)
    const [message, setMessage] = useState("")

    const sendResetLink = async () => {
        try {
            setLoading(true);
            const response = await axios.post("/api/users/forget-password", { email });
            setMessage(response.data.message);
        } catch (error: any) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    }
    return (
        <div className="flex flex-col items-center justify-center min-h-screen py-2">
            <h1>Forget Password</h1>
            <hr />
            {loading && <p>Sending reset link...</p>}
            {error && <p className="text-red-500">{error}</p>}
            {message && <p className="text-green-500">{message}</p>}
            <label htmlFor="email">email</label>
            <input 
                className=" p-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-gray-600"
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="email"
            />
            <button 
            disabled={loading}
            className=" p-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-gray-600 cursor-pointer"
            onClick={sendResetLink}
            >Send Reset Link</button>
        </div>
    )
}