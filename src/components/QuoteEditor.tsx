import { useMemo } from 'react';
import { Plus, Trash2, Calculator, DollarSign } from 'lucide-react';
import useQuoteStore from '@/store/useQuoteStore';
import { formatPrice, calculateSubtotal, calculateTotal, categoryLabels, categoryColors } from '@/utils/format';
import type { QuoteCategory } from '@/types';

const QuoteEditor = () => {
  const { quoteItems, currency, addQuoteItem, updateQuoteItem, removeQuoteItem } = useQuoteStore();

  const total = useMemo(() => calculateTotal(quoteItems), [quoteItems]);

  const categories: QuoteCategory[] = ['sketch', 'lineart', 'color', 'revision', 'rush', 'other'];

  const handleAddItem = (category: QuoteCategory) => {
    const defaults: Record<QuoteCategory, { name: string; unitPrice: number }> = {
      sketch: { name: '草图设计', unitPrice: 500 },
      lineart: { name: '线稿绘制', unitPrice: 800 },
      color: { name: '上色渲染', unitPrice: 1500 },
      revision: { name: '修改轮次', unitPrice: 200 },
      rush: { name: '加急费', unitPrice: 500 },
      other: { name: '其他费用', unitPrice: 0 },
    };
    addQuoteItem({
      ...defaults[category],
      category,
      quantity: 1,
      description: '',
    });
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-stone-200/60 p-6 transition-all duration-300 hover:shadow-md">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-rose-50 flex items-center justify-center">
            <Calculator className="w-5 h-5 text-rose-600" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-stone-800">报价编辑</h2>
            <p className="text-sm text-stone-500">添加和调整报价条目</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => handleAddItem(cat)}
              className={`px-3 py-1.5 text-xs font-medium rounded-full transition-all duration-200 hover:scale-105 active:scale-95 ${categoryColors[cat]}`}
            >
              + {categoryLabels[cat]}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3 mb-6 max-h-[400px] overflow-y-auto pr-2">
        {quoteItems.length === 0 ? (
          <div className="text-center py-12 text-stone-400">
          <Calculator className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p>暂无报价条目</p>
          <p className="text-sm">点击上方按钮添加</p>
        </div>
        ) : (
          quoteItems.map((item) => (
            <div
              key={item.id}
              className="group p-4 rounded-xl border border-stone-200 bg-stone-50/30 hover:bg-stone-50 hover:border-stone-300 transition-all duration-200"
            >
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${categoryColors[item.category]}`}>
                    {categoryLabels[item.category]}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <input
                    type="text"
                    value={item.name}
                    onChange={(e) => updateQuoteItem(item.id, { name: e.target.value })}
                    className="w-full bg-transparent border-none text-stone-800 font-medium focus:outline-none focus:ring-0 p-0"
                    placeholder="条目名称"
                  />
                  <input
                    type="text"
                    value={item.description}
                    onChange={(e) => updateQuoteItem(item.id, { description: e.target.value })}
                    className="w-full bg-transparent border-none text-stone-500 text-sm focus:outline-none focus:ring-0 p-0 mt-1"
                    placeholder="描述（可选）"
                  />
                </div>
                <button
                  onClick={() => removeQuoteItem(item.id)}
                  className="flex-shrink-0 p-2 text-stone-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors duration-200 opacity-0 group-hover:opacity-100"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <div className="flex items-center gap-4 mt-3 pt-3 border-t border-stone-200">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-stone-500">单价</span>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 text-sm">
                      {currency}
                    </span>
                    <input
                      type="number"
                      value={item.unitPrice}
                      onChange={(e) =>
                        updateQuoteItem(item.id, { unitPrice: Number(e.target.value) || 0 })
                      }
                      className="w-24 pl-7 pr-3 py-1.5 text-sm rounded-lg border border-stone-200 bg-white text-stone-800 focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100 transition-all"
                      min="0"
                    />
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-stone-500">数量</span>
                  <input
                    type="number"
                    value={item.quantity}
                    onChange={(e) =>
                      updateQuoteItem(item.id, { quantity: Number(e.target.value) || 1 })
                    }
                    className="w-16 px-3 py-1.5 text-sm rounded-lg border border-stone-200 bg-white text-stone-800 focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100 transition-all"
                    min="1"
                  />
                </div>
                <div className="flex-1" />
                <div className="flex items-center gap-2">
                  <span className="text-xs text-stone-500">小计</span>
                  <span className="text-sm font-semibold text-amber-600">
                    {formatPrice(calculateSubtotal(item), currency)}
                  </span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="pt-4 border-t border-stone-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-stone-600">
            <DollarSign className="w-5 h-5" />
            <span>总计</span>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold text-stone-800">
              {formatPrice(total, currency)}
            </div>
            <div className="text-sm text-stone-500">
              共 {quoteItems.length} 项
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-stone-100">
        <button
          onClick={() => handleAddItem('other')}
          className="w-full py-2.5 text-sm text-stone-600 border border-dashed border-stone-300 rounded-xl hover:bg-stone-50 hover:border-stone-400 transition-all duration-200 flex items-center justify-center gap-2"
        >
          <Plus className="w-4 h-4" />
          添加自定义条目
        </button>
      </div>
    </div>
  );
};

export default QuoteEditor;
