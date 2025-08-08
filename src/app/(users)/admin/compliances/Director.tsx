
'use client';
import React, { useEffect, useState } from "react";
import { DataTable } from "@/src/components/dataTable";
import DirectorDetails from "./DirectorDetails";

const Director = () => {
    const [loading, setLoading] = useState(true);
    const [selectedDirector, setSelectedDirector] = useState(null);

    useEffect(() => {
        const timer = setTimeout(() => {
            setLoading(false);
        }, 1500);

        return () => clearTimeout(timer);
    }, []);

    const handleDirectorClick = (director: React.SetStateAction<null>) => {
        setSelectedDirector(director);
    };

    const handleBack = () => {
        setSelectedDirector(null);
    };

    const columns = [
        { key: "id", header: "" },
        { 
            key: "name", 
            header: "Name",
            render: (row: React.SetStateAction<null>) => (
                <button 
                    className="text-[#1F756E] underline text-left font-medium"
                    onClick={() => handleDirectorClick(row)}
                >
                    {row ? row.name : ""}
                </button>
            )
        },
        { key: "din", header: "DIN" },
        { key: "presentDesignation", header: "Present Designation" },
        { key: "pdad", header: "P.D.A.D" },
        { key: "oad", header: "O.A.D" },
        { key: "cessationDate", header: "Cessation Date" },
    ];

    const tasks = [
        {
            id: 1,
            name: "KAVAS NOSHIRWAN PETIGARA",
            din: "00066162",
            presentDesignation: "Director",
            pdad: "14/03/2025",
            oad: "14/03/2025",
            cessationDate: "-",
        },
        {
            id: 2,
            name: "KAVAS NOSHIRWAN PETIGARA",
            din: "00066162",
            presentDesignation: "Director",
            pdad: "14/03/2025",
            oad: "14/03/2025",
            cessationDate: "-",
        },
        {
            id: 3,
            name: "KAVAS NOSHIRWAN PETIGARA",
            din: "00066162",
            presentDesignation: "Director",
            pdad: "14/03/2025",
            oad: "14/03/2025",
            cessationDate: "-",
        },
        {
            id: 4,
            name: "KAVAS NOSHIRWAN PETIGARA",
            din: "00066162",
            presentDesignation: "Director",
            pdad: "14/03/2025",
            oad: "14/03/2025",
            cessationDate: "-",
        },
    ];

    if (selectedDirector) {
        return <DirectorDetails director={selectedDirector} onBack={handleBack} />;
    }

    return (
        <DataTable
            columns={columns}
            data={tasks}
            loading={loading}
            skeletonProps={{ columns: 6, rows: 4 }}
            linkColumnKey="task"
            linkBaseUrl="/admin/invoice"
        />
    );
};

export default Director;