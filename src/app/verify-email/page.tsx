"use client"
import axios from "axios";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function VerifyEmailPage(){
    const [token, setToken] = useState("");
    const [verified, setVerified] = useState(false);
    const [error, setError] = useState(false);

    const verifyUserEmail = async () => {
        try {
            await axios.post('api/users/verify-email',
                {token})
            setVerified(true);
        } catch (error: any) {
            setError(true);
            console.log(error.response.data)
        }
    }

    useEffect(() => {
        const urlToken = window.location.search.split("=")[1];
        if(urlToken){
            setToken(urlToken);
        }
    }, []);

    useEffect(() => {
        if(token.length > 0){
            verifyUserEmail();
        }
    }, [token]);

    return (
        <div className="flex flex-col items-center justify-center min-h-screen py-2">
            <h1>Verify Email</h1>
            <hr />
            {verified && <h2 className="text-green-500">Email verified successfully! You can now <Link href="/login" className="text-blue-500 underline">login</Link>.</h2>}
            {error && <h2 className="text-red-500">Invalid or expired token.</h2>}
        </div>
    )
}