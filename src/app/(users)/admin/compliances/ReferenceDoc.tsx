"use client";
import React, { useEffect, useState } from "react";
import { CloudDownload, Search } from "lucide-react";
import { Input } from "@/src/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@radix-ui/react-tabs";
import { Button } from "@/src/components/ui/button";
import { UploadModal } from "@/src/components/ui/uploadmodel";

type Task = {
  id: number;
  name: string;
  din: string;
  presentDesignation: string;
  pdad: string;
  oad: string;
  size: string;
  downloadable: boolean;
};

type Column = {
  key: string;
  header: string;
  headerRender?: () => React.ReactNode;
  render?: (row: Task) => React.ReactNode;
};

const ReferenceDoc: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [selectedDirector, setSelectedDirector] = useState<Task | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("Financial Documents");
  const [checkedRows, setCheckedRows] = useState<Record<number, boolean>>({});
  const [selectAll, setSelectAll] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const handleDirectorClick = (director: Task) => {
    setSelectedDirector(director);
  };

  const handleRequestZIP = () => {
    const selectedDocs = Object.keys(checkedRows).filter(
      (id) => checkedRows[Number(id)]
    );
    console.log("Downloading ZIP for documents:", selectedDocs);
    alert("Downloading ZIP file for selected documents");
  };

  const handleCheckboxChange = (id: number) => {
    setCheckedRows((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleSelectAllChange = () => {
    const newSelectAll = !selectAll;
    setSelectAll(newSelectAll);

    const newCheckedRows: Record<number, boolean> = {};
    tasks.forEach((task) => {
      newCheckedRows[task.id] = newSelectAll;
    });

    setCheckedRows(newCheckedRows);
  };

  const handleTabChange = (value: string) => {
    setActiveTab(value);
  };

  const handlePopUpload = () => {
    setOpen(true);
  };

  const tasks: Task[] = [
    {
      id: 1,
      name: "KAVAS NOSHIRWAN PETIGARA",
      din: "00066162",
      presentDesignation: "Director",
      pdad: "14/03/2025",
      oad: "14/03/2025",
      size: "2247",
      downloadable: true,
    },
    {
      id: 2,
      name: "KAVAS NOSHIRWAN PETIGARA",
      din: "00066162",
      presentDesignation: "Director",
      pdad: "14/03/2025",
      oad: "14/03/2025",
      size: "2247",
      downloadable: true,
    },
    {
      id: 3,
      name: "KAVAS NOSHIRWAN PETIGARA",
      din: "00066162",
      presentDesignation: "Director",
      pdad: "14/03/2025",
      oad: "14/03/2025",
      size: "2247",
      downloadable: true,
    },
    {
      id: 4,
      name: "KAVAS NOSHIRWAN PETIGARA",
      din: "00066162",
      presentDesignation: "Whole-time Director",
      pdad: "14/03/2025",
      oad: "14/03/2025",
      size: "2247",
      downloadable: true,
    },
  ];

  const columns: Column[] = [
    {
      key: "checkbox",
      header: "",
      headerRender: () => (
        <div className="flex items-center pl-3">
          <Input
            type="checkbox"
            className="w-4 h-4 text-[#1F756E] border-gray-300 rounded focus:ring-[#1F756E] focus:ring-2"
            checked={selectAll}
            onChange={handleSelectAllChange}
            id="selectAll"
          />
          <label
            htmlFor="selectAll"
            className="ml-2 text-sm font-medium text-gray-700"
          >
            All
          </label>
        </div>
      ),
      render: (row) => (
        <div className="flex justify-center">
          <Input
            type="checkbox"
            className="w-4 h-4 text-[#1F756E] border-gray-300 rounded focus:ring-[#1F756E] focus:ring-2"
            checked={!!checkedRows[row.id]}
            onChange={() => handleCheckboxChange(row.id)}
          />
        </div>
      ),
    },
    {
      key: "id",
      header: "S.no",
      render: (row) => <div className="text-center">{row.id}</div>,
    },
    {
      key: "name",
      header: "Document Name",
      render: (row) => (
        <button
          className="text-[#1F756E] underline text-left font-medium"
          onClick={() => handleDirectorClick(row)}
        >
          {row.name}
        </button>
      ),
    },
    {
      key: "din",
      header: "Attachments",
      render: (row) => <div>{row.din}</div>,
    },
    {
      key: "presentDesignation",
      header: "Present Designation",
      render: (row) => <div>{row.presentDesignation}</div>,
    },
    {
      key: "pdad",
      header: "Filing Date",
      render: (row) => <div>{row.pdad}</div>,
    },
    {
      key: "oad",
      header: "Type",
      render: (row) => <div>{row.oad}</div>,
    },
    {
      key: "size",
      header: "Size(KB)",
      render: (row) => (
        <div className="flex items-center justify-between">
          <span>{row.size}</span>
          {row.downloadable && (
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-gray-600 hover:bg-gray-200 hover:text-gray-700"
              title="Download"
            >
              <CloudDownload className="h-4 w-4" />
            </Button>
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="max-w-full overflow-hidden">
      <div className="flex items-center mb-4 gap-4">
        <div className="relative flex-grow max-w-md">
          <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
            <Search className="h-4 w-4 text-gray-400" />
          </div>
          <Input
            type="text"
            placeholder="Search Director"
            className="pl-10 pr-4 py-2 rounded-[10px] border border-gray-300"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <Button
          onClick={handleRequestZIP}
          className="bg-white border border-gray-300 text-black hover:bg-gray-50 rounded-[8px] flex items-center gap-2 px-4 py-2"
        >
           <CloudDownload className="h-4 w-4" />
          Request ZIP
        </Button>

        <Button
          onClick={handlePopUpload}
          className="bg-white border border-gray-300 text-black hover:bg-gray-50 rounded-[8px] px-4 py-2"
        >
          Upload
        </Button>
        <UploadModal open={open} onOpenChange={setOpen} />
      </div>

      <div className="mt-4">
        <Tabs
          defaultValue="financialDocuments"
          onValueChange={handleTabChange}
          className="w-full"
        >
          <div className=" rounded-lg overflow-hidden">
            <div className="flex justify-between flex-wrap ">
              <TabsList className="bg-[#D2E3E2] p-0 h-full rounded-b-none rounded-t-[8px]">
                <TabsTrigger
                  value="financialDocuments"
                  className="data-[state=active]:bg-[#1F756E] data-[state=active]:text-white font-[300] data-[state=active]:font-[500] text-[14px] py-2 px-3 rounded-b-none"
                >
                  Financial Documents
                </TabsTrigger>
                <TabsTrigger
                  value="chargeDocuments"
                  className="data-[state=active]:bg-[#1F756E] data-[state=active]:text-white font-[300] data-[state=active]:font-[500] text-[14px] py-2 px-3 rounded-b-none"
                >
                  Charge Documents
                </TabsTrigger>
                <TabsTrigger
                  value="incorporationDocuments"
                  className="data-[state=active]:bg-[#1F756E] data-[state=active]:text-white font-[300] data-[state=active]:font-[500] text-[14px] py-2 px-3 rounded-b-none"
                >
                  Incorporation and Other Documents
                </TabsTrigger>
                <TabsTrigger
                  value="myDocuments"
                  className="data-[state=active]:bg-[#1F756E] data-[state=active]:text-white font-[300] data-[state=active]:font-[500] text-[14px] py-2 px-3 rounded-b-none"
                >
                  My Documents
                </TabsTrigger>
                <TabsTrigger
                  value="scannedDocuments"
                  className="data-[state=active]:bg-[#1F756E] data-[state=active]:text-white font-[300] data-[state=active]:font-[500] text-[14px] py-2 px-3 rounded-b-none"
                >
                  Scanned Documents
                </TabsTrigger>
              </TabsList>
              <div className=" py-[6px] text-[14px] text-gray-600 font-bold">
                Last updated about 4 hours ago
              </div>
            </div>

            <TabsContent value="financialDocuments" className="mt-0 p-0">
              <div className="bg-gray-100 rounded-lg overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-[#D2E3E2]">
                    <tr>
                      {columns.map((column, i) => (
                        <th
                          key={i}
                          scope="col"
                          className={`px-3 py-3 text-left text-sm font-medium text-gray-700 ${
                            i === 0 ? "w-12" : ""
                          }`}
                        >
                          {column.headerRender
                            ? column.headerRender()
                            : column.header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {tasks.map((task:any) => (
                      <tr key={task.id}>
                        {columns.map((column, i) => (
                          <td
                            key={i}
                            className="px-3 py-4 whitespace-nowrap text-sm text-gray-700"
                          >
                            {column.render
                              ? column.render(task)
                              : task[column.key]}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </TabsContent>

            <TabsContent value="chargeDocuments" className="mt-0">
              <div className="p-6 text-center text-gray-500">
                No charge documents available
              </div>
            </TabsContent>

            <TabsContent value="incorporationDocuments" className="mt-0">
              <div className="p-6 text-center text-gray-500">
                No incorporation documents available
              </div>
            </TabsContent>

            <TabsContent value="myDocuments" className="mt-0">
              <div className="p-6 text-center text-gray-500">
                No personal documents available
              </div>
            </TabsContent>

            <TabsContent value="scannedDocuments" className="mt-0">
              <div className="p-6 text-center text-gray-500">
                No scanned documents available
              </div>
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </div>
  );
};

export default ReferenceDoc;
