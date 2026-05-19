"use server"

import { findOperatorByOperatorId, updateOperator } from "@/database/operator";
import { getCurrentUser } from "./auth-actions";
import { Elf } from "@/types";
import { revalidatePath } from "next/cache";

export const addToParty = async (formData: FormData) => {
    const operator = await getCurrentUser();
    const serialNum = formData.get("serialNum") as string;
    if (operator.elfCollection.includes(serialNum)) return;
    let newElfCol: string[] = []
    if (operator?.elfCollection) {
        newElfCol = [...operator.elfCollection, serialNum];
    }
    console.log(newElfCol);
    await updateOperator(operator.operator_id, {elfCollection: newElfCol});

    revalidatePath("/")
}

export const removeFromParty = async (formData: FormData) => {
    const operator = await getCurrentUser();
    const serialNum = formData.get("serialNum") as string;
    if (!operator.elfCollection.includes(serialNum)) return;
    let newElfCol: string[] = operator.elfCollection.filter((elf) => elf !== serialNum);
    console.log(newElfCol);

    await updateOperator(operator.operator_id, {elfCollection: newElfCol});

    revalidatePath("/")
}