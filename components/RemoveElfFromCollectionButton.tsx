"use client";

import { removeFromParty } from "@/actions/elf-actions";

interface RemoveElfToCollectionButtonProps {
    serialNum: string,
}

const RemoveElfFromCollectionButton = ({serialNum}: RemoveElfToCollectionButtonProps) => {
    return (
        <form className="w-full relative" action={removeFromParty}>
            <input type="hidden" name="serialNum" value={serialNum} />
            <button 
            type="submit"
                className="w-full mt-4 border border-red-600 bg-red-900/20 py-2 text-xs font-bold uppercase tracking-widest text-red-500 hover:bg-red-500 hover:text-black transition-colors disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden"
            >
                <span className="relative z-10">
                    Remove from Party
                </span>
            </button>
        </form>
    );
};

export default RemoveElfFromCollectionButton;
