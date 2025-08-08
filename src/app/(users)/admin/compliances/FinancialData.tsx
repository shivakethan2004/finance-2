"use client";

import React, { useEffect, useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  ChevronRight,
  ChevronLeft,
  CircleDollarSign,
  Search,
  Plus,
  Minus,
  PlusIcon,
} from "lucide-react";
// import {
//   Accordion,
//   AccordionContent,
//   AccordionItem,
//   AccordionTrigger,
// } from "@/components/ui/accordion";
import { Input } from "@/src/components/ui/input";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/src/components/ui/accordion";
import FinanceService from "@/src/lib/api/FinanceService";

// Types
interface FinancialStatementSection {
  id: string;
  title: string;
  items: Array<{
    id: string;
    label: string;
  }>;
}

interface TableData {
  id: string;
  title: string;
  years: string[];
  referenceDate?: string;
  formDetails?: {
    title: string;
    documents: string[];
  }[];
  expanded?: boolean;
}

interface BalanceSheetData {
  category: string;
  items: Array<{
    label: string;
    values: string[];
  }>;
}

// Sample data
const contentSections: FinancialStatementSection[] = [
  {
    id: "1",
    title: "Financial Statements - Standalone",
    items: [
      { id: "1-a", label: "Balance Sheet" },
      { id: "1-b", label: "Profit & Loss" },
      { id: "1-c", label: "Profit & Loss" },
      { id: "1-d", label: "Cash Flow" },
      { id: "1-e", label: "Ratios" },
    ],
  },
  {
    id: "2",
    title: "Financial Statements - Consolidated",
    items: [
      { id: "2-a", label: "Balance Sheet" },
      { id: "2-b", label: "Profit & Loss" },
      { id: "2-c", label: "Profit & Loss" },
      { id: "2-d", label: "Cash Flow" },
      { id: "2-e", label: "Ratios" },
    ],
  },
  {
    id: "3",
    title: "Auditor(s)",
    items: [{ id: "3-a", label: "Auditor Information" }],
  },
];

const balanceSheetData: TableData[] = [
  {
    id: "bs-1",
    title: "Balance Sheet - AOC-4 (₹ Core)",
    years: [
      "31 March, 2021",
      "31 March, 2022",
      "31 March, 2023",
      "31 March, 2024",
    ],
    referenceDate: "As per balance sheet stated on",
    expanded: true,
    formDetails: [
      {
        title: "Form AOC-4(ORRL)-20102023-1gcnc",
        documents: [
          "AOC-1-1.pdf",
          "Actual-report-of-proxy-and-declance.pdf",
          "Borex-Gecks-Standaloons.xml",
        ],
      },
      {
        title: "Form AOC-4(ORRL)-20102023-1gcnc",
        documents: [
          "AOC-1-1.pdf",
          "Actual-report-of-proxy-and-declance.pdf",
          "Borex-Gecks-Standaloons.xml",
        ],
      },
      {
        title: "Form AOC-4(ORRL)-20102023-1gcnc",
        documents: [
          "AOC-1-1.pdf",
          "Actual-report-of-proxy-and-declance.pdf",
          "Borex-Gecks-Standaloons.xml",
        ],
      },
      {
        title: "Form AOC-4(ORRL)-20102023-1gcnc",
        documents: [
          "AOC-1-1.pdf",
          "Actual-report-of-proxy-and-declance.pdf",
          "Borex-Gecks-Standaloons.xml",
        ],
      },
    ],
  },
  {
    id: "bs-2",
    title: "Balance Sheet - AOC-4 (₹ Core)",
    years: [
      "31 March, 2021",
      "31 March, 2022",
      "31 March, 2023",
      "31 March, 2024",
    ],
  },
  {
    id: "bs-3",
    title: "Balance Sheet - AOC-4 (₹ Core)",
    years: [
      "31 March, 2021",
      "31 March, 2022",
      "31 March, 2023",
      "31 March, 2024",
    ],
  },
  {
    id: "bs-4",
    title: "Balance Sheet - AOC-4 (₹ Core)",
    years: [
      "31 March, 2021",
      "31 March, 2022",
      "31 March, 2023",
      "31 March, 2024",
    ],
  },
];

