"use client";
import axios from "axios";
import Link from "next/link";
import { toast } from "react-hot-toast";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function ProfilePage(){
    const router = useRouter();
    const [data, setData] = useState("nothing");

    const logout = async () => {
        try {
            await axios.get("/api/users/logout");
            toast.success("Logout successful");
            router.push("/login");

        } catch (error: any) {
            console.log("Logout failed", error);
            toast.error(error.message);
        }
    }

    const getUserDetails = async () => {
        const res = await axios.get("/api/users/me");
        console.log(res.data);
        setData(res.data.data._id);
    }

    return (
        <div className="flex flex-col items-center justify-center min-h-screen py-2">
            <h1>Profile</h1>
            <hr />
            <p>Profile page</p>
            <h2>{data === 'nothing' ? "Nothing" : <Link href={`/profile/${data}`}>{data}
            </Link>}</h2>
            <hr />
            <button
            onClick={logout}
            className="p-2 border border-gray-300 rounded-lg m-4 focus:outline-none focus:border-gray-600 cursor-pointer">Logout</button>
            <button
            onClick={getUserDetails}
            className="p-2 border border-gray-300 rounded-lg m-4 focus:outline-none focus:border-gray-600 cursor-pointer">Get user details</button>
        </div>
    )
}



