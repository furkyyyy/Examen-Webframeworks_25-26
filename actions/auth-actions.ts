"use server"

import { cookies } from "next/headers";
import { createOperator, findOperatorByOperatorId } from "@/database/operator";
import { redirect } from "next/navigation";
import jwt from "jsonwebtoken";
import { Operator } from "@/types";

export interface FormState {
    error: string | null;
    success: boolean;
}

export async function register(prevState: FormState, formData: FormData): Promise<FormState> {
    let isSucces = false;
    const operatorId = formData.get("operator_id") as string;
    const password = formData.get("password") as string;
    const confirmPassword = formData.get("confirmPassword") as string;

    if (!operatorId) return { success: false, error: "Operator ID is mandatory."}

    const existingOP = await findOperatorByOperatorId(operatorId);
    if (existingOP) return { success: false, error: "Operator ID already exists."}

    const passwordNum = parseInt(password);
    if (!passwordNum || password.length !== 4) return { success: false, error: "Pin code must be exactly 4 digits."}

    if (password !== confirmPassword) return { success: false, error: "Pin codes do not match."}

    const newOperator = {
        operator_id: operatorId,
        passwordHash: password,
        elfCollection: [],
    }

    try {
        await createOperator(newOperator);
        console.log(newOperator);

        isSucces = true;
    } catch (e) {
        return { success: false, error: "Database fout." };
    }

    if (isSucces) {
        redirect("/auth/login");
    }
    return { success: true, error: null };
}

export const login = async (prevState: FormState, formData: FormData): Promise<FormState> => {
    const operatorId = formData.get("operator_id") as string;
    const password = formData.get("password") as string;

    if (!operatorId || !password) return { success: false, error: "Fill in all the fields." };

    const operator = await findOperatorByOperatorId(operatorId);
    if (!operator) return { success: false, error: "Invalid Operator ID or pin code." };

    if (password !== operator.passwordHash) {
        console.log(password);
        console.log(operator.passwordHash);
        return { success: false, error: "Invalid Operator ID or pin code." };
    }

    const token = jwt.sign(
        { operator_id: operator.operator_id },
        process.env.JWT_SECRET!,
        { expiresIn: "1h" }
    );

    const cookieStore = await cookies();
    cookieStore.set({
        name: "jwt",
        value: token,
        httpOnly: true,
        secure: true,
        sameSite: "lax",
        path: "/",
    });

    redirect("/factions");
};

export const logout = async () => {
    const cookieStore = await cookies();
    cookieStore.delete("jwt");
    redirect("/auth/login");
};

export const getCurrentUser = async () => {
    const cookieStore = await cookies();
    const jwtCookie = cookieStore.get("jwt");

    if (!jwtCookie) {
        throw new Error("You're not logged in");
    }

    try {
        const decoded = jwt.verify(jwtCookie.value, process.env.JWT_SECRET!) as Operator;
        // return decoded;
        let user = await findOperatorByOperatorId(decoded.operator_id);
        if (!user) {
            throw new Error("user not found");
        }
        return user;
    } catch (e) {
        throw new Error("Invalid token");
    }
}