const equityData: BalanceSheetData = {
  category: "Equity and Liabilities",
  items: [
    {
      label: "Share Capital",
      values: ["6.78", "6.78", "6.78", "6.78"],
    },
    {
      label: "Reserves and surplus",
      values: ["10,262.36", "10,262.36", "10,262.36", "10,262.36"],
    },
    {
      label: "Other Equity",
      values: ["0.00", "0.00", "0.00", "0.00"],
    },
    {
      label: "Total Equity",
      values: ["10,268.16", "10,268.16", "10,268.16", "10,268.16"],
    },
  ],
};
const Non_Current_Liabilities: BalanceSheetData = {
  category: "Equity and Liabilities",
  items: [
    {
      label: "Long Term Borrowings",
      values: ["6.78", "6.78", "6.78", "6.78"],
    },
    {
      label: "Net Deferred Tax Liabilities",
      values: ["10,262.36", "10,262.36", "10,262.36", "10,262.36"],
    },
    {
      label: "Other Non-Current Liabilities",
      values: ["0.00", "0.00", "0.00", "0.00"],
    },
    {
      label: "Long Term Provisions",
      values: ["10,268.16", "10,268.16", "10,268.16", "10,268.16"],
    },
    {
      label: "Total Non-Current Liabilities",
      values: ["10,268.16", "10,268.16", "10,268.16", "10,268.16"],
    },
  ],
};
const Current_Liabilities: BalanceSheetData = {
  category: "Equity and Liabilities",
  items: [
    {
      label: "Short Term Borrowings",
      values: ["6.78", "6.78", "6.78", "6.78"],
    },
    {
      label: "Trade Payables",
      values: ["10,262.36", "10,262.36", "10,262.36", "10,262.36"],
    },
    {
      label: "Other Current Liabilities",
      values: ["0.00", "0.00", "0.00", "0.00"],
    },
    {
      label: "Short Term Provisions",
      values: ["10,268.16", "10,268.16", "10,268.16", "10,268.16"],
    },
    {
      label: "Total Current Liabilities",
      values: ["10,268.16", "10,268.16", "10,268.16", "10,268.16"],
    },
    {
      label: "Total Equity and Liabilities",
      values: ["10,268.16", "10,268.16", "10,268.16", "10,268.16"],
    },
  ],
};


const Net_Fixed_Assets: BalanceSheetData = {
  category: "Assets",
  items: [
    {
      label: "Tangible Assets",
      values: ["1,337.96", "1,608.15", "1,748.30", "2,120.47"]
    },
    {
      label: "Intangible Assets",
      values: ["9.35", "6.93", "5.10", "2.43"]
    },
    {
      label: "Total Net Fixed Assets",
      values: ["1,347.31", "1,615.08", "1,753.40", "2,122.90"]
    },
    {
      label: "Capital Work-in-progress",
      values: ["282.21", "162.29", "326.25", "425.76"]
    }
  ]
};

const Other_Non_Current_Assets: BalanceSheetData = {
  category: "Assets",
  items: [
    {
      label: "Non-current Investments",
      values: ["610.07", "1,026.91", "1,630.72", "5,369.84"]
    },
    {
      label: "Net Deferred Tax Assets",
      values: ["-", "-", "101.45", "15.32"]
    },
    {
      label: "Long Term Loans and Advances",
      values: ["128.85", "111.89", "168.79", "34.66"]
    },
    {
      label: "Other Non-current Assets",
      values: ["641.07", "557.55", "70.36", "19.70"]
    },
    {
      label: "Total Other Non-current Assets",
      values: ["1,379.99", "1,696.35", "1,971.32", "5,439.52"]
    }
  ]
};

