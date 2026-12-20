import { forwardRef } from "react";
import { format } from "date-fns";
import type { Invoice } from "@shared/schema";

// Helper: convert numbers to words (INR-friendly)
function numberToWords(amount: number): string {
  const ones = [
    "",
    "One",
    "Two",
    "Three",
    "Four",
    "Five",
    "Six",
    "Seven",
    "Eight",
    "Nine",
    "Ten",
    "Eleven",
    "Twelve",
    "Thirteen",
    "Fourteen",
    "Fifteen",
    "Sixteen",
    "Seventeen",
    "Eighteen",
    "Nineteen",
  ];
  const tens = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];

  function twoDigits(n: number) {
    if (n < 20) return ones[n];
    const t = Math.floor(n / 10);
    const o = n % 10;
    return `${tens[t]}${o ? " " + ones[o] : ""}`.trim();
  }

  function threeDigits(n: number) {
    const h = Math.floor(n / 100);
    const rem = n % 100;
    let str = "";
    if (h) str += `${ones[h]} Hundred`;
    if (rem) str += (str ? " " : "") + twoDigits(rem);
    return str.trim();
  }

  function inWords(n: number) {
    if (n === 0) return "Zero";
    const parts: string[] = [];
    const crore = Math.floor(n / 10000000);
    if (crore) {
      parts.push(`${inWords(crore)} Crore`);
      n = n % 10000000;
    }
    const lakh = Math.floor(n / 100000);
    if (lakh) {
      parts.push(`${inWords(lakh)} Lakh`);
      n = n % 100000;
    }
    const thousand = Math.floor(n / 1000);
    if (thousand) {
      parts.push(`${inWords(thousand)} Thousand`);
      n = n % 1000;
    }
    if (n) {
      parts.push(threeDigits(n));
    }
    return parts.join(" ").trim();
  }

  const rupees = Math.floor(Math.abs(amount));
  const paise = Math.round((Math.abs(amount) - rupees) * 100);

  let result = "";
  if (rupees > 0) result += `${inWords(rupees)} Rupees`;
  if (paise > 0) result += `${result ? " and " : ""}${inWords(paise)} Paise`;
  if (!result) result = "Zero Rupees";
  result += " Only";
  // Preserve negative sign if needed
  return amount < 0 ? `Minus ${result}` : result;
}
interface InvoicePrintProps {
  invoice: Invoice;
}

