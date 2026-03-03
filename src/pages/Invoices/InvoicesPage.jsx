import CreateInvoiceSheet from "./CreateInvoiceSheet.jsx";
import InvoicePreview from "./InvoicePreview.jsx";

export default function InvoicesPage() {
  return (
    <>
      <div className="relative">
        <div className="mx-auto max-w-[1400px]  ">
          <div >
            <section className="min-w-0">
              <InvoicePreview />
            </section>

          
          </div>
        </div>
      </div>
    </>
  );
}
