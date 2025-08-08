"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/src/components/ui/dialog";
import { Button } from "@/src/components/ui/button";
import {
  FileText,
  Calendar,
  Hash,
  CircleDollarSign,
  Building,
  User,
  CloudDownload,
  DollarSign,
  MapPin,
} from "lucide-react";
import { Invoice } from "@/src/lib/api/invoiceService";
import { InvoiceStatusBadge } from "./statusBadge";
import { useState, useEffect } from "react";
import { ScrollArea } from "@/src/components/ui/scroll-area";
import { formatDate } from "@/src/lib/utils";

interface InvoiceDetailDialogProps {
  isOpen: boolean;
  invoice: Invoice | null;
  onClose: () => void;
}

interface DetailItemProps {
  icon?: React.ReactNode;
  label: string;
  value: React.ReactNode;
}

const DetailItem = ({ icon, label, value }: DetailItemProps) => (
  <div className="flex items-start gap-3">
    {icon && <div className="text-primary mt-0.5 shrink-0">{icon}</div>}
    <div className="flex-1">
      <p className="text-sm font-medium text-gray-700">{label}</p>
      <div className="text-sm text-gray-600 mt-0.5">{value}</div>
    </div>
  </div>
);

interface SectionProps {
  title: string;
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

const Section = ({
  title,
  children,
  className = "",
  delay = 0,
}: SectionProps) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, delay);

    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <div
      className={`border border-gray-200 rounded-lg shadow-sm overflow-hidden h-full ${
        isVisible ? "scale-in-center" : "opacity-0"
      } ${className}`}
      style={{ transition: "all 0.5s ease-out" }}
    >
      <div className="bg-gray-50 px-4 py-3 border-b border-gray-200">
        <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wider">
          {title}
        </h3>
      </div>
      <div className="p-4 space-y-4 bg-white">{children}</div>
    </div>
  );
};

export function InvoiceDetailDialog({
  isOpen,
  invoice,
  onClose,
}: InvoiceDetailDialogProps) {
  const formatCurrency = (value: any, currency = "INR") => {
    if (!value) return "-";
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: currency,
      minimumFractionDigits: 2,
    }).format(Number.parseFloat(value));
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl p-0 rounded-lg overflow-hidden max-h-[90vh]">
        {/* Header with gradient background - Fixed position */}
        <DialogHeader className="bg-gradient-to-r from-primary to-primary/50 p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <DialogTitle className="text-2xl font-bold flex items-center">
                <FileText className="mr-2 h-6 w-6" />
                Invoice #{invoice?.invoice_number}
              </DialogTitle>
              <DialogDescription className="text-white/90 mt-1">
                {invoice?.invoice_date && (
                  <span className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />{" "}
                    {formatDate(invoice.invoice_date)}
                  </span>
                )}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        {/* Scrollable content area */}
        {invoice && (
          <ScrollArea className="h-[70vh]">
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 auto-rows-fr">
                {/* Left column */}
                <div className="space-y-6">
                  <div>
                    <Section title="Invoice Information" delay={100}>
                      <DetailItem
                        icon={<Hash className="h-4 w-4" />}
                        label="Invoice Number"
                        value={invoice.invoice_number || "N/A"}
                      />
                      <DetailItem
                        icon={<Calendar className="h-4 w-4" />}
                        label="Invoice Date"
                        value={invoice.invoice_date || "N/A"}
                      />
                      <DetailItem
                        icon={<Hash className="h-4 w-4" />}
                        label="Order Number"
                        value={invoice.order_number || "N/A"}
                      />
                      <DetailItem
                        icon={<CircleDollarSign className="h-4 w-4" />}
                        label="Currency"
                        value={invoice.currency || "N/A"}
                      />
                    </Section>
                  </div>

                  <div>
                    <Section title="Parties" delay={300}>
                      <DetailItem
                        icon={<Building className="h-4 w-4" />}
                        label="Issued By"
                        value={invoice.issued_by || "N/A"}
                      />
                      <DetailItem
                        icon={<MapPin className="h-4 w-4" />}
                        label="Issued By Address"
                        value={invoice.issued_by_address || "N/A"}
                      />
                      <DetailItem
                        icon={<User className="h-4 w-4" />}
                        label="Issued To"
                        value={invoice.issued_to || "N/A"}
                      />
                      <DetailItem
                        icon={<MapPin className="h-4 w-4" />}
                        label="Issued To Address"
                        value={invoice.issued_to_address || "N/A"}
                      />
                    </Section>
                  </div>
                </div>

                {/* Right column */}
                <div className="space-y-6">
                  <div>
                    <Section
                      title="Financial Details"
                      className="bg-white"
                      delay={200}
                    >
                      <div className="space-y-3">
                        <DetailItem
                          icon={<DollarSign className="h-4 w-4" />}
                          label="Gross Amount"
                          value={formatCurrency(invoice.gross_amount)}
                        />
                        <DetailItem
                          icon={<DollarSign className="h-4 w-4" />}
                          label="TDS Amount"
                          value={formatCurrency(invoice.tds)}
                        />
                        <DetailItem
                          icon={<DollarSign className="h-4 w-4" />}
                          label="GST Amount"
                          value={formatCurrency(invoice.gst_amount)}
                        />
                        <DetailItem
                          icon={<DollarSign className="h-4 w-4" />}
                          label="Total Price"
                          value={
                            <div>
                              <span className="font-medium text-gray-700">
                                {formatCurrency(invoice.total_price)}
                              </span>
                            </div>
                          }
                        />
                        <div className="pt-2 mt-2 border-t border-gray-100">
                          <DetailItem
                            icon={<DollarSign className="h-4 w-4" />}
                            label="Net Amount"
                            value={
                              <div className="flex items-end ">
                                <span className="font-semibold text-base text-primary">
                                  {formatCurrency(invoice.net_amount)}
                                </span>
                                <span className="text-[10px] text-blue-500 ml-2 font-semibold tracking-wide text-nowrap">
                                  (Gross Amount + Gst Amount - Tds Amount)
                                </span>
                              </div>
                            }
                          />
                        </div>
                      </div>
                    </Section>
                  </div>

                  <div>
                    <Section title="Service Information" delay={400}>
                      <DetailItem
                        icon={<FileText className="h-4 w-4" />}
                        label="Service Description"
                        value={invoice.service_description || "N/A"}
                      />
                      <DetailItem
                        icon={<FileText className="h-4 w-4" />}
                        label="Item Name"
                        value={invoice.item_name || "N/A"}
                      />
                    </Section>
                  </div>
                </div>
              </div>
            </div>
          </ScrollArea>
        )}
      </DialogContent>
    </Dialog>
  );
}
