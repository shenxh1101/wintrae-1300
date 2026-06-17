import { useMemo, useRef, useState } from 'react';
import {
  Eye,
  FileText,
  Copy,
  Printer,
  Download,
  Upload,
  Check,
  FileOutput,
  AlignLeft,
  AlignJustify,
} from 'lucide-react';
import useQuoteStore from '@/store/useQuoteStore';
import {
  formatPrice,
  calculateSubtotal,
  calculateTotal,
  formatDate,
  generateQuoteText,
  categoryLabels,
} from '@/utils/format';

const Preview = () => {
  const {
    project,
    quoteItems,
    deliverables,
    previewMode,
    currency,
    setPreviewMode,
    exportToFile,
    importFromFile,
  } = useQuoteStore();

  const [copied, setCopied] = useState(false);
  const [importSuccess, setImportSuccess] = useState<boolean | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);

  const total = useMemo(() => calculateTotal(quoteItems), [quoteItems]);
  const quoteText = useMemo(
    () => generateQuoteText(project, quoteItems, deliverables, previewMode, currency),
    [project, quoteItems, deliverables, previewMode, currency]
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(quoteText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('复制失败:', err);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const success = await importFromFile(file);
      setImportSuccess(success);
      setTimeout(() => setImportSuccess(null), 2000);
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-stone-200/60 flex flex-col h-full overflow-hidden">
      <div className="p-6 pb-4 border-b border-stone-100">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center">
              <Eye className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-stone-800">预览导出</h2>
              <p className="text-sm text-stone-500">查看和导出发报价单</p>
            </div>
          </div>
          <div className="flex items-center bg-stone-100 rounded-lg p-1">
            <button
              onClick={() => setPreviewMode('simple')}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-md transition-all duration-200 ${
                previewMode === 'simple'
                  ? 'bg-white text-stone-800 shadow-sm'
                  : 'text-stone-500 hover:text-stone-700'
              }`}
            >
              <AlignLeft className="w-4 h-4" />
              简洁版
            </button>
            <button
              onClick={() => setPreviewMode('detailed')}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-md transition-all duration-200 ${
                previewMode === 'detailed'
                  ? 'bg-white text-stone-800 shadow-sm'
                  : 'text-stone-500 hover:text-stone-700'
              }`}
            >
              <AlignJustify className="w-4 h-4" />
              详细版
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={handleCopy}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-lg transition-all duration-200 ${
              copied
                ? 'bg-emerald-100 text-emerald-700'
                : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
            }`}
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            {copied ? '已复制' : '复制文本'}
          </button>
          <button
            onClick={handlePrint}
            className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-lg bg-stone-100 text-stone-700 hover:bg-stone-200 transition-all duration-200"
          >
            <Printer className="w-4 h-4" />
            打印
          </button>
          <button
            onClick={exportToFile}
            className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-lg bg-stone-100 text-stone-700 hover:bg-stone-200 transition-all duration-200"
          >
            <Download className="w-4 h-4" />
            导出JSON
          </button>
          <button
            onClick={handleImportClick}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-lg transition-all duration-200 ${
              importSuccess === true
                ? 'bg-emerald-100 text-emerald-700'
                : importSuccess === false
                ? 'bg-red-100 text-red-700'
                : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
            }`}
          >
            {importSuccess === true ? (
              <Check className="w-4 h-4" />
            ) : (
              <Upload className="w-4 h-4" />
            )}
            {importSuccess === true ? '导入成功' : '导入JSON'}
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".json"
            onChange={handleFileChange}
            className="hidden"
          />
        </div>
      </div>

      <div ref={previewRef} className="flex-1 overflow-y-auto p-6 bg-stone-50/50 print:p-0 print:bg-white">
        <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-sm border border-stone-200/60 p-8 print:shadow-none print:border-none print:p-0">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-stone-800 mb-1">插 画 报 价 单</h1>
            <div className="w-20 h-1 bg-gradient-to-r from-amber-400 to-rose-400 rounded-full mx-auto" />
          </div>

          {(project.clientName || project.projectName || project.usage || project.authorization || project.deadline || project.contact) && (
            <div className="mb-8">
              <h3 className="text-sm font-semibold text-stone-500 uppercase tracking-wider mb-3">
                项目信息
              </h3>
              <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
                {project.clientName && (
                  <div className="flex">
                    <span className="text-stone-500 w-20 flex-shrink-0">客户名称</span>
                    <span className="text-stone-800 font-medium">{project.clientName}</span>
                  </div>
                )}
                {project.projectName && (
                  <div className="flex">
                    <span className="text-stone-500 w-20 flex-shrink-0">项目名称</span>
                    <span className="text-stone-800 font-medium">{project.projectName}</span>
                  </div>
                )}
                {project.usage && (
                  <div className="flex">
                    <span className="text-stone-500 w-20 flex-shrink-0">项目用途</span>
                    <span className="text-stone-800 font-medium">{project.usage}</span>
                  </div>
                )}
                {project.authorization && (
                  <div className="flex">
                    <span className="text-stone-500 w-20 flex-shrink-0">授权范围</span>
                    <span className="text-stone-800 font-medium">{project.authorization}</span>
                  </div>
                )}
                {project.deadline && (
                  <div className="flex">
                    <span className="text-stone-500 w-20 flex-shrink-0">截止日期</span>
                    <span className="text-stone-800 font-medium">{formatDate(project.deadline)}</span>
                  </div>
                )}
                {project.contact && (
                  <div className="flex">
                    <span className="text-stone-500 w-20 flex-shrink-0">联系人</span>
                    <span className="text-stone-800 font-medium">{project.contact}</span>
                  </div>
                )}
                {project.contactInfo && (
                  <div className="flex col-span-2">
                    <span className="text-stone-500 w-20 flex-shrink-0">联系方式</span>
                    <span className="text-stone-800 font-medium">{project.contactInfo}</span>
                  </div>
                )}
              </div>
            </div>
          )}

          <div className="mb-8">
            <h3 className="text-sm font-semibold text-stone-500 uppercase tracking-wider mb-3">
              报价明细
            </h3>
            <div className="overflow-hidden rounded-lg border border-stone-200">
              <table className="w-full text-sm">
                <thead className="bg-stone-50">
                  <tr>
                    <th className="px-4 py-2.5 text-left font-medium text-stone-600">项目</th>
                    <th className="px-4 py-2.5 text-right font-medium text-stone-600 w-24">单价</th>
                    <th className="px-4 py-2.5 text-center font-medium text-stone-600 w-16">数量</th>
                    <th className="px-4 py-2.5 text-right font-medium text-stone-600 w-28">小计</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200">
                  {quoteItems.map((item) => (
                    <tr key={item.id} className="hover:bg-stone-50/50">
                      <td className="px-4 py-3">
                        <div className="font-medium text-stone-800">{item.name}</div>
                        {previewMode === 'detailed' && item.description && (
                          <div className="text-xs text-stone-500 mt-0.5">{item.description}</div>
                        )}
                        {previewMode === 'detailed' && (
                          <span className="inline-block mt-1 text-xs px-2 py-0.5 rounded-full bg-stone-100 text-stone-600">
                            {categoryLabels[item.category]}
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-right text-stone-700">
                        {formatPrice(item.unitPrice, currency)}
                      </td>
                      <td className="px-4 py-3 text-center text-stone-700">
                        {item.quantity}
                      </td>
                      <td className="px-4 py-3 text-right font-medium text-amber-600">
                        {formatPrice(calculateSubtotal(item), currency)}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="bg-stone-50">
                  <tr>
                    <td colSpan={3} className="px-4 py-3 text-right font-medium text-stone-700">
                      总计
                    </td>
                    <td className="px-4 py-3 text-right font-bold text-lg text-stone-800">
                      {formatPrice(total, currency)}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>

          {deliverables.length > 0 && (
            <div className="mb-8">
              <h3 className="text-sm font-semibold text-stone-500 uppercase tracking-wider mb-3">
                交付清单
              </h3>
              <div className="space-y-3">
                {deliverables.map((item, index) => (
                  <div
                    key={item.id}
                    className="p-4 rounded-lg border border-stone-200 bg-stone-50/30"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-sky-100 text-sky-600 flex items-center justify-center text-xs font-medium flex-shrink-0 mt-0.5">
                        {index + 1}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-medium text-stone-800">{item.name}</div>
                        <div className="grid grid-cols-2 gap-2 mt-2 text-sm">
                          {item.format && (
                            <div className="flex items-center gap-1.5">
                              <FileText className="w-3 h-3 text-stone-400" />
                              <span className="text-stone-600">{item.format}</span>
                            </div>
                          )}
                          {item.quantity > 0 && (
                            <div className="flex items-center gap-1.5">
                              <FileOutput className="w-3 h-3 text-stone-400" />
                              <span className="text-stone-600">× {item.quantity}</span>
                            </div>
                          )}
                          {item.size && (
                            <div className="col-span-2 text-stone-600">
                              尺寸：{item.size}
                            </div>
                          )}
                          {previewMode === 'detailed' && item.namingRule && (
                            <div className="col-span-2 text-stone-600">
                              命名：{item.namingRule}
                            </div>
                          )}
                          {previewMode === 'detailed' && item.description && (
                            <div className="col-span-2 text-stone-500 text-sm pt-1 border-t border-stone-200 mt-1">
                              {item.description}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {previewMode === 'detailed' && project.notes && (
            <div className="mb-6">
              <h3 className="text-sm font-semibold text-stone-500 uppercase tracking-wider mb-3">
                备注说明
              </h3>
              <div className="p-4 rounded-lg bg-amber-50 border border-amber-100 text-stone-700 text-sm whitespace-pre-wrap">
                {project.notes}
              </div>
            </div>
          )}

          <div className="pt-6 mt-6 border-t border-stone-200 text-center text-stone-400 text-xs">
            报价单由 插画报价工具 生成
          </div>
        </div>
      </div>
    </div>
  );
};

export default Preview;
