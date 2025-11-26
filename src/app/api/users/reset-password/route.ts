import { connect } from "@/dbConfig/dbConfig";
import { NextRequest, NextResponse } from "next/server";
import User from "@/models/userModel";
import bcrypt from "bcryptjs";



connect();


export async function POST(request: NextRequest) {
    try {
        const reqBody = await request.json();
        const { token, newPassword, confirmPassword } = reqBody;
        if (newPassword !== confirmPassword) {
            return NextResponse.json({error: 'Passwords do not match'}, {status: 400});
        }
        console.log("token", token);
        const user = await User.findOne({forgotPasswordToken: token, forgotPasswordExpiry: {$gt: Date.now()}});
        console.log(user);
        

        if(!user) {
            return NextResponse.json({message: 'Invalid or expired token'}, {status: 400});
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(newPassword, salt);

        user.password = hashedPassword;
        user.forgotPasswordToken = undefined;
        user.forgotPasswordTokenExpiry = undefined;
        await user.save();

        return NextResponse.json({
            message: 'Password reset successful',
            status: 200,
            success: true
        });
        
    } catch (error: any) {
        return NextResponse.json({error: error.message}, {status: 500});
    }
}