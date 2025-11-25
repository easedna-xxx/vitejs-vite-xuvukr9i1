import React, { useState, useMemo } from 'react';
import { ObjectiveSpec } from '../types';
import { Plus, Trash2, Edit2, Check, X, FolderPlus, FolderPen, FolderX } from 'lucide-react';

interface Props {
  specs: ObjectiveSpec[];
  setSpecs: React.Dispatch<React.SetStateAction<ObjectiveSpec[]>>;
}

export const ObjectiveTable: React.FC<Props> = ({ specs, setSpecs }) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Partial<ObjectiveSpec>>({});
  
  // Category management state
  const [editingCategory, setEditingCategory] = useState<string | null>(null);
  const [newCategoryName, setNewCategoryName] = useState<string>('');

  // Derive unique categories while maintaining order
  const categories = useMemo(() => {
    const cats = new Set(specs.map(s => s.category));
    return Array.from(cats);
  }, [specs]);

  const handleEditClick = (e: React.MouseEvent, spec: ObjectiveSpec) => {
    e.preventDefault();
    e.stopPropagation();
    setEditingId(spec.id);
    setEditForm(spec);
  };

  const handleSave = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSpecs(prev => prev.map(item => (item.id === editingId ? { ...item, ...editForm } as ObjectiveSpec : item)));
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
    e.stopPropagation(); // Critical: prevent triggering row click
    setSpecs(prev => prev.filter(item => item.id !== id));
  };

  const handleAddSpec = (category: string) => {
    const newSpec: ObjectiveSpec = {
      id: Date.now().toString(),
      category,
      item: '新规格项',
      definition: '描述定义',
      value: 'TBD',
      target: '', 
      remark: ''
    };
    setSpecs(prev => [...prev, newSpec]);
    setEditingId(newSpec.id);
    setEditForm(newSpec);
  };

  // --- Category Management Handlers ---

  const handleAddCategory = () => {
    const name = prompt("请输入新分类名称：", "新分类 (New Category)");
    if (name) {
      const newSpec: ObjectiveSpec = {
        id: Date.now().toString(),
        category: name,
        item: '首个项目',
        definition: '请定义',
        value: 'TBD',
        target: '',
        remark: ''
      };
      setSpecs(prev => [...prev, newSpec]);
    }
  };

  const handleRenameCategoryStart = (oldName: string) => {
    setEditingCategory(oldName);
    setNewCategoryName(oldName);
  };

  const handleRenameCategorySave = (oldName: string) => {
    if (newCategoryName && newCategoryName !== oldName) {
      setSpecs(prev => prev.map(s => s.category === oldName ? { ...s, category: newCategoryName } : s));
    }
    setEditingCategory(null);
  };

  const handleDeleteCategory = (categoryName: string) => {
    if (window.confirm(`确定要删除分类 "${categoryName}" 及其下所有规格吗？此操作无法撤销。`)) {
      setSpecs(prev => prev.filter(s => s.category !== categoryName));
    }
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Global Toolbar */}
      <div className="flex justify-end">
        <button 
          onClick={handleAddCategory}
          className="flex items-center gap-2 bg-slate-800 text-white px-4 py-2 rounded-lg text-sm hover:bg-slate-700 transition-colors shadow-sm"
        >
          <FolderPlus size={16} /> 新增分类
        </button>
      </div>

      {categories.length === 0 && (
        <div className="text-center py-20 bg-white rounded-xl border border-dashed border-slate-300 text-slate-400">
          <p>暂无规格分类，请点击右上角“新增分类”开始定义。</p>
        </div>
      )}

      {categories.map(category => {
        const categorySpecs = specs.filter(s => s.category === category);
        const isRenaming = editingCategory === category;
        
        return (
          <div key={category} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex justify-between items-center group/header">
              
              {isRenaming ? (
                <div className="flex items-center gap-2 flex-grow max-w-md">
                   <input 
                      autoFocus
                      className="flex-grow px-2 py-1 border border-blue-400 rounded focus:outline-none focus:ring-2 focus:ring-blue-200 text-lg font-semibold text-slate-800 bg-white"
                      value={newCategoryName}
                      onChange={(e) => setNewCategoryName(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleRenameCategorySave(category)}
                   />
                   <button onClick={() => handleRenameCategorySave(category)} className="p-1 text-green-600 hover:bg-green-100 rounded bg-white border border-slate-200"><Check size={20} /></button>
                   <button onClick={() => setEditingCategory(null)} className="p-1 text-red-500 hover:bg-red-100 rounded bg-white border border-slate-200"><X size={20} /></button>
                </div>
              ) : (
                <div className="flex items-center gap-3">
                   <h3 className="font-bold text-lg text-slate-800">{category}</h3>
                   <div className="opacity-0 group-hover/header:opacity-100 transition-opacity flex gap-1">
                      <button 
                        onClick={() => handleRenameCategoryStart(category)}
                        className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded" 
                        title="重命名分类"
                      >
                        <FolderPen size={16} />
                      </button>
                      <button 
                        onClick={() => handleDeleteCategory(category)}
                        className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded"
                        title="删除分类"
                      >
                        <FolderX size={16} />
                      </button>
                   </div>
                </div>
              )}

              <button 
                onClick={() => handleAddSpec(category)}
                className="text-sm flex items-center gap-1 text-blue-600 hover:text-blue-800 font-medium bg-blue-50 px-3 py-1.5 rounded hover:bg-blue-100 transition-colors"
              >
                <Plus size={16} /> 新增项目
              </button>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-white text-slate-500 font-medium border-b border-slate-100">
                  <tr>
                    <th className="px-6 py-3 w-[25%]">项目 (Item)</th>
                    <th className="px-6 py-3 w-[35%]">定义 (Definition)</th>
                    {/* Renamed Header, Removed Target Range Column */}
                    <th className="px-6 py-3 w-[25%]">目标规格 (Target Spec)</th>
                    <th className="px-6 py-3 w-[20%]">备注 (Remark)</th>
                    <th className="px-6 py-3 w-[80px]">操作</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {categorySpecs.map(spec => {
                    const isEditing = editingId === spec.id;
                    
                    return (
                      <tr key={spec.id} className="hover:bg-slate-50 transition-colors group">
                        {isEditing ? (
                          <>
                            <td className="px-6 py-3 align-top">
                              <textarea 
                                className="w-full border rounded border-blue-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-100 p-2 text-slate-800 shadow-sm"
                                rows={2}
                                value={editForm.item}
                                onChange={e => setEditForm({...editForm, item: e.target.value})}
                              />
                            </td>
                            <td className="px-6 py-3 align-top">
                              <textarea 
                                className="w-full border rounded border-slate-300 bg-white focus:outline-none focus:border-blue-500 p-2 text-slate-800 shadow-sm"
                                rows={2}
                                value={editForm.definition}
                                onChange={e => setEditForm({...editForm, definition: e.target.value})}
                              />
                            </td>
                            <td className="px-6 py-3 align-top">
                               <textarea 
                                className="w-full border rounded border-slate-300 bg-white focus:outline-none focus:border-blue-500 p-2 font-mono text-blue-700 shadow-sm"
                                rows={2}
                                value={editForm.value}
                                onChange={e => setEditForm({...editForm, value: e.target.value})}
                              />
                            </td>
                            {/* Deleted Target Column */}
                            <td className="px-6 py-3 align-top">
                               <textarea 
                                className="w-full border rounded border-slate-300 bg-white focus:outline-none focus:border-blue-500 p-2 text-slate-500 shadow-sm"
                                rows={2}
                                value={editForm.remark}
                                onChange={e => setEditForm({...editForm, remark: e.target.value})}
                              />
                            </td>
                            <td className="px-6 py-3 text-right align-top">
                              <div className="flex gap-2 justify-end pt-2 relative z-50">
                                <button onClick={handleSave} className="text-white bg-green-500 hover:bg-green-600 p-1.5 rounded shadow-sm"><Check size={16} /></button>
                                <button onClick={handleCancel} className="text-slate-500 bg-white border border-slate-300 hover:bg-slate-50 p-1.5 rounded shadow-sm"><X size={16} /></button>
                              </div>
                            </td>
                          </>
                        ) : (
                          <>
                            <td className="px-6 py-4 font-bold text-slate-700">{spec.item}</td>
                            <td className="px-6 py-4 text-slate-600 leading-relaxed">{spec.definition}</td>
                            <td className="px-6 py-4 font-mono text-blue-700 font-semibold">{spec.value}</td>
                            {/* Deleted Target Column */}
                            <td className="px-6 py-4 text-slate-400 text-sm">{spec.remark}</td>
                            <td className="px-6 py-4 text-right opacity-0 group-hover:opacity-100 transition-opacity">
                              <div className="flex gap-2 justify-end relative z-50">
                                <button onClick={(e) => handleEditClick(e, spec)} className="text-slate-400 hover:text-blue-600 hover:bg-blue-50 p-1.5 rounded transition-colors"><Edit2 size={16} /></button>
                                <button onClick={(e) => handleDelete(e, spec.id)} className="text-slate-400 hover:text-red-600 hover:bg-red-50 p-1.5 rounded transition-colors cursor-pointer"><Trash2 size={16} /></button>
                              </div>
                            </td>
                          </>
                        )}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        );
      })}
    </div>
  );
};