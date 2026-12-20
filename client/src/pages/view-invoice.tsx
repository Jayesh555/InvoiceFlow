import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, Pencil, Printer, Trash2 } from "lucide-react";
import type { Invoice } from "@shared/schema";
import { InvoicePrint } from "@/components/invoice-print";
import { useReactToPrint } from "react-to-print";

interface ViewInvoicePageProps {
  invoice: Invoice;
  onBack: () => void;
  onEdit?: () => void;
  onDelete?: () => Promise<void>;
}

export default function ViewInvoicePage({
  invoice,
  onBack,
  onEdit,
  onDelete,
}: ViewInvoicePageProps) {
  const componentRef = useRef<HTMLDivElement>(null);

  const handlePrint = useReactToPrint({
    contentRef: componentRef,
    documentTitle: `Invoice-${invoice.invoiceNumber}`,
    onBeforePrint: async () => {
      const images = componentRef.current?.querySelectorAll("img") ?? [];
      await Promise.all(Array.from(images, (image) => image.decode()));
    },
  });

  const handleDelete = async () => {
    if (confirm(`Are you sure you want to delete invoice ${invoice.invoiceNumber}?`)) {
      await onDelete?.();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={onBack}
            data-testid="button-back"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-semibold mb-2">View Invoice</h1>
            <p className="font-semibold text-blue-900">Invoice #{invoice.invoiceNumber}</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button onClick={handlePrint} data-testid="button-print">
            <Printer className="h-4 w-4 mr-2" />
            Print Invoice
          </Button>
          {onEdit && (
            <Button onClick={onEdit} variant="outline" data-testid="button-edit-invoice">
              <Pencil className="h-4 w-4 mr-2" />
              Edit
            </Button>
          )}
          {onDelete && (
            <Button onClick={handleDelete} variant="destructive" data-testid="button-delete-invoice">
              <Trash2 className="h-4 w-4 mr-2" />
              Delete
            </Button>
          )}
        </div>
      </div>

      <Card className="overflow-hidden">
        <InvoicePrint ref={componentRef} invoice={invoice} />
      </Card>
    </div>
  );
}