const Current_Assets: BalanceSheetData = {
  category: "Assets",
  items: [
    {
      label: "Current Investments",
      values: ["0.00", "0.00", "0.00", "6.64"]
    },
    {
      label: "Inventories",
      values: ["1,456.33", "1,982.73", "1,826.23", "2,127.23"]
    },
    {
      label: "Trade Receivables",
      values: ["1,988.88", "1,867.14", "1,713.52", "2,024.17"]
    },
    {
      label: "Cash and Bank Balances",
      values: ["39.10", "59.41", "82.12", "107.93"]
    },
    {
      label: "Short Term Loans and Advances",
      values: ["166.61", "211.40", "547.96", "815.40"]
    },
    {
      label: "Other Current Assets",
      values: ["207.59", "188.89", "225.88", "327.74"]
    },
    {
      label: "Total Current Assets",
      values: ["3,858.51", "4,309.57", "4,395.71", "5,409.11"]
    },
    {
      label: "Total Assets",
      values: ["6,868.02", "7,783.29", "8,446.68", "13,397.29"]
    }
  ]
};

// Components
const ContentsList: React.FC<{ sections: FinancialStatementSection[] }> = ({
  sections,
}) => {
  return (
    <div className="block">
      <h2 className="font-medium mb-4">Contents</h2>
      <div className="p-6 bg-white rounded-lg border border-gray-200 text-[#5F5F5F]">
        <ol className="list-decimal pl-5 space-y-1">
          {sections.map((section) => (
            <li key={section.id} className="mb-2">
              {section.title}
              <ol className="list-[lower-alpha] pl-5 mt-1">
                {section.items.map((item) => (
                  <li key={item.id} className="mb-1">
                    {item.label}
                  </li>
                ))}
              </ol>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
};

const ExpandedRow: React.FC<{ data: TableData }> = ({ data }) => {
  if (!data.referenceDate || !data.formDetails) return null;

  return (
    <>
      <div className="grid grid-cols-5 bg-[#1F756E14] text-sm">
        <div className="p-2">{data.referenceDate}</div>
        {data.years.map((year, idx) => (
          <div key={idx} className="p-2 text-start font-semibold">
            {data.formDetails?.[idx]?.title || year}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-5 text-sm">
        <div className="p-2 font-medium">Reference Document(s)</div>
        {data.formDetails.map((form, idx) => (
          <div key={idx} className="p-2">
            <ul className="list-disc pl-5 mt-1 space-y-1">
              {form.documents.map((doc, docIdx) => (
                <li key={docIdx} className="text-xs">
                  {doc}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="bg-[#1F756E14] p-2 text-sm font-medium underline">
        VIEW TRENDS
      </div>
      <div className="bg-[#1F756E33] p-2 text-sm font-medium border-b border-gray-200">
        {equityData.category}
      </div>
      <div className="text-sm font-semibold py-2">Equity</div>
      {equityData.items.map((item, idx) => (
        <div key={idx} className="grid grid-cols-5 bg-white text-sm border-b">
          <div
            className={`p-2 pl-4 ${
              item.label === "Total Equity" ? "font-semibold" : ""
            }`}
          >
            {item.label}
          </div>
          {item.values.map((value, valIdx) => (
            <div
              key={valIdx}
              className={`p-2 text-right ${
                item.label === "Total Equity" ? "font-semibold" : ""
              }`}
            >
              {value}
            </div>
          ))}
        </div>
      ))}
      <div className="text-sm font-semibold py-2 border-b border-gray-200">
        Liabilities
      </div>
      <div className="text-sm font-semibold py-2">Non-current-Liabilities</div>
      {Non_Current_Liabilities.items.map((item, idx) => (
        <div key={idx} className="grid grid-cols-5 bg-white text-sm border-b">
          <div
            className={`p-2 pl-4 ${
              item.label === "Total Non-Current Liabilities"
                ? "font-semibold"
                : ""
            }`}
          >
            {item.label}
          </div>
          {item.values.map((value, valIdx) => (
            <div
              key={valIdx}
              className={`p-2 text-right ${
                item.label === "Total Non-Current Liabilities"
                  ? "font-semibold"
                  : ""
              }`}
            >
              {value}
            </div>
          ))}
        </div>
      ))}
      <div className="text-sm font-semibold py-2">Current-Liabilities</div>
      {Current_Liabilities.items.map((item, idx) => (
        <div key={idx} className="grid grid-cols-5 bg-white text-sm border-b">
          <div
            className={`p-2 pl-4 ${
              [
                "Total Current Liabilities",
                "Total Equity and Liabilities",
              ].includes(item.label)
                ? "font-semibold"
                : ""
            }`}
          >
            {item.label}
          </div>
          {item.values.map((value, valIdx) => (
            <div
              key={valIdx}
              className={`p-2 text-right ${
                [
                  "Total Current Liabilities",
                  "Total Equity and Liabilities",
                ].includes(item.label)
                  ? "font-semibold"
                  : ""
              }`}
            >
              {value}
            </div>
          ))}
        </div>
      ))}
       <div className="bg-[#1F756E33] p-2 text-sm font-medium border-b border-gray-200">
        Assets
      </div>
      <div className="text-sm font-semibold py-2 border-b border-gray-200">
      Net Fixed Assets
      </div>
      {Net_Fixed_Assets.items.map((item, idx) => (
        <div key={idx} className="grid grid-cols-5 bg-white text-sm border-b">
          <div
            className={`p-2 pl-4 ${
              [
                "Total Net Fixed Assets",
                "Total Equity and Liabilities",
              ].includes(item.label)
                ? "font-semibold"
                : ""
            }`}
          >
            {item.label}
          </div>
          {item.values.map((value, valIdx) => (
            <div
              key={valIdx}
              className={`p-2 text-right ${
                [
                  "Total Net Fixed Assets",
                  "Total Equity and Liabilities",
                ].includes(item.label)
                  ? "font-semibold"
                  : ""
              }`}
            >
              {value}
            </div>
          ))}
        </div>
      ))}
       <div className="text-sm font-semibold py-2 border-b border-gray-200">
      Other Non-Current Assets
      </div>
      {Other_Non_Current_Assets.items.map((item, idx) => (
        <div key={idx} className="grid grid-cols-5 bg-white text-sm border-b">
          <div
            className={`p-2 pl-4 ${
              [
                "Total Other Non-current Assets",
                "Total Equity and Liabilities",
              ].includes(item.label)
                ? "font-semibold"
                : ""
            }`}
          >
            {item.label}
          </div>
          {item.values.map((value, valIdx) => (
            <div
              key={valIdx}
              className={`p-2 text-right ${
                [
                  "Total Other Non-current Assets",
                  "Total Equity and Liabilities",
                ].includes(item.label)
                  ? "font-semibold"
                  : ""
              }`}
            >
              {value}
            </div>
          ))}
        </div>
      ))}
       <div className="text-sm font-semibold py-2 border-b border-gray-200">
      Current Assets
        </div>
      {Current_Assets.items.map((item, idx) => (
        <div key={idx} className="grid grid-cols-5 bg-white text-sm border-b">
          <div
            className={`p-2 pl-4 ${
              [
                "Total Current Assets",
                "Total Equity and Liabilities",
              ].includes(item.label)
                ? "font-semibold"
                : ""
            }`}
          >
            {item.label}
          </div>
          {item.values.map((value, valIdx) => (
            <div
              key={valIdx}
              className={`p-2 text-right ${
                [
                  "Total Current Assets",
                  "Total Equity and Liabilities",
                ].includes(item.label)
                  ? "font-semibold"
                  : ""
              }`}
            >
              {value}
            </div>
          ))}
           
        </div>
      ))}

    </>
  );
};

const TableRow: React.FC<{ data: TableData }> = ({ data }) => {
  const [isExpanded, setIsExpanded] = useState(data.expanded || false);

  return (
    <div className="mt-3">
      <div className={`flex items-center justify-between p-2 bg-[#1F756E33]`}>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center justify-center h-6 w-6 bg-white border text-black"
        >
          {isExpanded ? <Minus size={18} /> : <Plus size={18} />}
        </button>
        <div className="flex-1 p-2 text-sm font-medium">{data.title}</div>
        <div className="flex">
          <button className="flex items-center justify-center h-8 w-8 text-gray-500">
            <ChevronLeft size={18} />
          </button>
          <button className="flex items-center justify-center h-8 w-8 text-gray-500">
            <ChevronRight size={18} />
          </button>
        </div>
        <div className="grid grid-cols-4 flex-grow">
          {data.years.map((year, index) => (
            <div key={index} className="p-2 text-center text-sm">
              {year}
            </div>
          ))}
        </div>
      </div>
      {isExpanded && (
        <div className="text-sm">
          <ExpandedRow data={data} />
        </div>
      )}
    </div>
  );
};

const FinancialAccordion: React.FC<{
  title: string;
  children: React.ReactNode;
  value: string;
  isOpen: boolean;
  onOpenChange: (value: string) => void;
}> = ({ title, children, value, isOpen, onOpenChange }) => {
  return (
    <AccordionItem
      value={value}
      className="mb-4 bg-white overflow-hidden border-0"
    >
      <AccordionTrigger
        className="py-3 hover:no-underline"
        onClick={() => onOpenChange(isOpen ? "" : value)}
      >
        <div className="flex items-center space-x-2">
          <div className="flex items-center justify-center h-8 w-8 border-[1.4px] border-[#00000033] bg-white rounded-md">
            {isOpen ? <Minus size={18} /> : <Plus size={18} />}
          </div>
          <h3 className="text-sm font-bold">{title}</h3>
        </div>
      </AccordionTrigger>
      <AccordionContent className="px-0 pt-0">{children}</AccordionContent>
    </AccordionItem>
  );
};

// Main component
const FinancialData: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [accordionValue, setAccordionValue] = useState("standalone");

  const fetchFinancialData = async () => {
    try {
      const cin = "U28993MH1932PLC001828";
      const financials = await FinanceService.getCompanyComprehensiveDetails(
        cin
      );
      console.log("Mapped Financials:", financials);
    } catch (error) {
      console.error("Error fetching financials:", error);
    }
  };
  useEffect(() => {
    fetchFinancialData();
  }, []);
  return (
    <div className="mx-auto">
      <div className="relative w-1/3 mb-6">
        <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
          <Search className="h-4 w-4 text-gray-400" />
        </div>
        <Input
          type="text"
          placeholder="Search..."
          className="pl-10 pr-4 py-2 rounded-lg"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="flex items-center gap-3 mb-6">
        <h1 className="text-xl font-semibold flex items-center gap-2">
          Financial Data <span className="text-[#1F756E] text-xl">₹</span>
        </h1>
        <div className="relative">
          <select className="border border-gray-300 rounded-md py-1 px-3 pr-8 appearance-none bg-white text-sm">
            <option>Crore</option>
            <option>Lakhs</option>
            <option>Millions</option>
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2">
            <ChevronDown size={16} className="text-gray-500" />
          </div>
        </div>
      </div>

      <ContentsList sections={contentSections} />

      <div className="mt-8">
        <Accordion
          type="single"
          collapsible
          value={accordionValue}
          className="w-full "
        >
          <FinancialAccordion
            title="Detail Financial Statements – Standalone (FY 2014 through 2024)"
            value="standalone"
            isOpen={accordionValue === "standalone"}
            onOpenChange={setAccordionValue}
          >
            {balanceSheetData.map((data) => (
              <TableRow key={data.id} data={data} />
            ))}
          </FinancialAccordion>

          <FinancialAccordion
            title="Detail Financial Statements – Consolidated (FY 2014 through 2024)"
            value="consolidated"
            isOpen={accordionValue === "consolidated"}
            onOpenChange={setAccordionValue}
          >
            {balanceSheetData.map((data) => (
              <TableRow key={`consolidated-${data.id}`} data={data} />
            ))}
          </FinancialAccordion>

          <FinancialAccordion
            title="Auditor(s)"
            value="auditors"
            isOpen={accordionValue === "auditors"}
            onOpenChange={setAccordionValue}
          >
            <div className="p-4 text-center text-gray-500 text-sm">
              Auditor information would appear here
            </div>
          </FinancialAccordion>
        </Accordion>
      </div>
    </div>
  );
};

export default FinancialData;
