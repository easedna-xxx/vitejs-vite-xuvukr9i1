import React, { useState, useMemo } from 'react';
import { SubjectiveSpec, EnvState, UserState, ProductState, SceneState } from '../types';
import { Plus, Trash2, Edit2, Check, X, Sun, Moon, User, Activity, Box, PlayCircle, Monitor, Image as ImageIcon, VolumeX, FolderPlus, FolderX } from 'lucide-react';

// --- Extracted Components ---

interface ToggleTagProps {
  label: string;
  isSelected: boolean;
  onClick: () => void;
}

const ToggleTag: React.FC<ToggleTagProps> = ({ 
  label, 
  isSelected, 
  onClick 
}) => (
  <button 
    onClick={(e) => { e.stopPropagation(); onClick(); }}
    className={`text-[10px] px-2 py-1 rounded border transition-colors ${
      isSelected 
        ? 'bg-indigo-600 text-white border-indigo-600' 
        : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50'
    }`}
  >
    {label}
  </button>
);

interface MultiSelectorProps {
  label: string;
  selectedValues?: string[];
  options: string[];
  onChange: (vals: string[]) => void;
}

const MultiSelector: React.FC<MultiSelectorProps> = ({ 
  label, 
  selectedValues = [], 
  options, 
  onChange 
}) => {
  const toggle = (val: string) => {
    if (selectedValues.includes(val)) {
      onChange(selectedValues.filter(v => v !== val));
    } else {
      onChange([...selectedValues, val]);
    }
  };
  return (
    <div className="flex flex-col gap-1">
      <span className="text-[10px] uppercase text-slate-400 font-bold">{label}</span>
      <div className="flex gap-1 flex-wrap">
        {options.map(opt => (
          <ToggleTag 
            key={opt} 
            label={opt} 
            isSelected={selectedValues.includes(opt)} 
            onClick={() => toggle(opt)} 
          />
        ))}
      </div>
    </div>
  );
};

interface StatusBadgeProps {
  type: 'env'|'user'|'product'|'scene';
  value: string;
}

const StatusBadge: React.FC<StatusBadgeProps> = ({ type, value }) => {
  let icon, colorClass;
  switch(type) {
    case 'env':
      if (value === '静音室') {
        icon = <VolumeX size={12}/>;
        colorClass = 'bg-gray-100 text-gray-700';
      } else {
        icon = value === '亮室' ? <Sun size={12}/> : <Moon size={12}/>;
        colorClass = value === '亮室' ? 'bg-amber-100 text-amber-700' : 'bg-slate-800 text-slate-200';
      }
      break;
    case 'user':
      icon = value === '静态' ? <User size={12}/> : <Activity size={12}/>;
      colorClass = value === '静态' ? 'bg-blue-50 text-blue-600' : 'bg-blue-100 text-blue-700';
      break;
    case 'product':
      icon = value === '静态' ? <Box size={12}/> : <Activity size={12}/>;
      colorClass = value === '静态' ? 'bg-emerald-50 text-emerald-600' : 'bg-red-100 text-red-700';
      break;
    case 'scene':
      icon = value === '静态' ? <ImageIcon size={12}/> : <PlayCircle size={12}/>;
      colorClass = value === '静态' ? 'bg-purple-50 text-purple-600' : 'bg-purple-100 text-purple-700';
      break;
  }
  return (
    <span className={`flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold border border-transparent ${colorClass}`}>
      {icon} {value}
    </span>
  );
};

// --- Main Component ---

interface Props {
  specs: SubjectiveSpec[];
  setSpecs: React.Dispatch<React.SetStateAction<SubjectiveSpec[]>>;
}

