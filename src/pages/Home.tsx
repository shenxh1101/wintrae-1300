import Header from '@/components/Header';
import ProjectSettings from '@/components/ProjectSettings';
import QuoteEditor from '@/components/QuoteEditor';
import Deliverables from '@/components/Deliverables';
import Preview from '@/components/Preview';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50/50 via-stone-50 to-rose-50/30 paper-texture">
      <Header />
      
      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          <div className="lg:col-span-3 space-y-6 print:hidden">
            <ProjectSettings />
            <QuoteEditor />
            <Deliverables />
          </div>

          <div className="lg:col-span-2 lg:sticky lg:top-24 h-fit">
            <div className="h-[calc(100vh-8rem)] min-h-[500px]">
              <Preview />
            </div>
          </div>
        </div>
      </main>

      <footer className="py-6 text-center text-sm text-stone-400 print:hidden">
        <p>插画报价助手 · 专为自由插画师打造</p>
      </footer>

      <div className="hidden print:block">
        <style>{`
          @media print {
            body {
              background: white !important;
            }
            .print\\:hidden {
              display: none !important;
            }
            .print\\:block {
              display: block !important;
            }
            .print\\:p-0 {
              padding: 0 !important;
            }
            .print\\:shadow-none {
              box-shadow: none !important;
            }
            .print\\:border-none {
              border: none !important;
            }
            .print\\:bg-white {
              background-color: white !important;
            }
          }
        `}</style>
      </div>
    </div>
  );
}
