
import React, { useState, useEffect } from 'react';
import { Layers, Eye, Download, Save, RefreshCw } from 'lucide-react';
import { INITIAL_OBJECTIVE_SPECS, INITIAL_SUBJECTIVE_SPECS } from './constants';
import { ObjectiveSpec, SubjectiveSpec, TabView } from './types';
import { ObjectiveTable } from './components/ObjectiveTable';
import { SubjectiveMatrix } from './components/SubjectiveMatrix';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabView>('objective');
  
  // State initialization with local storage check - Bumped version to v2_cn
  const [objectiveSpecs, setObjectiveSpecs] = useState<ObjectiveSpec[]>(() => {
    const saved = localStorage.getItem('tianma_objective_v2_cn');
    return saved ? JSON.parse(saved) : INITIAL_OBJECTIVE_SPECS;
  });

  const [subjectiveSpecs, setSubjectiveSpecs] = useState<SubjectiveSpec[]>(() => {
    const saved = localStorage.getItem('tianma_subjective_v2_cn');
    return saved ? JSON.parse(saved) : INITIAL_SUBJECTIVE_SPECS;
  });

  const [lastSaved, setLastSaved] = useState<Date>(new Date());

  // Auto-save effect
  useEffect(() => {
    localStorage.setItem('tianma_objective_v2_cn', JSON.stringify(objectiveSpecs));
    localStorage.setItem('tianma_subjective_v2_cn', JSON.stringify(subjectiveSpecs));
    setLastSaved(new Date());
  }, [objectiveSpecs, subjectiveSpecs]);

  const handleExport = () => {
    const data = {
      product: "Tianma 3D HUD",
      generatedAt: new Date().toISOString(),
      objectiveStandards: objectiveSpecs,
      subjectiveStandards: subjectiveSpecs
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `tianma-3d-hud-spec-definition-${new Date().toISOString().slice(0,10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleReset = () => {
    if(window.confirm("确定要重置为默认模板吗？当前所有未保存的修改将丢失。")) {
      setObjectiveSpecs(INITIAL_OBJECTIVE_SPECS);
      setSubjectiveSpecs(INITIAL_SUBJECTIVE_SPECS);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Top Navigation Bar */}
      <header className="bg-slate-900 text-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <div className="bg-blue-600 p-2 rounded-lg">
                <Layers className="text-white h-6 w-6" />
              </div>
              <div>
                <h1 className="font-bold text-xl tracking-tight">Tianma 3D HUD 定义工具</h1>
                <p className="text-xs text-slate-400 uppercase tracking-widest font-semibold">Product Definition Tool</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <span className="text-xs text-slate-400 hidden sm:block">
                自动保存: {lastSaved.toLocaleTimeString()}
              </span>
              <button 
                onClick={handleReset}
                className="p-2 text-slate-400 hover:text-white transition-colors"
                title="重置为默认"
              >
                <RefreshCw size={18} />
              </button>
              <button 
                onClick={handleExport}
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
              >
                <Download size={16} /> 导出 JSON
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Intro / Context */}
        <div className="mb-6">
          <h2 className="text-3xl font-bold text-slate-900">产品规格定义矩阵</h2>
          <p className="mt-2 text-slate-600 text-lg">
            定义下一代增强现实抬头显示器（AR-HUD）。使用下方标签页切换客观工程规格与主观人因评价。
          </p>
        </div>

        {/* Tabs - Enlarge Size */}
        <div className="border-b border-slate-200 mb-8">
          <nav className="-mb-px flex space-x-8" aria-label="Tabs">
            <button
              onClick={() => setActiveTab('objective')}
              className={`${
                activeTab === 'objective'
                  ? 'border-blue-600 text-blue-700 bg-blue-50/50'
                  : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
              } whitespace-nowrap py-4 px-6 border-b-4 font-bold text-lg flex items-center gap-3 transition-all duration-200 rounded-t-lg`}
            >
              <Layers size={24} />
              客观规格标准 (Objective)
            </button>
            <button
              onClick={() => setActiveTab('subjective')}
              className={`${
                activeTab === 'subjective'
                  ? 'border-indigo-600 text-indigo-700 bg-indigo-50/50'
                  : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
              } whitespace-nowrap py-4 px-6 border-b-4 font-bold text-lg flex items-center gap-3 transition-all duration-200 rounded-t-lg`}
            >
              <Eye size={24} />
              主观评价标准 (Subjective)
            </button>
          </nav>
        </div>

        {/* Dynamic Content */}
        <div className="animate-fade-in">
          {activeTab === 'objective' ? (
             <ObjectiveTable specs={objectiveSpecs} setSpecs={setObjectiveSpecs} />
          ) : (
             <SubjectiveMatrix specs={subjectiveSpecs} setSpecs={setSubjectiveSpecs} />
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
