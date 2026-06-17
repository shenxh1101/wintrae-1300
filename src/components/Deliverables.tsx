import { Package, Plus, Trash2, FileImage, Layers, Hash, FileText } from 'lucide-react';
import useQuoteStore from '@/store/useQuoteStore';

const Deliverables = () => {
  const { deliverables, addDeliverable, updateDeliverable, removeDeliverable } = useQuoteStore();

  const handleAdd = () => {
    addDeliverable({
      name: '新交付物',
      format: '',
      size: '',
      quantity: 1,
      namingRule: '',
      description: '',
    });
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-stone-200/60 p-6 transition-all duration-300 hover:shadow-md">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-sky-50 flex items-center justify-center">
            <Package className="w-5 h-5 text-sky-600" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-stone-800">交付清单</h2>
            <p className="text-sm text-stone-500">整理需要交付的文件</p>
          </div>
        </div>
        <span className="text-sm text-stone-500">
          共 {deliverables.length} 项
        </span>
      </div>

      <div className="space-y-4 mb-5 max-h-[350px] overflow-y-auto pr-2">
        {deliverables.length === 0 ? (
          <div className="text-center py-12 text-stone-400">
            <Package className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p>暂无交付物</p>
            <p className="text-sm">点击下方按钮添加</p>
          </div>
        ) : (
          deliverables.map((item) => (
            <div
              key={item.id}
              className="group p-4 rounded-xl border border-stone-200 bg-stone-50/30 hover:bg-stone-50 hover:border-stone-300 transition-all duration-200"
            >
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 mt-0.5">
                  <div className="w-8 h-8 rounded-lg bg-sky-100 flex items-center justify-center">
                    <FileImage className="w-4 h-4 text-sky-600" />
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <input
                    type="text"
                    value={item.name}
                    onChange={(e) => updateDeliverable(item.id, { name: e.target.value })}
                    className="w-full bg-transparent border-none text-stone-800 font-medium focus:outline-none focus:ring-0 p-0"
                    placeholder="交付物名称"
                  />
                </div>
                <button
                  onClick={() => removeDeliverable(item.id)}
                  className="flex-shrink-0 p-2 text-stone-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors duration-200 opacity-0 group-hover:opacity-100"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3 mt-3 pt-3 border-t border-stone-200">
                <div className="space-y-1">
                  <label className="flex items-center gap-1.5 text-xs text-stone-500">
                    <Layers className="w-3 h-3" />
                    文件格式
                  </label>
                  <input
                    type="text"
                    value={item.format}
                    onChange={(e) => updateDeliverable(item.id, { format: e.target.value })}
                    placeholder="如 PSD, PNG, JPG"
                    className="w-full px-3 py-1.5 text-sm rounded-lg border border-stone-200 bg-white text-stone-800 placeholder-stone-400 focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100 transition-all"
                  />
                </div>
                <div className="space-y-1">
                  <label className="flex items-center gap-1.5 text-xs text-stone-500">
                    <Hash className="w-3 h-3" />
                    数量
                  </label>
                  <input
                    type="number"
                    value={item.quantity}
                    onChange={(e) =>
                      updateDeliverable(item.id, { quantity: Number(e.target.value) || 1 })
                    }
                    min="1"
                    className="w-full px-3 py-1.5 text-sm rounded-lg border border-stone-200 bg-white text-stone-800 focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100 transition-all"
                  />
                </div>
              </div>

              <div className="space-y-1 mt-3">
                <label className="flex items-center gap-1.5 text-xs text-stone-500">
                  <FileText className="w-3 h-3" />
                  尺寸规格
                </label>
                <input
                  type="text"
                  value={item.size}
                  onChange={(e) => updateDeliverable(item.id, { size: e.target.value })}
                  placeholder="如 3000×3000px，300DPI"
                  className="w-full px-3 py-1.5 text-sm rounded-lg border border-stone-200 bg-white text-stone-800 placeholder-stone-400 focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100 transition-all"
                />
              </div>

              <div className="space-y-1 mt-3">
                <label className="text-xs text-stone-500">命名规则</label>
                <input
                  type="text"
                  value={item.namingRule}
                  onChange={(e) => updateDeliverable(item.id, { namingRule: e.target.value })}
                  placeholder="如 项目名_最终稿_v1.0"
                  className="w-full px-3 py-1.5 text-sm rounded-lg border border-stone-200 bg-white text-stone-800 placeholder-stone-400 focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100 transition-all"
                />
              </div>

              <div className="space-y-1 mt-3">
                <label className="text-xs text-stone-500">验收说明</label>
                <textarea
                  value={item.description}
                  onChange={(e) => updateDeliverable(item.id, { description: e.target.value })}
                  placeholder="交付标准与验收说明..."
                  rows={2}
                  className="w-full px-3 py-1.5 text-sm rounded-lg border border-stone-200 bg-white text-stone-800 placeholder-stone-400 focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100 transition-all resize-none"
                />
              </div>
            </div>
          ))
        )}
      </div>

      <button
        onClick={handleAdd}
        className="w-full py-2.5 text-sm text-stone-600 border border-dashed border-stone-300 rounded-xl hover:bg-stone-50 hover:border-stone-400 transition-all duration-200 flex items-center justify-center gap-2"
      >
        <Plus className="w-4 h-4" />
        添加交付物
      </button>
    </div>
  );
};

export default Deliverables;