export const SubjectiveMatrix: React.FC<Props> = ({ specs, setSpecs }) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Partial<SubjectiveSpec>>({});

  // Group specs by category
  const categories = useMemo(() => {
    const cats = new Set(specs.map(s => s.category));
    return Array.from(cats);
  }, [specs]);

  const handleEditClick = (e: React.MouseEvent, spec: SubjectiveSpec) => {
    e.preventDefault();
    e.stopPropagation();
    setEditingId(spec.id);
    setEditForm(spec);
  };

  const handleSave = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSpecs(prev => prev.map(item => (item.id === editingId ? { ...item, ...editForm } as SubjectiveSpec : item)));
    setEditingId(null);
    setEditForm({});
  };

  const handleCancel = (e: React.MouseEvent) => {
    e.stopPropagation();
    setEditingId(null);
    setEditForm({});
  };

  const handleDelete = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    e.stopPropagation();
    setSpecs(prev => prev.filter(item => item.id !== id));
  };

  const handleAddCategory = () => {
    const name = prompt("请输入新分类名称：", "新分类");
    if (name) {
      handleAdd(name);
    }
  };

  const handleAdd = (category?: string) => {
    const newSpec: SubjectiveSpec = {
      id: Date.now().toString(),
      category: category || categories[0] || '默认分类',
      dimension: '新评价维度',
      criteria: '描述台架环境下的视觉标准',
      method: '描述测试仪器或观察方式',
      acceptanceLevel: '通过标准',
      envState: ['暗室'],
      userState: ['静态'],
      productState: ['静态'],
      sceneState: ['静态']
    };
    setSpecs(prev => [newSpec, ...prev]);
    setEditingId(newSpec.id);
    setEditForm(newSpec);
  };

  return (
    <div className="space-y-8">
      {/* Global Toolbar */}
      <div className="flex justify-end gap-3">
        <button 
          onClick={handleAddCategory}
          className="bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm flex items-center gap-2"
        >
          <FolderPlus size={16} /> 新增分类
        </button>
        <button 
          onClick={() => handleAdd()}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg shadow-sm flex items-center gap-2 text-sm font-medium transition-colors"
        >
          <Plus size={16} /> 新增评价项
        </button>
      </div>

      {categories.map(category => {
        const categorySpecs = specs.filter(s => s.category === category);
        return (
          <div key={category} className="space-y-4">
            <h3 className="text-indigo-900 font-bold text-lg border-b border-indigo-100 pb-2 flex items-center gap-2">
              <span className="w-2 h-6 bg-indigo-500 rounded-full inline-block"></span>
              {category}
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {categorySpecs.map(spec => {
                const isEditing = editingId === spec.id;
                
                return (
                  <div 
                    key={spec.id} 
                    className={`bg-white rounded-xl shadow-sm border ${isEditing ? 'border-indigo-400 ring-2 ring-indigo-100' : 'border-slate-200'} flex flex-col h-full transition-all hover:shadow-md relative`}
                  >
                    {/* Header */}
                    <div className="p-4 border-b border-slate-100 bg-slate-50/50 rounded-t-xl flex justify-between items-start">
                      <div className="flex-grow">
                        {isEditing ? (
                          <>
                             {/* Category Editor */}
                             <input 
                              className="w-full text-xs text-indigo-500 font-bold bg-white border-b border-dashed border-indigo-200 mb-2 focus:outline-none"
                              value={editForm.category}
                              onChange={e => setEditForm({...editForm, category: e.target.value})}
                              placeholder="分类名称"
                            />
                            <input 
                              className="w-full font-bold text-slate-800 bg-white border border-indigo-200 rounded px-2 py-1 focus:outline-none mb-2 shadow-sm"
                              value={editForm.dimension}
                              onChange={e => setEditForm({...editForm, dimension: e.target.value})}
                              placeholder="评价维度"
                            />
                          </>
                        ) : (
                          <h4 className="font-bold text-slate-800 text-base">{spec.dimension}</h4>
                        )}

                        {/* Tags Row */}
                        {isEditing ? (
                          <div className="grid grid-cols-2 gap-3 mt-3">
                              <MultiSelector 
                                label="环境" 
                                selectedValues={editForm.envState} 
                                options={['暗室', '亮室', '静音室']} 
                                onChange={v => setEditForm({...editForm, envState: v as any})} 
                              />
                              <MultiSelector 
                                label="用户" 
                                selectedValues={editForm.userState} 
                                options={['静态', '动态']} 
                                onChange={v => setEditForm({...editForm, userState: v as any})} 
                              />
                              <MultiSelector 
                                label="产品" 
                                selectedValues={editForm.productState} 
                                options={['静态', '动态']} 
                                onChange={v => setEditForm({...editForm, productState: v as any})} 
                              />
                              <MultiSelector 
                                label="场景" 
                                selectedValues={editForm.sceneState} 
                                options={['静态', '动态']} 
                                onChange={v => setEditForm({...editForm, sceneState: v as any})} 
                              />
                          </div>
                        ) : (
                          <div className="flex flex-wrap gap-2 mt-2">
                              {spec.envState?.map(v => <StatusBadge key={v} type="env" value={v} />)}
                              {spec.userState?.map(v => <StatusBadge key={v} type="user" value={v} />)}
                              {spec.productState?.map(v => <StatusBadge key={v} type="product" value={v} />)}
                              {spec.sceneState?.map(v => <StatusBadge key={v} type="scene" value={v} />)}
                          </div>
                        )}
                      </div>
                      
                      <div className="flex gap-1 ml-2 flex-shrink-0 relative z-50">
                        {isEditing ? (
                            <div className="flex flex-col gap-1">
                              <button onClick={handleSave} className="text-white bg-green-500 hover:bg-green-600 p-1.5 rounded shadow-sm"><Check size={14} /></button>
                              <button onClick={handleCancel} className="text-slate-500 bg-white border border-slate-300 hover:bg-slate-50 p-1.5 rounded shadow-sm"><X size={14} /></button>
                            </div>
                        ) : (
                            <>
                              <button onClick={(e) => handleEditClick(e, spec)} className="text-slate-400 hover:text-indigo-600 p-1.5 rounded transition-colors"><Edit2 size={14} /></button>
                              <button onClick={(e) => handleDelete(e, spec.id)} className="text-slate-400 hover:text-red-600 p-1.5 rounded transition-colors cursor-pointer"><Trash2 size={14} /></button>
                            </>
                        )}
                      </div>
                    </div>

                    {/* Body */}
                    <div className="p-5 flex-grow space-y-4 text-sm">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-400 mb-1 uppercase tracking-wide">评价标准 (Criteria)</label>
                        {isEditing ? (
                          <textarea 
                            className="w-full text-sm border p-2 rounded focus:border-indigo-500 focus:outline-none bg-white shadow-sm"
                            rows={3}
                            value={editForm.criteria}
                            onChange={e => setEditForm({...editForm, criteria: e.target.value})}
                          />
                        ) : (
                          <p className="text-slate-700 leading-relaxed">{spec.criteria}</p>
                        )}
                      </div>
                      
                      <div>
                        <label className="block text-[10px] font-bold text-slate-400 mb-1 uppercase tracking-wide">测试方法 (Bench Method)</label>
                        {isEditing ? (
                          <textarea 
                            className="w-full text-xs border p-2 rounded focus:border-indigo-500 focus:outline-none bg-white shadow-sm"
                            rows={2}
                            value={editForm.method}
                            onChange={e => setEditForm({...editForm, method: e.target.value})}
                          />
                        ) : (
                          <p className="text-slate-500 text-xs bg-slate-50 p-2.5 rounded border border-slate-100 leading-relaxed font-mono">{spec.method}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-slate-400 mb-1 uppercase tracking-wide">通过标准 (Pass/Fail)</label>
                        {isEditing ? (
                          <input 
                            className="w-full text-sm border-b border-indigo-200 py-1 focus:outline-none text-indigo-700 font-bold bg-white"
                            value={editForm.acceptanceLevel}
                            onChange={e => setEditForm({...editForm, acceptanceLevel: e.target.value})}
                          />
                        ) : (
                          <div className="text-indigo-700 font-bold text-sm border-l-2 border-indigo-400 pl-2">
                            {spec.acceptanceLevel}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
};