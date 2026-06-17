import { User, Briefcase, Calendar, Shield, MessageSquare, FileText } from 'lucide-react';
import useQuoteStore from '@/store/useQuoteStore';

const ProjectSettings = () => {
  const { project, setProject } = useQuoteStore();

  const handleChange = (field: string, value: string) => {
    setProject({ [field]: value });
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-stone-200/60 p-6 transition-all duration-300 hover:shadow-md">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center">
          <Briefcase className="w-5 h-5 text-amber-600" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-stone-800">项目设置</h2>
          <p className="text-sm text-stone-500">填写项目基本信息</p>
        </div>
      </div>

      <div className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="flex items-center gap-2 text-sm font-medium text-stone-700">
              <User className="w-4 h-4 text-stone-400" />
              客户名称
            </label>
            <input
              type="text"
              value={project.clientName}
              onChange={(e) => handleChange('clientName', e.target.value)}
              placeholder="请输入客户名称"
              className="w-full px-4 py-2.5 rounded-lg border border-stone-200 bg-stone-50/50 text-stone-800 placeholder-stone-400 focus:outline-none focus:border-amber-400 focus:bg-white focus:ring-2 focus:ring-amber-100 transition-all duration-200"
            />
          </div>

          <div className="space-y-1.5">
            <label className="flex items-center gap-2 text-sm font-medium text-stone-700">
              <Briefcase className="w-4 h-4 text-stone-400" />
              项目名称
            </label>
            <input
              type="text"
              value={project.projectName}
              onChange={(e) => handleChange('projectName', e.target.value)}
              placeholder="请输入项目名称"
              className="w-full px-4 py-2.5 rounded-lg border border-stone-200 bg-stone-50/50 text-stone-800 placeholder-stone-400 focus:outline-none focus:border-amber-400 focus:bg-white focus:ring-2 focus:ring-amber-100 transition-all duration-200"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="flex items-center gap-2 text-sm font-medium text-stone-700">
            <FileText className="w-4 h-4 text-stone-400" />
            项目用途
          </label>
          <input
            type="text"
            value={project.usage}
            onChange={(e) => handleChange('usage', e.target.value)}
            placeholder="例如：商业宣传、个人收藏、出版物等"
            className="w-full px-4 py-2.5 rounded-lg border border-stone-200 bg-stone-50/50 text-stone-800 placeholder-stone-400 focus:outline-none focus:border-amber-400 focus:bg-white focus:ring-2 focus:ring-amber-100 transition-all duration-200"
          />
        </div>

        <div className="space-y-1.5">
          <label className="flex items-center gap-2 text-sm font-medium text-stone-700">
            <Shield className="w-4 h-4 text-stone-400" />
            授权范围
          </label>
          <input
            type="text"
            value={project.authorization}
            onChange={(e) => handleChange('authorization', e.target.value)}
            placeholder="例如：非商业使用、全网商用、独家授权等"
            className="w-full px-4 py-2.5 rounded-lg border border-stone-200 bg-stone-50/50 text-stone-800 placeholder-stone-400 focus:outline-none focus:border-amber-400 focus:bg-white focus:ring-2 focus:ring-amber-100 transition-all duration-200"
          />
        </div>

        <div className="space-y-1.5">
          <label className="flex items-center gap-2 text-sm font-medium text-stone-700">
            <Calendar className="w-4 h-4 text-stone-400" />
            截止日期
          </label>
          <input
            type="date"
            value={project.deadline}
            onChange={(e) => handleChange('deadline', e.target.value)}
            className="w-full px-4 py-2.5 rounded-lg border border-stone-200 bg-stone-50/50 text-stone-800 focus:outline-none focus:border-amber-400 focus:bg-white focus:ring-2 focus:ring-amber-100 transition-all duration-200"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="flex items-center gap-2 text-sm font-medium text-stone-700">
              <User className="w-4 h-4 text-stone-400" />
              联系人
            </label>
            <input
              type="text"
              value={project.contact}
              onChange={(e) => handleChange('contact', e.target.value)}
              placeholder="联系人姓名"
              className="w-full px-4 py-2.5 rounded-lg border border-stone-200 bg-stone-50/50 text-stone-800 placeholder-stone-400 focus:outline-none focus:border-amber-400 focus:bg-white focus:ring-2 focus:ring-amber-100 transition-all duration-200"
            />
          </div>

          <div className="space-y-1.5">
            <label className="flex items-center gap-2 text-sm font-medium text-stone-700">
              <MessageSquare className="w-4 h-4 text-stone-400" />
              联系方式
            </label>
            <input
              type="text"
              value={project.contactInfo}
              onChange={(e) => handleChange('contactInfo', e.target.value)}
              placeholder="电话/邮箱/微信等"
              className="w-full px-4 py-2.5 rounded-lg border border-stone-200 bg-stone-50/50 text-stone-800 placeholder-stone-400 focus:outline-none focus:border-amber-400 focus:bg-white focus:ring-2 focus:ring-amber-100 transition-all duration-200"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="flex items-center gap-2 text-sm font-medium text-stone-700">
            <FileText className="w-4 h-4 text-stone-400" />
            备注说明
          </label>
          <textarea
            value={project.notes}
            onChange={(e) => handleChange('notes', e.target.value)}
            placeholder="其他需要说明的事项..."
            rows={3}
            className="w-full px-4 py-2.5 rounded-lg border border-stone-200 bg-stone-50/50 text-stone-800 placeholder-stone-400 focus:outline-none focus:border-amber-400 focus:bg-white focus:ring-2 focus:ring-amber-100 transition-all duration-200 resize-none"
          />
        </div>
      </div>
    </div>
  );
};

export default ProjectSettings;
