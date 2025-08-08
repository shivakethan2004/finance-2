interface InvoiceStatusBadgeProps {
  status: string;
}

export function InvoiceStatusBadge({ status }: InvoiceStatusBadgeProps) {
  const statusLower = status.toLowerCase();
  return (
    <span
      className={`capitalize inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
        statusLower === "approved"
          ? "bg-[#256E160D] text-[#256E16]"
          : statusLower === "rejected"
          ? "bg-[#FF00000D] text-red-600"
          : "bg-[#FF770F0D] text-[#FF970F]"
      }`}
    >
      {status}
    </span>
  );
}
