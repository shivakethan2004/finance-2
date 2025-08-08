"use client";

import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/src/components/ui/card";
import { BarChart, LineChart } from "@/src/components/ui/chart";
import { Button } from "@/src/components/ui/button";
import { ArrowRight, Check, X } from "lucide-react";
import { MetricCardSkeleton } from "@/src/components/skeletons/metricCardSkeleton";
import { ChartSkeleton } from "@/src/components/skeletons/chartSkeleton";
import { TableSkeleton } from "@/src/components/skeletons/tableSkeleton";
import { PageHeader } from "@/src/components/layout/pageHeader";
import { MetricCard } from "./_components/metricCard";
import { ChartCard } from "./_components/chartCard";
import { DataTable } from "@/src/components/dataTable";
import {
  companyService,
  CompanyServiceResponse,
} from "@/src/lib/api/companyService";
import Cookies from "js-cookie";

export default function DashboardPage() {
  const [loading, setLoading] = useState(true);
  const [companyData, setCompanyData] =
    useState<CompanyServiceResponse | null>();

  const fetchCompanyDetails = async () => {
    try {
      const companyDetails = await companyService.getCompanyData();
      setCompanyData(companyDetails);
    } catch (err) {
      console.error("Error fetching company data:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCompanyDetails();
  }, []);

  if (companyData) {
    Cookies.set("slug", companyData.slug);
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  const metricsData = [
    {
      title: "Cash in bank",
      value: 32000,
      percentageChange: -2,
      linkHref: "/admin/banking",
    },
    {
      title: "Accounts Receivable",
      value: 25000,
      percentageChange: -2,
      linkHref: "/admin/accounting",
    },
    {
      title: "Accounts payable",
      value: 12000,
      percentageChange: 12,
      linkHref: "/admin/accounting",
    },
  ];

  const expenseData = [
    { name: "G&A", value: 500, color: "#1F756E" },
    { name: "Tech", value: 300, color: "#1F756ECC" },
    { name: "S&M", value: 250, color: "#1F756E99" },
    { name: "Admin", value: 180, color: "#1F756E99" },
  ];

  const budgetData = [
    { name: "Budget", value: 500, color: "#1F756E" },
    { name: "Actual", value: 280, color: "#1F756ECC" },
  ];

  const revenueData = [
    { month: "Jan", revenue: 50 },
    { month: "Feb", revenue: 100 },
    { month: "March", revenue: 221 },
    { month: "June", revenue: 300 },
    { month: "April", revenue: 350 },
    { month: "May", revenue: 150 },
  ];

  const chartConfigs = [
    {
      title: "Expense by nature",
      data: expenseData,
      xAxisDataKey: "name",
      barDataKeys: [{ key: "value", color: "color" }],
      chartType: "bar" as "bar",
    },
    {
      title: "Budget vs Actual",
      data: budgetData,
      xAxisDataKey: "name",
      barDataKeys: [{ key: "value", color: "color" }],
      chartType: "bar" as "bar",
    },
  ];

  const tasks = [
    {
      id: 1,
      task: "Invoice number",
      status: "Pending for approval",
      amount: 5672,
    },
    {
      id: 2,
      task: "Invoice number",
      status: "Pending for approval",
      amount: 5432,
    },
    {
      id: 3,
      task: "Invoice number",
      status: "Pending for approval",
      amount: 5432,
    },
    {
      id: 4,
      task: "Invoice number",
      status: "Pending for approval",
      amount: 5432,
    },
  ];

  const columns = [
    { key: "id", header: "Sr.no" },
    { key: "task", header: "Task" },
    { key: "status", header: "Status" },
    { key: "amount", header: "Total Amount" },
    { key: "actions", header: "Action" },
  ];

  const renderCell = (
    row: { [key: string]: any },
    column: { key: string; header: string }
  ) => {
    if (column.key === "id") {
      return `${row.id}.`;
    }

    if (column.key === "actions") {
      return (
        <div className="flex space-x-2 justify-center items-center">
          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8 bg-[#1F756E33] text-primary hover:bg-[#1f756e60] hover:text-green-700"
          >
            <Check className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8 bg-red-100 text-red-600 hover:bg-red-200 hover:text-red-700"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      );
    }

    return row[column.key];
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Dashboard"
        description="Get a quick snapshot of the most important metrics and updates."
      />

      {loading ? (
        <div className="flex flex-wrap gap-4">
          {[...Array(3)].map((_, index) => (
            <div key={index} className="w-[200px]">
              <MetricCardSkeleton />
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-wrap gap-4">
          {metricsData.map((metric, index) => (
            <div key={index} className="w-[200px]">
              <MetricCard
                title={metric.title}
                value={metric.value}
                percentageChange={metric.percentageChange}
                linkHref={metric.linkHref}
              />
            </div>
          ))}
        </div>
      )}

      {loading ? (
        <div className="grid gap-4 md:grid-cols-2">
          {[...Array(2)].map((_, index) => (
            <ChartSkeleton key={index} />
          ))}
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {chartConfigs.map((chart, index) => (
            <ChartCard
              key={index}
              title={chart.title}
              data={chart.data}
              xAxisDataKey={chart.xAxisDataKey}
              barDataKeys={chart.barDataKeys}
              chartType={chart.chartType}
            />
          ))}
        </div>
      )}

      {loading ? (
        <ChartSkeleton height={250} />
      ) : (
        <Card className="border-2 border-[#00000033] hover:shadow-md transition-shadow duration-200 ease-in-out p-0">
          <CardHeader className="flex flex-row items-center justify-between pb-2 px-6  pt-4">
            <CardTitle className="text-md font-bold">Revenue</CardTitle>
            <Button
              variant="outline"
              size="sm"
              className="h-8 text-sm font-normal"
            >
              Month: Jan - Mar
            </Button>
          </CardHeader>
          <CardContent>
            <LineChart
              data={revenueData}
              height={250}
              xAxisDataKey="month"
              lineDataKeys={[{ key: "revenue", color: "#1F756E" }]}
            />
          </CardContent>
        </Card>
      )}

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold">Today's tasks</h2>
          <Button variant="outline" size="icon">
            <svg
              width="15"
              height="15"
              viewBox="0 0 15 15"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4"
            >
              <path
                d="M1.5 3C1.22386 3 1 3.22386 1 3.5C1 3.77614 1.22386 4 1.5 4H13.5C13.7761 4 14 3.77614 14 3.5C14 3.22386 13.7761 3 13.5 3H1.5ZM1 7.5C1 7.22386 1.22386 7 1.5 7H13.5C13.7761 7 14 7.22386 14 7.5C14 7.77614 13.7761 8 13.5 8H1.5C1.22386 8 1 7.77614 1 7.5ZM1 11.5C1 11.2239 1.22386 11 1.5 11H13.5C13.7761 11 14 11.2239 14 11.5C14 11.7761 13.7761 12 13.5 12H1.5C1.22386 12 1 11.7761 1 11.5Z"
                fill="currentColor"
                fillRule="evenodd"
                clipRule="evenodd"
              ></path>
            </svg>
          </Button>
        </div>

        <DataTable
          columns={columns}
          data={tasks}
          loading={loading}
          skeletonProps={{ columns: 5, rows: 4 }}
          linkColumnKey="task"
          linkBaseUrl="/admin/invoice"
          renderCell={renderCell}
        />
      </div>
    </div>
  );
}
