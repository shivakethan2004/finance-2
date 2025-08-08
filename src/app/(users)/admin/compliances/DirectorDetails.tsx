"use client";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/src/components/ui/tabs";
import { DataTable } from "@/src/components/dataTable";
import { Input } from "@/src/components/ui/input";
import { Search } from "lucide-react";
import React, { useEffect, useState } from "react";

type InfoSectionProps = {
  title: string;
  children: React.ReactNode;
};

const InfoSection = ({ title, children }: InfoSectionProps) => {
  return (
    <div className="mb-4">
      <h3 className="text-[16px] font-[600] text-gray-700 mb-1">{title}</h3>
      <p className="text-[14px] text-gray-600">{children}</p>
    </div>
  );
};

type Director = {
  name: string;
  din: string;
  presentDesignation: string;
  pdad: string;
};

type DirectorDetailsProps = {
  director: Director;
  onBack: () => void;
};

const DirectorDetails = ({ director, onBack }: DirectorDetailsProps) => {
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("otherDirectorship");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  const otherDirectorshipColumns = [
    { key: "id", header: "S.No" },
    { key: "name", header: "Name" },
    { key: "PUC1", header: "PUC (  cr. ) 1" },
    { key: "SOC2", header: "SOC (  cr. ) 2" },
    { key: "DOI3", header: " DOI3" },
    { key: "city", header: "City" },
    { key: "status", header: "Status" },
    { key: "PDesig4", header: "P. Desig. 4" },
    { key: "PDAD5", header: "P.D.A.D 5" },
    { key: "OAD6", header: "O.A.D 6" },
    { key: "CDate", header: "C.Date" },
  ];

  const otherDirectorshipTasks = [
    {
      id: 1,
      name: "Name",
      PUC1: "00000",
      SOC2: "00000",
      DOI3: "4 Dec, 2015",
      city: "Mumbai",
      status: "Amalgamated",
      PDesig4: "Director",
      PDAD5: "4 Dec, 2015",
      OAD6: "4 Dec, 2015",
      CDate: "4 Dec, 2015",
    },
    {
      id: 2,
      name: "Name",
      PUC1: "00000",
      SOC2: "00000",
      DOI3: "4 Dec, 2015",
      city: "Mumbai",
      status: "Amalgamated",
      PDesig4: "Director",
      PDAD5: "4 Dec, 2015",
      OAD6: "4 Dec, 2015",
      CDate: "4 Dec, 2015",
    },
    {
      id: 3,
      name: "Name",
      PUC1: "00000",
      SOC2: "00000",
      DOI3: "4 Dec, 2015",
      city: "Mumbai",
      status: "Amalgamated",
      PDesig4: "Director",
      PDAD5: "4 Dec, 2015",
      OAD6: "4 Dec, 2015",
      CDate: "4 Dec, 2015",
    },
    {
      id: 4,
      name: "Name",
      PUC1: "00000",
      SOC2: "00000",
      DOI3: "4 Dec, 2015",
      city: "Mumbai",
      status: "Amalgamated",
      PDesig4: "Director",
      PDAD5: "4 Dec, 2015",
      OAD6: "4 Dec, 2015",
      CDate: "4 Dec, 2015",
    },
  ];

  const associationHistoryColumns = [
    { key: "id", header: "S.No" },
    { key: "EventDate", header: "Event Date" },
    { key: "Event", header: "Event" },
    { key: "DesignationEvent", header: "Designation after Event" },
    { key: "DocumentName", header: " Document Name" },
    { key: "DocumnetDate", header: "Documnet date" },
  ];

  const associationHistoryTasks = [
    {
      id: 1,
      EventDate: "4 Dec, 2015",
      Event: "Name",
      DesignationEvent: "Director",
      DocumentName: "Amalgamated",
      DocumnetDate: "4 Dec, 2015",
    },
    {
      id: 2,
      EventDate: "4 Dec, 2015",
      Event: "Name",
      DesignationEvent: "Director",
      DocumentName: "Amalgamated",
      DocumnetDate: "4 Dec, 2015",
    },
    {
      id: 3,
      EventDate: "4 Dec, 2015",
      Event: "Name",
      DesignationEvent: "Director",
      DocumentName: "Amalgamated",
      DocumnetDate: "4 Dec, 2015",
    },
    {
      id: 4,
      EventDate: "4 Dec, 2015",
      Event: "Name",
      DesignationEvent: "Director",
      DocumentName: "Amalgamated",
      DocumnetDate: "4 Dec, 2015",
    },
  ];

  const handleTabChange = (value: React.SetStateAction<string>) => {
    setActiveTab(value);
  };

  return (
    <div className="">
      <div className="flex items-center mb-6">
        <button
          onClick={onBack}
          className="border border-black/20 text-black py-2 px-3 rounded-[8px]"
        >
          Back
        </button>
      </div>

      <div className="relative w-1/3 mb-6">
        <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
          <Search className="h-4 w-4 text-gray-400" />
        </div>
        <Input
          type="text"
          placeholder="Search..."
          className="pl-10 pr-4 py-2 rounded-lg "
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <Tabs defaultValue="otherDirectorship" onValueChange={handleTabChange}>
        <TabsList className="bg-[#D2E3E2] p-0 h-full rounded-b-none">
          <TabsTrigger
            value="otherDirectorship"
            className="data-[state=active]:bg-[#1F756E] data-[state=active]:text-white font-[300] data-[state=active]:font-[500] text-[14px] py-2 px-3 rounded-b-none"
          >
            Other Directorship
          </TabsTrigger>
          <TabsTrigger
            value="associationHistory"
            className="data-[state=active]:bg-[#1F756E] data-[state=active]:text-white font-[300] data-[state=active]:font-[500] text-[14px] py-2 px-3 rounded-b-none"
          >
            Association History
          </TabsTrigger>
          <TabsTrigger
            value="viewNetwork"
            className="data-[state=active]:bg-[#1F756E] data-[state=active]:text-white font-[300] data-[state=active]:font-[500] text-[14px] py-2 px-3 rounded-b-none"
          >
            View Network
          </TabsTrigger>
        </TabsList>

        <TabsContent value="otherDirectorship" className="mt-0">
          <DataTable
            columns={otherDirectorshipColumns}
            data={otherDirectorshipTasks}
            loading={loading}
            skeletonProps={{ columns: 6, rows: 4 }}
            linkColumnKey="task"
            linkBaseUrl="/admin/invoice"
            tableClassName="rounded-t-none"
          />
        </TabsContent>

        <TabsContent value="associationHistory" className="mt-0">
          <DataTable
            columns={associationHistoryColumns}
            data={associationHistoryTasks}
            loading={loading}
            skeletonProps={{ columns: 6, rows: 4 }}
            linkColumnKey="task"
            linkBaseUrl="/admin/invoice"
            tableClassName="rounded-t-none"
          />
        </TabsContent>

        <TabsContent value="viewNetwork" className="mt-0">
          <div className="flex flex-col items-center justify-center h-full">
            <h2 className="text-[16px] font-[600] text-gray-700 mb-4">
              View Network
            </h2>
            <p className="text-[14px] text-gray-600">
              This feature is coming soon!
            </p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default DirectorDetails;
