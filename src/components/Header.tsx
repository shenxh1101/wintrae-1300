import { Palette, Save, RotateCcw, Printer } from 'lucide-react';
import { useState } from 'react';
import useQuoteStore from '@/store/useQuoteStore';

const Header = () => {
  const { currency, setCurrency, resetAll, saveToLocal } = useQuoteStore();
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [saved, setSaved] = useState(false);

  const currencies = [
    { symbol: '¥', name: '人民币' },
    { symbol: '$', name: '美元' },
    { symbol: '€', name: '欧元' },
    { symbol: '£', name: '英镑' },
  ];

  const handleSave = () => {
    saveToLocal();
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleReset = () => {
    resetAll();
    setShowResetConfirm(false);
  };

  return (
    <header className="bg-white/80 backdrop-blur-md border-b border-stone-200/60 sticky top-0 z-50 print:hidden">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-rose-400 flex items-center justify-center shadow-md shadow-amber-200/50">
              <Palette className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-stone-800 tracking-tight">
                插画报价助手
              </h1>
              <p className="text-xs text-stone-500">自由插画师的专业报价工具</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 bg-stone-100 rounded-lg p-1">
              {currencies.map((c) => (
                <button
                  key={c.symbol}
                  onClick={() => setCurrency(c.symbol)}
                  title={c.name}
                  className={`w-8 h-8 text-sm font-medium rounded-md transition-all duration-200 ${
                    currency === c.symbol
                      ? 'bg-white text-stone-800 shadow-sm'
                      : 'text-stone-500 hover:text-stone-700'
                  }`}
                >
                  {c.symbol}
                </button>
              ))}
            </div>

            <div className="w-px h-6 bg-stone-200 mx-1" />

            <button
              onClick={handleSave}
              className={`flex items-center gap-1.5 px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                saved
                  ? 'bg-emerald-100 text-emerald-700'
                  : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
              }`}
              title="保存到本地"
            >
              <Save className="w-4 h-4" />
              <span className="hidden sm:inline">{saved ? '已保存' : '保存'}</span>
            </button>

            <button
              onClick={() => window.print()}
              className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium rounded-lg bg-stone-100 text-stone-700 hover:bg-stone-200 transition-all duration-200"
              title="打印报价单"
            >
              <Printer className="w-4 h-4" />
              <span className="hidden sm:inline">打印</span>
            </button>

            <button
              onClick={() => setShowResetConfirm(true)}
              className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium rounded-lg bg-stone-100 text-stone-700 hover:bg-red-50 hover:text-red-600 transition-all duration-200"
              title="重置所有数据"
            >
              <RotateCcw className="w-4 h-4" />
              <span className="hidden sm:inline">重置</span>
            </button>
          </div>
        </div>
      </div>

      {showResetConfirm && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full mx-4 shadow-2xl">
            <h3 className="text-lg font-semibold text-stone-800 mb-2">确认重置？</h3>
            <p className="text-sm text-stone-500 mb-6">
              重置后所有数据将恢复为默认状态，已保存的数据也会被清除。此操作不可撤销。
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowResetConfirm(false)}
                className="flex-1 px-4 py-2.5 text-sm font-medium rounded-lg bg-stone-100 text-stone-700 hover:bg-stone-200 transition-colors"
              >
                取消
              </button>
              <button
                onClick={handleReset}
                className="flex-1 px-4 py-2.5 text-sm font-medium rounded-lg bg-red-500 text-white hover:bg-red-600 transition-colors"
              >
                确认重置
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
