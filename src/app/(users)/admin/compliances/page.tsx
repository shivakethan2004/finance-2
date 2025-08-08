"use client";
import React, { useEffect, useState } from "react";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/src/components/ui/tabs";
import { PageHeader } from "@/src/components/layout/pageHeader";
import { DataTable } from "@/src/components/dataTable";
import Director from "./Director";
import FinancialData from "./FinancialData";
import ReferenceDoc from "./ReferenceDoc";

const Breadcrumbs = ({ items }: { items: React.ReactNode[] }) => {
  return (
    <div className="flex items-center space-x-2 text-[18px] text-[#A5A5A5] mb-4">
      {items.map((item, index: number) => (
        <React.Fragment key={index}>
          {index > 0 && <span className="text-gray-400 mx-1">›</span>}
          <span
            className={
              index === items.length - 1 ? "font-[600] text-black/70" : ""
            }
          >
            {item}
          </span>
        </React.Fragment>
      ))}
    </div>
  );
};

interface InfoCardProps {
  title: React.ReactNode;
  value: React.ReactNode;
  className?: string;
}

const InfoCard = ({ title, value, className = "" }: InfoCardProps) => {
  return (
    <div className="bg-white rounded-[12px] border-[1.4px] border-black/20 p-4 flex flex-col justify-between">
      <div className="text-[16px] font-[500] text-black/70">{title}</div>
      <div className={`${className}`}>{value}</div>
    </div>
  );
};

interface CompanyDetailsSectionProps {
  title: React.ReactNode;
  children: React.ReactNode;
}

const CompanyDetailsSection = ({
  title,
  children,
}: CompanyDetailsSectionProps) => {
  return (
    <div className="mb-6">
      <h3 className="text-[16px] font-[700] mb-3">{title}</h3>
      <p className="text-[12px] text-[#5F5F5F]">{children}</p>
    </div>
  );
};

