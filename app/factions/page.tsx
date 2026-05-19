"use client"; // Dit mag NIET worden gewijzigd 

import Link from "next/link";
import LogoutButton from "@/components/LogoutButton";
import FactionCard from "@/components/FactionCard";
import { Faction } from "@/types";
import { useEffect, useState } from "react";
import LoadingIndicator from "@/components/LoadingIndicator";

const FactionsPage = () => {
    const [factions, setFactions] = useState<Faction[]>([]);
    const [loading, setLoading] = useState<boolean>(false);

    const fetchFactions = async() => {
        setLoading(true);
        const response = await fetch("https://raw.githubusercontent.com/similonap/json/refs/heads/master/elves/factions.json");
        if (!response.ok ) throw new Error("Something went wrong");
        const data : Faction[] = await response.json();
        // await new Promise((resolve) => setTimeout(resolve, 1000));
        setFactions(data);
        setLoading(false);
    }

    useEffect(() => {
        fetchFactions();
    }, []);

    if (loading) return <LoadingIndicator/>

    return (
        <div className="min-h-screen bg-neutral-900 p-8 font-mono">
            <div className="max-w-7xl mx-auto">
                <div className="mb-8 border-4 border-neutral-700 bg-neutral-800 relative overflow-hidden">
                    <div className="border-b-4 border-neutral-700 bg-neutral-900 p-6 text-center relative">
                        <h1 className="text-4xl font-bold text-green-500 tracking-widest uppercase mt-4 ">
                            Production Sectors
                        </h1>
                        <p className="mt-2 text-sm text-green-500/70 uppercase">
                            "Select a manufacturing division for inspection"
                        </p>
                        <div className="mt-4 flex justify-center gap-4">
                            <Link href="/party" className="inline-block text-xs text-neutral-400 hover:text-green-400 uppercase tracking-wider border border-neutral-600 px-3 py-1 hover:border-green-500 transition-colors">
                                View Active Party &gt;&gt;
                            </Link>
                            <LogoutButton />
                        </div>
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {factions.map(faction => <FactionCard key={faction.faction_id} faction={faction}/>)}
                </div>
                
            </div>
        </div>
    );
};

export default FactionsPage;