export const InvoicePrint = forwardRef<HTMLDivElement, InvoicePrintProps>(
  ({ invoice }, ref) => {
    const amountInWords = numberToWords(invoice.total || 0);
    return (
      <div
        ref={ref}
        className="invoice-print mx-auto w-full max-w-4xl bg-white p-4 text-slate-900 sm:p-5"
      >
        <style type="text/css" media="print">
          {`
            @media print {
              body {
                -webkit-print-color-adjust: exact;
                print-color-adjust: exact;
              }
              @page { size: A4 portrait; margin: 8mm; }
              .invoice-print {
                box-sizing: border-box;
                width: 100% !important;
                max-width: none !important;
                padding: 0 !important;
              }
              .invoice-content > * + * { margin-top: 6px !important; }
              .invoice-table { table-layout: fixed; }
              .invoice-table th, .invoice-table td { padding: 3px 4px !important; }
              .invoice-table tr { break-inside: avoid; page-break-inside: avoid; }
              .invoice-print img { display: block !important; visibility: visible !important; }
              .invoice-stamp { opacity: 1 !important; print-color-adjust: exact; -webkit-print-color-adjust: exact; }
            }
          `}
        </style>

        <div className="invoice-content space-y-3">
          {/* Header with Medical Info and Invoice Details */}
          <div className="grid grid-cols-2 gap-4 border-b-2 border-blue-900 pb-3">
            {/* Left Side - Medical Information */}
            <div className="border-r-2 border-blue-200 pr-4">
              <p className="mb-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-blue-700">
                Medical & General Stores
              </p>
              <h2 className="mb-2 text-xl font-bold text-blue-950">
                Bafana Medical & General Stores
              </h2>
              <div className="space-y-1 text-xs">
                <div>
                  <p className="text-slate-600">
                    359, A/P- Dabhadi, Dist:- Nashik, Maharashtra - 423203
                  </p>
                </div>
                <div>
                  {/* <p className="font-semibold">Mobile:</p> */}
                  <p className="text-slate-600">+91 9923454313</p>
                </div>
              </div>
            </div>

            {/* Right Side - Invoice Details */}
            <div className="space-y-2 rounded-md bg-blue-50 p-3">
              <div className="space-y-1">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-blue-800">
                    Invoice Number
                  </p>
                  <p className="text-base font-extrabold text-blue-950">
                    {invoice.invoiceNumber}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-blue-800">
                    Invoice Date
                  </p>
                  <p className="text-sm font-semibold text-slate-800">
                    {format(new Date(invoice.date), "dd MMM yyyy")}
                  </p>
                </div>
                <div>
                  <div className="space-y-0.5 text-[9px]">
                    <p>
                      <span className="font-semibold">License No.:</span>{" "}
                      NK20/241784 NK21/241786
                    </p>
                    <p>
                      <span className="font-semibold">HOM LIC NO.:</span>{" "}
                      20C/241785
                    </p>
                    <p>
                      <span className="font-semibold">GSTIN:</span>{" "}
                      27AGVPB3069R1ZJ
                    </p>
                    <p>
                      <span className="font-semibold">FOOD LIC NO.:</span>{" "}
                      21517133000053
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Patient and Doctor Info */}
          <div className="grid grid-cols-2 gap-4 rounded-md border border-blue-100 p-3">
            <div>
              <h3 className="mb-1 text-[9px] font-bold uppercase tracking-wide text-blue-800">
                Patient Name
              </h3>
              <div className="space-y-0.5 text-xs">
                <p className="font-semibold">{invoice.clientName}</p>
                <p className="text-slate-600">{invoice.clientAddress}</p>
              </div>
            </div>
            <div>
              <h3 className="mb-1 text-[9px] font-bold uppercase tracking-wide text-blue-800">
                Doctor Name
              </h3>
              <div className="space-y-0.5 text-xs">
                <p className="font-semibold">Dr. {invoice.doctorName}</p>
                <p className="text-slate-600">{invoice.doctorSpecialization}</p>
              </div>
            </div>
          </div>

          {/* Items Table */}
          <div>
            {/* <h3 className="text-sm font-semibold text-gray-600 uppercase mb-3">
              Prescribed Medicines
            </h3> */}
            <table className="invoice-table w-full border-collapse text-[10px] leading-tight">
              <thead>
                <tr className="border-b-2 border-blue-900 bg-blue-900 text-white">
                  <th className="py-1 text-center font-semibold">
                    Category
                  </th>
                  <th className="py-1 text-left font-semibold">
                    Product Name
                  </th>
                  <th className="py-1 text-center font-semibold">
                    Manufacturer
                  </th>
                  <th className="py-1 text-center font-semibold">
                    Batch No.
                  </th>
                  <th className="py-1 text-center font-semibold">
                    Exp.
                  </th>
                  <th className="py-1 text-right font-semibold">Qty</th>
                  <th className="py-1 text-right font-semibold">
                    Rate
                  </th>
                  <th className="py-1 text-right font-semibold">
                    Total
                  </th>
                </tr>
              </thead>
              <tbody>
                {invoice.items.map((item: any, index) => (
                  <tr key={index} className={index % 2 === 0 ? "border-b border-slate-200 bg-blue-50/40" : "border-b border-slate-200"}>
                    <td className="py-1 text-center">
                      {item.category}
                    </td>
                    <td className="py-1 font-medium">{item.medicineName}</td>
                    <td className="py-1 text-center">
                      {item.manufacturer || "-"}
                    </td>
                    <td className="py-1 text-center font-mono">
                      {item.batchNo || "-"}
                    </td>
                    <td className="py-1 text-center font-mono">
                      {item.expiry || "-"}
                    </td>
                    <td className="py-1 text-center">
                      {item.quantity}
                    </td>
                    <td className="py-1 text-right font-mono">
                      ₹{item.price.toFixed(2)}
                    </td>
                    <td className="py-1 text-right font-mono">
                      ₹{item.total.toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Totals */}
          <div className="grid grid-cols-2 items-center gap-3 border-t border-blue-100 pt-2">
            <div>
              <p className="max-w-md text-[10px] font-medium text-slate-600">
                Amount in words: {amountInWords}
              </p>
              <div className="mt-2 flex items-center gap-2">
                <span className="text-[10px] font-semibold text-slate-700">Prop./Auth. Sign</span>
                <img
                  src="/signature-blue.png"
                  alt="Authorized signature"
                  className="h-9 w-24 object-contain"
                />
              </div>
            </div>
            <div className="flex items-center justify-between gap-2">
              <div className="text-right text-sm font-bold text-blue-950">
                <p>TOTAL</p>
                <p className="font-mono">₹{invoice.total.toFixed(2)}</p>
              </div>
              <img
                src="/medical-stamp.png"
                alt="Bafana Medical stamp"
                className="invoice-stamp h-20 w-20 rotate-[-6deg] object-contain"
              />
            </div>
          </div>

          {/* Footer */}
          <div className="border-t border-blue-100 pt-2 text-center text-[9px] text-slate-500">
            <p>SUBJECT TO MALEGAON JURISDICTION · CONSULT DOCTOR BEFORE USE</p>
            <p>
              COMPOSITION TAXABLE PERSON NOT ELIGIBLE TO COLLECT TAX ON SUPPLIES
            </p>
          </div>
        </div>
      </div>
    );
  },
);

InvoicePrint.displayName = "InvoicePrint";