const Compliances = () => {
  const [activeTab, setActiveTab] = useState("about");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);
  const handleTabChange = (value: React.SetStateAction<string>) => {
    setActiveTab(value);
  };

  const breadcrumbItems =
    activeTab === "about"
      ? ["Compliances", "About Company"]
      : activeTab === "director"
      ? ["Compliances", "List of Directors"]
      : activeTab === "financial"
      ? ["Compliances", "Financial Data"]
      : ["Compliances", "Reference Documents"];

  const columns = [
    { key: "id", header: "Sr.no" },
    { key: "industry", header: "Industry" },
    { key: "category", header: "Category" },
  ];

  const tasks = [
    {
      id: 1,
      industry: "Agro",
      category: "Animal Feeds",
    },
    {
      id: 2,
      industry: "Agro",
      category: "Animal Feeds",
    },
    {
      id: 3,
      industry: "Agro",
      category: "Animal Feeds",
    },
    {
      id: 4,
      industry: "Agro",
      category: "Animal Feeds",
    },
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header */}
      <header className="flex justify-between items-center">
        <Breadcrumbs items={breadcrumbItems} />
        <PageHeader title="" description="" />
      </header>

      {/* Main Content */}
      <main className="mx-auto">
        <Tabs defaultValue="about" onValueChange={handleTabChange}>
          <TabsList className="mb-6 border border-black/20 bg-transparent p-0 h-full">
            <TabsTrigger
              value="about"
              className="data-[state=active]:bg-[#1F756E] data-[state=active]:text-white font-[300] data-[state=active]:font-[500] py-2 px-3"
            >
              About Company
            </TabsTrigger>
            <TabsTrigger
              value="director"
              className="data-[state=active]:bg-[#1F756E] data-[state=active]:text-white font-[300] data-[state=active]:font-[500] py-2 px-3"
            >
              Director
            </TabsTrigger>
            <TabsTrigger
              value="financial"
              className="data-[state=active]:bg-[#1F756E] data-[state=active]:text-white font-[300] data-[state=active]:font-[500] py-2 px-3"
            >
              Financial Data
            </TabsTrigger>
            <TabsTrigger
              value="reference"
              className="data-[state=active]:bg-[#1F756E] data-[state=active]:text-white font-[300] data-[state=active]:font-[500] py-2 px-3"
            >
              Reference Documents
            </TabsTrigger>
          </TabsList>

          <TabsContent value="about" className="space-y-6">
            {/* Key Metrics Cards */}
            <div className="flex gap-4">
              <InfoCard
                title="Authorize Capital:"
                value="20.00 cr."
                className="text-[28px] font-[700]"
              />
              <InfoCard
                title="Paid Up Capital:"
                value="20.00 cr."
                className="text-[28px] font-[700]"
              />
              <InfoCard
                title="Sum of Charges:"
                value="20.00 cr."
                className="text-[28px] font-[700] text-[#1F756E]"
              />
              <InfoCard
                title="Company Status:"
                value={
                  <span className="text-[15px] font-[500] text-[#1F756E]">
                    Active
                  </span>
                }
              />
              <InfoCard
                title="Active Compliance"
                value={
                  <span className="text-[15px] font-[500] text-[#1F756E]">
                    Active Compliance
                  </span>
                }
              />
            </div>

            {/* Company Details */}
            <div className="bg-white rounded-[12px] border-[1.4px] border-black/20 p-5 mt-6 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-12">
              <CompanyDetailsSection title="About the Corporate">
                Gudhvi and Boyce Manufacturing Company Limited (GBMCL), as per
                its credit rating report, is engaged in diverse business
                segments spanning bottle manufacturing, agriculture (feed
                machinery), consumer products (process plant and equipment),
                petrochemicals, security equipment, animal feed, real estate
                development, and oil palm plantation industries. The company's
                structure includes subsidiary companies designed to enhance the
                company's flexibility for any future corporate action, such as
                an Initial Public Offering (IPO) public listing or an individual
                division, or a subsidiary corporate listing, or an individual
                division, or a subsidiary business divisions, offering consumer,
                office, and industrial products and services across India and
                the globe. GBMCL's main production facility is located in Mumbai
                (Maharashtra), with additional plants in Ahmednagar and
                Shirdeswadi (near Pune, Maharashtra), Mohali (Punjab),
                Bhayanpunji (near Haridwar (Uttarakhand), Dahej (Gujarat), and
                Chennai (Tamil Nadu).
              </CompanyDetailsSection>

              <div className="block col-span-2">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <CompanyDetailsSection title="Registered Address">
                    <p className="">
                      Pitjohja Naga, Vikhroli,
                      <br />
                      Mumbai - 400079,
                      <br />
                      Maharashtra
                    </p>
                  </CompanyDetailsSection>

                  <CompanyDetailsSection title="Email">
                    <p className="">
                      <a href="mailto:hq@gbmcl.com" className="underline">
                        hq@gbmcl.com
                      </a>
                      <br />
                      <a href="mailto:info@gbmcl.com" className="underline">
                        info@gbmcl.com
                      </a>
                      <br />
                      <a href="mailto:cs@gbmclgroup.com" className="underline">
                        cs@gbmclgroup.com
                      </a>
                    </p>
                    <a href="#" className="text-[#1F756E]">
                      more...
                    </a>
                  </CompanyDetailsSection>

                  <CompanyDetailsSection title="Phone Number">
                    <p className="">
                      <a href="tel:+91-22-67061008" className="underline">
                        +91-22-67061008
                      </a>
                      <br />
                      <a href="tel:+91-22-67061000" className="underline">
                        +91-22-67061000
                      </a>
                      <br />
                      <a href="tel:+91-22-67061023" className="underline">
                        +91-22-67061023
                      </a>
                    </p>
                    <a href="#" className="text-[#1F756E]">
                      more...
                    </a>
                  </CompanyDetailsSection>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
                  <CompanyDetailsSection title="Business Address">
                    <p className="">
                      Pitjohja Naga, Vikhroli,
                      <br />
                      Mumbai - 400079,
                      <br />
                      Maharashtra
                    </p>
                  </CompanyDetailsSection>

                  <CompanyDetailsSection title="Type of Entity">
                    <p className="">
                      Public Limited Indian
                      <br />
                      Non-Government
                      <br />
                      Company
                    </p>
                  </CompanyDetailsSection>

                  <CompanyDetailsSection title="Date of Incorporation:">
                    <p className="">17 Mar, 2025</p>
                  </CompanyDetailsSection>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
                  <CompanyDetailsSection title="Website">
                    <a
                      href="https://www.gbmclenterprises.com/"
                      className="hover:underline"
                    >
                      https://www.gbmclenterprises.com/
                    </a>
                  </CompanyDetailsSection>

                  <CompanyDetailsSection title="Listing Status">
                    <p className="">Unlisted</p>
                  </CompanyDetailsSection>

                  <CompanyDetailsSection title="Date of Last AGM:">
                    <p className="">12 Mar, 2025</p>
                  </CompanyDetailsSection>
                </div>
              </div>
            </div>

            <h3 className="text-[16px] font-[700] uppercase">
              BROAD INDUSTRY CATEGORY
            </h3>

            <DataTable
              columns={columns}
              data={tasks}
              loading={loading}
              skeletonProps={{ columns: 6, rows: 4 }}
              linkColumnKey="task"
              linkBaseUrl="/admin/invoice"
            />
          </TabsContent>

          <TabsContent value="director">
            <Director />
          </TabsContent>

          <TabsContent value="financial">
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h2 className="text-xl font-bold mb-4">Financial Data</h2>
              <p className="text-gray-500">
                Financial information would appear here.
              </p>
            </div>
          </TabsContent>

          <TabsContent value="financial">
            <FinancialData />
          </TabsContent>

          <TabsContent value="reference">
            <ReferenceDoc />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default Compliances;
