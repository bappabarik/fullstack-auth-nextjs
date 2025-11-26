import { getTokenData } from "@/helpers/getTokenData";
import User from "@/models/userModel";
import { NextRequest, NextResponse } from "next/server";
import { connect } from "@/dbConfig/dbConfig";

connect();

export async function GET(request: NextRequest) {
    try {
        const userId = await getTokenData(request);
        const user = await User.findById(userId).select('-password');

        if(!user) {
            return NextResponse.json({message: 'User not found'}, {status: 404});
        }
        return NextResponse.json({
            message: 'User fetched successfully',
            data: user,
            status: 200
        });
    } catch (error: any) {
        console.log(error);
        return NextResponse.json({message: error.message}, {status: 400});
    }
}