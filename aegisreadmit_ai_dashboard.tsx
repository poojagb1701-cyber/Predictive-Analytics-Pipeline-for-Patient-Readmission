import React, { useState, useEffect } from 'react';

// Custom Safe SVG Icons with refined colors for light mode
const Icons = {
  Dashboard: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2H6a2 2 0 01-2-2v-4zM14 16a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 01-2-2v-4z" />
    </svg>
  ),
  Chart: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 002 2h2a2 2 0 002-2z" />
    </svg>
  ),
  Brain: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
    </svg>
  ),
  Stethoscope: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.871 4A17.926 17.926 0 003 12c0 2.871.67 5.585 1.871 8m14.13 0a17.93 17.93 0 01-1.87-8c0-2.871.67-5.585 1.87-8M9 9h1.246a1 1 0 01.961.725l1.586 5.55a1 1 0 00.961.725H15m1-7h-.08a2 2 0 00-1.513.692l-1.17 1.4a2 2 0 01-3.07 0l-1.17-1.4A2 2 0 006.58 3H6.5" />
    </svg>
  ),
  Database: () => (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
    </svg>
  ),
  Clean: () => (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
    </svg>
  ),
  Cog: () => (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  ),
  ArrowRight: () => (
    <svg className="w-5 h-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
    </svg>
  ),
  Warning: () => (
    <svg className="w-5 h-5 text-rose-500 mr-2 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
    </svg>
  )
};

export default function App() {
  const [activeTab, setActiveTab] = useState('pipeline');
  
  // Predictor Tab State
  const [patientInput, setPatientInput] = useState({
    age: 68,
    diagnosis: 'Heart Failure',
    stayDays: 8,
    prevAdmissions: 3,
    medications: 12
  });
  const [calculatedRisk, setCalculatedRisk] = useState(null);

  // Model training config state
  const [modelType, setModelType] = useState('dt'); // 'dt' or 'lr'
  const [learningRate, setLearningRate] = useState(0.01);
  const [treeDepth, setTreeDepth] = useState(4);
  const [trainSplit, setTrainSplit] = useState(80);
  const [trainingStatus, setTrainingStatus] = useState('idle'); // idle, training, finished
  const [modelMetrics, setModelMetrics] = useState({
    accuracy: 78.4,
    precision: 76.2,
    recall: 72.8,
    f1: 74.4
  });

  // Calculate live patient prediction logic based on clinical risk multipliers
  const computePrediction = () => {
    const { age, diagnosis, stayDays, prevAdmissions, medications } = patientInput;
    let baseScore = 2.0;

    // Core Risk Rules
    if (age > 65) baseScore += 1.8;
    if (age > 80) baseScore += 1.0;
    if (diagnosis === 'Heart Failure') baseScore += 2.0;
    if (diagnosis === 'Diabetes') baseScore += 1.6;
    if (diagnosis === 'Pneumonia') baseScore += 1.2;
    if (stayDays > 7) baseScore += 1.5;
    if (stayDays > 14) baseScore += 1.2;
    if (prevAdmissions > 0) baseScore += prevAdmissions * 1.5;
    if (medications > 10) baseScore += 1.1;

    // Convert score using a sigmoid function to represent realistic model probabilities
    const probability = 1 / (1 + Math.exp(-(baseScore - 6.5) / 1.8));
    const scorePct = Math.round(probability * 100);
    
    let riskTier = 'Low';
    let alertColor = 'text-emerald-700 bg-emerald-50 border-emerald-200';
    if (scorePct >= 70) {
      riskTier = 'High';
      alertColor = 'text-rose-700 bg-rose-50 border-rose-200';
    } else if (scorePct >= 40) {
      riskTier = 'Medium';
      alertColor = 'text-amber-700 bg-amber-50 border-amber-200';
    }

    setCalculatedRisk({
      probability: scorePct,
      tier: riskTier,
      alertClass: alertColor,
      details: baseScore.toFixed(2)
    });
  };

  // Run initial prediction on load
  useEffect(() => {
    computePrediction();
  }, [patientInput]);

  // Model Training Simulation
  const runModelTraining = () => {
    setTrainingStatus('training');
    setTimeout(() => {
      // Base accuracy logic depending on chosen hyperparameters
      let accuracyBase = modelType === 'dt' ? 76.5 : 71.2;
      
      // Fine-tuning values depending on configurations
      if (modelType === 'dt') {
        if (treeDepth === 4 || treeDepth === 5) accuracyBase += 2.3;
        if (treeDepth > 7) accuracyBase -= 3.1; // simulate overfitting
      } else {
        if (learningRate === 0.05 || learningRate === 0.01) accuracyBase += 1.8;
      }

      if (trainSplit >= 75 && trainSplit <= 85) accuracyBase += 1.1;

      // Add a tiny random variance
      const finalAcc = Math.min(94.2, accuracyBase + (Math.random() * 2 - 1));
      const finalPrec = finalAcc - (2.1 + Math.random());
      const finalRec = finalAcc - (4.2 + Math.random());
      const finalF1 = 2 * (finalPrec * finalRec) / (finalPrec + finalRec);

      setModelMetrics({
        accuracy: parseFloat(finalAcc.toFixed(1)),
        precision: parseFloat(finalPrec.toFixed(1)),
        recall: parseFloat(finalRec.toFixed(1)),
        f1: parseFloat(finalF1.toFixed(1))
      });
      setTrainingStatus('finished');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans selection:bg-indigo-100 selection:text-indigo-900">
      
      {/* Premium Light-Mode Navigation Bar */}
      <header className="border-b border-slate-200 bg-white/80 backdrop-blur sticky top-0 z-50 px-6 py-4 flex flex-wrap items-center justify-between gap-4 shadow-sm">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center shadow-md shadow-indigo-600/25">
            <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
            </svg>
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900">
              AegisReadmit AI
            </h1>
            <p className="text-xs text-slate-500 font-semibold tracking-wider uppercase">Clinical Decision Support & ML Pipeline</p>
          </div>
        </div>

        <nav className="flex space-x-1 bg-slate-100 p-1 rounded-xl border border-slate-200">
          {[
            { id: 'pipeline', label: 'Data Lifecycle', icon: Icons.Dashboard },
            { id: 'eda', label: 'EDA Reports', icon: Icons.Chart },
            { id: 'trainer', label: 'ML Model Trainer', icon: Icons.Brain },
            { id: 'predictor', label: 'Live Risk Evaluator', icon: Icons.Stethoscope }
          ].map((tab) => {
            const IconComponent = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-250 ${
                  isActive 
                    ? 'bg-white text-indigo-600 shadow-sm border border-slate-200' 
                    : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'
                }`}
              >
                <IconComponent />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </header>

      {/* Main Container Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-6 md:p-8">
        
        {/* ==================== TAB 1: DATA LIFECYCLE ==================== */}
        {activeTab === 'pipeline' && (
          <div className="space-y-8 animate-fadeIn">
            <div className="max-w-3xl">
              <h2 className="text-2xl font-bold text-slate-950 tracking-tight">EHR Integration & Pipeline Lifecycle</h2>
              <p className="text-slate-600 mt-2 text-base leading-relaxed">
                Map raw healthcare clinical notes, billing history, and diagnostic events into a structured, real-time prediction output instantly at the point of discharge.
              </p>
            </div>

            {/* Interactive Step-by-Step Flowchart */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 relative">
              
              {/* Card 1: Ingestion */}
              <div className="bg-white border border-slate-200 shadow-sm rounded-2xl p-6 relative hover:shadow-md transition">
                <div className="absolute top-4 right-4 bg-indigo-50 text-indigo-600 text-xs font-bold px-2.5 py-1 rounded-full border border-indigo-100">
                  Step 1
                </div>
                <div className="w-12 h-12 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 mb-4">
                  <Icons.Database />
                </div>
                <h3 className="font-bold text-slate-900 text-lg">EHR Ingestion</h3>
                <p className="text-slate-600 text-sm mt-2 leading-relaxed">
                  Consolidates active clinical records: diagnostic billing ICD codes, unstructured discharge summaries, lab tests, and demographic age brackets.
                </p>
                <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap gap-1.5">
                  <span className="text-[11px] bg-slate-50 text-slate-600 px-2 py-0.5 rounded border border-slate-200">CSV & JSON</span>
                  <span className="text-[11px] bg-slate-50 text-slate-600 px-2 py-0.5 rounded border border-slate-200">HL7 / FHIR API</span>
                </div>
              </div>

              {/* Card 2: Cleaning */}
              <div className="bg-white border border-slate-200 shadow-sm rounded-2xl p-6 relative hover:shadow-md transition">
                <div className="absolute top-4 right-4 bg-emerald-50 text-emerald-600 text-xs font-bold px-2.5 py-1 rounded-full border border-emerald-100">
                  Step 2
                </div>
                <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 mb-4">
                  <Icons.Clean />
                </div>
                <h3 className="font-bold text-slate-900 text-lg">Clean & Preprocess</h3>
                <p className="text-slate-600 text-sm mt-2 leading-relaxed">
                  Filters noisy records, parses textual strings, normalizes medication lists, and resolves missing values via statistical median imputation.
                </p>
                <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap gap-1.5">
                  <span className="text-[11px] bg-slate-50 text-slate-600 px-2 py-0.5 rounded border border-slate-200">Median Imputation</span>
                  <span className="text-[11px] bg-slate-50 text-slate-600 px-2 py-0.5 rounded border border-slate-200">One-Hot Encoding</span>
                </div>
              </div>

              {/* Card 3: Training */}
              <div className="bg-white border border-slate-200 shadow-sm rounded-2xl p-6 relative hover:shadow-md transition">
                <div className="absolute top-4 right-4 bg-amber-50 text-amber-600 text-xs font-bold px-2.5 py-1 rounded-full border border-amber-100">
                  Step 3
                </div>
                <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-600 mb-4">
                  <Icons.Brain />
                </div>
                <h3 className="font-bold text-slate-900 text-lg">Machine Learning</h3>
                <p className="text-slate-600 text-sm mt-2 leading-relaxed">
                  Processes refined variables through Logistic Regression probabilities or rule-based Decision Trees optimized with balanced weights to avoid bias.
                </p>
                <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap gap-1.5">
                  <span className="text-[11px] bg-slate-50 text-slate-600 px-2 py-0.5 rounded border border-slate-200">Decision Tree</span>
                  <span className="text-[11px] bg-slate-50 text-slate-600 px-2 py-0.5 rounded border border-slate-200">Hyperparameters</span>
                </div>
              </div>

              {/* Card 4: Evaluation */}
              <div className="bg-white border border-slate-200 shadow-sm rounded-2xl p-6 relative hover:shadow-md transition">
                <div className="absolute top-4 right-4 bg-rose-50 text-rose-600 text-xs font-bold px-2.5 py-1 rounded-full border border-rose-100">
                  Step 4
                </div>
                <div className="w-12 h-12 rounded-xl bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-600 mb-4">
                  <Icons.Stethoscope />
                </div>
                <h3 className="font-bold text-slate-900 text-lg">Clinical Action</h3>
                <p className="text-slate-600 text-sm mt-2 leading-relaxed">
                  Flags risk scores live at discharge, enabling hospital teams to trigger custom telehealth, medication, or follow-up plans instantly.
                </p>
                <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap gap-1.5">
                  <span className="text-[11px] bg-slate-50 text-slate-600 px-2 py-0.5 rounded border border-slate-200">Discharge Alert</span>
                  <span className="text-[11px] bg-slate-50 text-slate-600 px-2 py-0.5 rounded border border-slate-200">Post-Discharge Care</span>
                </div>
              </div>

            </div>

            {/* Deep-dive Architecture Diagram */}
            <div className="bg-white border border-slate-200 shadow-sm rounded-2xl p-6 md:p-8">
              <h3 className="font-bold text-slate-900 text-lg mb-6 flex items-center">
                <span className="w-2.5 h-2.5 rounded-full bg-indigo-600 mr-2"></span>
                Interactive Data Ingestion Architecture
              </h3>
              
              <div className="flex flex-col md:flex-row items-stretch justify-between gap-4">
                
                {/* Section A: EHR */}
                <div className="flex-1 bg-slate-50 border border-slate-200 p-5 rounded-xl">
                  <span className="text-xs font-semibold text-indigo-600 tracking-wider uppercase block mb-3">EHR Data Sources</span>
                  <div className="space-y-2">
                    <div className="bg-white px-3.5 py-2.5 rounded border border-slate-200/80 text-xs text-slate-700 flex justify-between items-center shadow-xs">
                      <span>Demographics (Age, Sex)</span>
                      <span className="text-[10px] bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded font-semibold">Structured</span>
                    </div>
                    <div className="bg-white px-3.5 py-2.5 rounded border border-slate-200/80 text-xs text-slate-700 flex justify-between items-center shadow-xs">
                      <span>Clinical Notes & Summaries</span>
                      <span className="text-[10px] bg-indigo-50 text-indigo-600 px-1.5 py-0.5 rounded border border-indigo-100 font-semibold">Unstructured</span>
                    </div>
                    <div className="bg-white px-3.5 py-2.5 rounded border border-slate-200/80 text-xs text-slate-700 flex justify-between items-center shadow-xs">
                      <span>Lab Scans & Reports</span>
                      <span className="text-[10px] bg-indigo-50 text-indigo-600 px-1.5 py-0.5 rounded border border-indigo-100 font-semibold">Unstructured</span>
                    </div>
                    <div className="bg-white px-3.5 py-2.5 rounded border border-slate-200/80 text-xs text-slate-700 flex justify-between items-center shadow-xs">
                      <span>ICD-10 Billing Logs</span>
                      <span className="text-[10px] bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded font-semibold">Structured</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-center self-center py-2 md:py-0 md:px-2">
                  <Icons.ArrowRight />
                </div>

                {/* Section B: Normalization Hub */}
                <div className="flex-1 bg-slate-50 border border-slate-200 p-5 rounded-xl">
                  <span className="text-xs font-semibold text-emerald-600 tracking-wider uppercase block mb-3">Normalization Pipeline</span>
                  <div className="space-y-2">
                    <div className="bg-white p-3.5 rounded border border-slate-200 text-xs text-slate-700 shadow-xs">
                      <span className="font-bold text-emerald-600 block mb-0.5">Missing Value Handler</span>
                      <span className="text-slate-500">Imputes empty medication and length of stay values with dataset median levels.</span>
                    </div>
                    <div className="bg-white p-3.5 rounded border border-slate-200 text-xs text-slate-700 shadow-xs">
                      <span className="font-bold text-emerald-600 block mb-0.5">Categorical Encoder</span>
                      <span className="text-slate-500">Transforms strings like "Heart Failure" into binary encoded matrices.</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-center self-center py-2 md:py-0 md:px-2">
                  <Icons.ArrowRight />
                </div>

                {/* Section C: Deployment Engine */}
                <div className="flex-1 bg-slate-50 border border-slate-200 p-5 rounded-xl">
                  <span className="text-xs font-semibold text-amber-600 tracking-wider uppercase block mb-3">Model Core Inference</span>
                  <div className="space-y-3 h-full flex flex-col justify-between">
                    <div className="bg-white p-3.5 rounded border border-slate-200 text-xs text-slate-700 shadow-xs">
                      <div className="flex justify-between items-center mb-1">
                        <span className="font-bold text-amber-600">Decision Engine</span>
                        <span className="text-[10px] text-slate-400 font-semibold">Live API</span>
                      </div>
                      <span className="text-slate-500">Executes pre-compiled Python coefficients to calculate absolute probability threshold.</span>
                    </div>
                    <button 
                      onClick={() => setActiveTab('predictor')}
                      className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs py-2 rounded-lg transition shadow-sm shadow-indigo-600/10"
                    >
                      Simulate Discharge Evaluate &rarr;
                    </button>
                  </div>
                </div>

              </div>
            </div>
          </div>
        )}

        {/* ==================== TAB 2: EXPLORATORY DATA ANALYSIS (EDA) ==================== */}
        {activeTab === 'eda' && (
          <div className="space-y-8 animate-fadeIn">
            <div className="max-w-3xl">
              <h2 className="text-2xl font-bold text-slate-950 tracking-tight">Exploratory Data Analysis Report</h2>
              <p className="text-slate-600 mt-2 text-base leading-relaxed">
                Unlock clinical trends and patterns associated with 30-day readmissions. These charts are modeled based on real-world EHR trends.
              </p>
            </div>

            {/* Custom Interactive SVG Analytics Dashboard */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

              {/* Chart 1: Readmission Rates by Primary Diagnosis */}
              <div className="bg-white border border-slate-200 shadow-sm rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-bold text-slate-900 text-base">Avg. Readmission Risk by Diagnosis</h4>
                  <span className="text-xs text-slate-400 font-semibold">N=1,000 cases</span>
                </div>
                <div className="space-y-4 pt-2">
                  {[
                    { label: 'Heart Failure', rate: 76, color: 'bg-rose-500' },
                    { label: 'Diabetes', rate: 62, color: 'bg-amber-500' },
                    { label: 'Pneumonia', rate: 45, color: 'bg-indigo-500' },
                    { label: 'Injury', rate: 28, color: 'bg-emerald-500' },
                    { label: 'Fever', rate: 12, color: 'bg-slate-400' }
                  ].map((diag) => (
                    <div key={diag.label}>
                      <div className="flex justify-between text-xs font-semibold text-slate-600 mb-1.5">
                        <span>{diag.label}</span>
                        <span>{diag.rate}% Readmit Rate</span>
                      </div>
                      <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
                        <div className={`h-full ${diag.color} rounded-full`} style={{ width: `${diag.rate}%` }}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Chart 2: Previous Admissions Over the Last Year */}
              <div className="bg-white border border-slate-200 shadow-sm rounded-2xl p-6">
                <h4 className="font-bold text-slate-900 text-base mb-4">Previous Admissions Impact on Readmit Rates</h4>
                {/* SVG Stacked Bar Chart */}
                <div className="relative pt-6">
                  <div className="flex items-end justify-between h-48 px-4 border-b border-slate-200">
                    {[
                      { num: '0', rate: 14, color: 'bg-emerald-500/80 border-emerald-400' },
                      { num: '1', rate: 32, color: 'bg-indigo-500/80 border-indigo-400' },
                      { num: '2', rate: 58, color: 'bg-amber-500/80 border-amber-400' },
                      { num: '3+', rate: 84, color: 'bg-rose-500/80 border-rose-400' }
                    ].map((item) => (
                      <div key={item.num} className="flex flex-col items-center w-1/4 group cursor-pointer">
                        <span className="text-[11px] font-bold text-slate-600 mb-2 group-hover:text-indigo-600 transition">
                          {item.rate}%
                        </span>
                        <div className={`w-12 ${item.color} rounded-t border-t border-x transition-all duration-300 hover:brightness-105 shadow-xs`} style={{ height: `${item.rate * 1.5}px` }}></div>
                        <span className="text-xs font-semibold text-slate-500 mt-2">
                          {item.num} Admits
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Chart 3: Length of Stay (Days) Correlation */}
              <div className="bg-white border border-slate-200 shadow-sm rounded-2xl p-6">
                <h4 className="font-bold text-slate-900 text-base mb-2">Length of Stay (Days) vs Risk Level</h4>
                <p className="text-xs text-slate-500 mb-6">Patient hospitalization duration directly impacts recovery trajectory and 30-day outcomes.</p>
                
                <div className="relative h-44 flex items-end justify-between border-b border-slate-200 px-4">
                  {[
                    { days: '1-3 Days', risk: 'Low Risk', rate: 21, height: '21%' },
                    { days: '4-7 Days', risk: 'Medium Risk', rate: 46, height: '46%' },
                    { days: '8-11 Days', risk: 'High Risk', rate: 71, height: '71%' },
                    { days: '12+ Days', risk: 'Critical Risk', rate: 89, height: '89%' }
                  ].map((col) => (
                    <div key={col.days} className="flex flex-col items-center w-1/5 group">
                      <div className="text-[10px] text-indigo-600 font-bold mb-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        {col.risk}
                      </div>
                      <div 
                        className="w-10 bg-indigo-100 border border-indigo-200 rounded-t-lg transition-all duration-300 group-hover:bg-indigo-600 group-hover:border-indigo-400"
                        style={{ height: col.height }}
                      ></div>
                      <span className="text-xs text-slate-500 font-bold mt-3 whitespace-nowrap">{col.days}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Chart 4: Feature Importance Matrix (ML Driven) */}
              <div className="bg-white border border-slate-200 shadow-sm rounded-2xl p-6">
                <h4 className="font-bold text-slate-900 text-base mb-2">Systemic Risk Predictors Feature Weights</h4>
                <p className="text-xs text-slate-500 mb-4">Correlation weights showing which attributes hold the highest predictive value in our classification algorithm.</p>
                <div className="space-y-3">
                  {[
                    { label: 'Previous Admissions count', weight: 0.88, pct: '88%' },
                    { label: 'Primary Diagnosis (Chronic Status)', weight: 0.74, pct: '74%' },
                    { label: 'Age profile (>65 Years)', weight: 0.65, pct: '65%' },
                    { label: 'Length of Stay (Hospital days)', weight: 0.58, pct: '58%' },
                    { label: 'Active Med Lists (>10 items)', weight: 0.42, pct: '42%' }
                  ].map((feat) => (
                    <div key={feat.label} className="flex items-center text-xs">
                      <span className="w-48 text-slate-700 font-semibold truncate">{feat.label}</span>
                      <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden mx-3">
                        <div className="h-full bg-indigo-500 rounded-full" style={{ width: feat.pct }}></div>
                      </div>
                      <span className="text-slate-600 font-bold w-10 text-right">{feat.weight.toFixed(2)}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Quick insights card */}
            <div className="bg-indigo-50 border border-indigo-100 p-6 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center gap-4 shadow-xs">
              <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center shrink-0 border border-indigo-200">
                <svg className="w-5 h-5 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h5 className="font-bold text-indigo-950 text-sm">Key EDA Insight</h5>
                <p className="text-xs text-indigo-800 mt-0.5 leading-relaxed">
                  Patients diagnosed with <strong>Heart Failure</strong> combined with <strong>more than 2 previous admissions</strong> represent 84% of all historical 30-day readmissions. Early predictive target selection drastically minimizes false discharge confidence.
                </p>
              </div>
            </div>

          </div>
        )}

        {/* ==================== TAB 3: MACHINE LEARNING TRAINER ==================== */}
        {activeTab === 'trainer' && (
          <div className="space-y-8 animate-fadeIn">
            <div className="max-w-3xl">
              <h2 className="text-2xl font-bold text-slate-950 tracking-tight">ML Pipeline Model Trainer</h2>
              <p className="text-slate-600 mt-2 text-base leading-relaxed">
                Experiment with hyperparameters, compare algorithms (Decision Trees vs. Logistic Regression), and evaluate precision and accuracy targets instantly.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* Configuration Panel */}
              <div className="bg-white border border-slate-200 shadow-sm rounded-2xl p-6 h-fit space-y-6">
                <div>
                  <h3 className="font-bold text-slate-900 text-base mb-4 flex items-center">
                    <span className="text-indigo-600"><Icons.Cog /></span>
                    <span className="ml-2">Hyperparameters</span>
                  </h3>

                  {/* Toggle Model */}
                  <div className="space-y-2 mb-4">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Classifier Algorithm</label>
                    <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-xl border border-slate-200">
                      <button 
                        onClick={() => setModelType('dt')}
                        className={`py-2 rounded-lg text-xs font-bold transition-all ${modelType === 'dt' ? 'bg-white text-indigo-600 shadow-xs border border-slate-200' : 'text-slate-500 hover:text-slate-800'}`}
                      >
                        Decision Tree
                      </button>
                      <button 
                        onClick={() => setModelType('lr')}
                        className={`py-2 rounded-lg text-xs font-bold transition-all ${modelType === 'lr' ? 'bg-white text-indigo-600 shadow-xs border border-slate-200' : 'text-slate-500 hover:text-slate-800'}`}
                      >
                        Logistic Regression
                      </button>
                    </div>
                  </div>

                  {/* Hyperparameter Inputs */}
                  {modelType === 'dt' ? (
                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between text-xs font-semibold mb-1.5">
                          <span className="text-slate-500">Max Depth ({treeDepth})</span>
                          <span className="text-indigo-600 font-bold">Recommended: 4</span>
                        </div>
                        <input 
                          type="range" min="2" max="10" step="1"
                          value={treeDepth}
                          onChange={(e) => setTreeDepth(parseInt(e.target.value))}
                          className="w-full accent-indigo-600 cursor-pointer bg-slate-100 rounded h-1.5"
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between text-xs font-semibold mb-1.5">
                          <span className="text-slate-500">Regularization Learning Rate</span>
                          <span className="text-indigo-600 font-bold">{learningRate}</span>
                        </div>
                        <select 
                          value={learningRate} 
                          onChange={(e) => setLearningRate(parseFloat(e.target.value))}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-sm text-slate-800 focus:outline-none focus:ring-1 focus:ring-indigo-500 font-medium"
                        >
                          <option value={0.1}>0.10 (Standard)</option>
                          <option value={0.05}>0.05 (Optimized)</option>
                          <option value={0.01}>0.01 (Fine-tuned)</option>
                          <option value={0.001}>0.001 (Slow Convergence)</option>
                        </select>
                      </div>
                    </div>
                  )}

                  {/* Split */}
                  <div className="space-y-2 mt-4">
                    <div className="flex justify-between text-xs font-semibold mb-1.5">
                      <span className="text-slate-500">Train/Test Split Ratio</span>
                      <span className="text-indigo-600 font-bold">{trainSplit}:{100 - trainSplit}</span>
                    </div>
                    <input 
                      type="range" min="60" max="90" step="5"
                      value={trainSplit}
                      onChange={(e) => setTrainSplit(parseInt(e.target.value))}
                      className="w-full accent-indigo-600 cursor-pointer bg-slate-100 rounded h-1.5"
                    />
                  </div>

                </div>

                <button 
                  onClick={runModelTraining}
                  disabled={trainingStatus === 'training'}
                  className={`w-full py-3 rounded-xl font-bold text-sm tracking-wide transition-all ${
                    trainingStatus === 'training'
                      ? 'bg-slate-100 text-slate-400 cursor-not-allowed border border-slate-200'
                      : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-600/10 active:scale-[0.98]'
                  }`}
                >
                  {trainingStatus === 'training' ? (
                    <span className="flex items-center justify-center">
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-indigo-600" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Fitting Model Parameters...
                    </span>
                  ) : (
                    'Fit & Train Classifier Model'
                  )}
                </button>
              </div>

              {/* Training Progress & Visual Diagnostics */}
              <div className="lg:col-span-2 space-y-6">
                
                {/* Metrics Matrix Dashboard */}
                <div className="bg-white border border-slate-200 shadow-sm rounded-2xl p-6">
                  <div className="flex justify-between items-center mb-6">
                    <div>
                      <h4 className="font-bold text-slate-900 text-base">Current Model Performance Metrics</h4>
                      <p className="text-xs text-slate-500 font-semibold">Target performance required: &gt;70% Accuracy</p>
                    </div>
                    <span className={`text-xs font-bold px-3 py-1 rounded-full border ${
                      modelMetrics.accuracy >= 75
                        ? 'text-emerald-700 bg-emerald-50 border-emerald-100'
                        : 'text-rose-700 bg-rose-50 border-rose-100'
                    }`}>
                      {modelMetrics.accuracy >= 70 ? 'Target Passed' : 'Fail'}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[
                      { label: 'Accuracy', value: `${modelMetrics.accuracy}%`, desc: 'Overall classification correctness' },
                      { label: 'Precision', value: `${modelMetrics.precision}%`, desc: 'True positive predictions' },
                      { label: 'Recall', value: `${modelMetrics.recall}%`, desc: 'Sensitivity rate' },
                      { label: 'F1-Score', value: `${modelMetrics.f1}%`, desc: 'Harmonic mean score' }
                    ].map((metric) => (
                      <div key={metric.label} className="bg-slate-50 border border-slate-200/80 p-4 rounded-xl">
                        <span className="text-xs text-slate-500 font-bold block">{metric.label}</span>
                        <span className="text-2xl font-black text-slate-900 block my-1">{metric.value}</span>
                        <span className="text-[10px] text-slate-500 tracking-tight leading-relaxed block font-medium">{metric.desc}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Confusion Matrix Simulator */}
                <div className="bg-white border border-slate-200 shadow-sm rounded-2xl p-6">
                  <h4 className="font-bold text-slate-900 text-base mb-2">Confusion Matrix Visualizer</h4>
                  <p className="text-xs text-slate-500 font-semibold mb-6">Evaluating True Positives (TP) and False Positives (FP) across 200 validation test cases.</p>
                  
                  <div className="flex flex-col md:flex-row gap-6 items-center justify-center">
                    
                    {/* Matrix Grid */}
                    <div className="grid grid-cols-2 gap-2 w-64 h-64 relative">
                      <div className="absolute -left-12 top-24 -rotate-90 text-[10px] uppercase tracking-widest font-black text-slate-400">Actual</div>
                      <div className="absolute -top-6 left-20 text-[10px] uppercase tracking-widest font-black text-slate-400">Predicted</div>
                      
                      {/* True Neg */}
                      <div className="bg-slate-50 border border-slate-200 rounded-xl flex flex-col justify-center items-center shadow-inner">
                        <span className="text-[10px] text-emerald-600 font-bold uppercase tracking-wider">True Neg (TN)</span>
                        <span className="text-2xl font-black text-slate-800">114</span>
                        <span className="text-[10px] text-slate-500 font-semibold">No readmit predicted</span>
                      </div>
                      
                      {/* False Pos */}
                      <div className="bg-slate-50 border border-slate-200 rounded-xl flex flex-col justify-center items-center shadow-inner">
                        <span className="text-[10px] text-rose-600 font-bold uppercase tracking-wider">False Pos (FP)</span>
                        <span className="text-2xl font-black text-slate-800">18</span>
                        <span className="text-[10px] text-slate-500 font-semibold">Unneeded care plan</span>
                      </div>
                      
                      {/* False Neg */}
                      <div className="bg-slate-50 border border-slate-200 rounded-xl flex flex-col justify-center items-center shadow-inner">
                        <span className="text-[10px] text-rose-600 font-bold uppercase tracking-wider">False Neg (FN)</span>
                        <span className="text-2xl font-black text-slate-800">14</span>
                        <span className="text-[10px] text-slate-500 font-semibold">Missed high risk!</span>
                      </div>
                      
                      {/* True Pos */}
                      <div className="bg-slate-50 border border-slate-200 rounded-xl flex flex-col justify-center items-center shadow-inner">
                        <span className="text-[10px] text-emerald-600 font-bold uppercase tracking-wider">True Pos (TP)</span>
                        <span className="text-2xl font-black text-slate-800">54</span>
                        <span className="text-[10px] text-slate-500 font-semibold">Correctly identified</span>
                      </div>
                    </div>

                    {/* Explanatory insights on the evaluation metrics */}
                    <div className="flex-1 space-y-4 max-w-sm text-xs leading-relaxed text-slate-600">
                      <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 shadow-xs">
                        <span className="font-bold text-slate-900 block mb-1">What this Matrix tells us:</span>
                        We missed <strong className="text-rose-600">14 patients (False Negatives)</strong> who actually readmitted. In clinical systems, our goal is to lower False Negatives as much as possible to ensure high risk cases get post-discharge support.
                      </div>
                      <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 shadow-xs">
                        <span className="font-bold text-slate-900 block mb-1">Classifier Calibration:</span>
                        Our current {modelType === 'dt' ? 'Decision Tree' : 'Logistic Regression'} uses custom weight calibration settings to favor high recall without triggering excessive alert fatigue on False Positives.
                      </div>
                    </div>

                  </div>
                </div>

              </div>

            </div>
          </div>
        )}

        {/* ==================== TAB 4: CLINICAL PREDICTION (DISCHARGE EVALUATOR) ==================== */}
        {activeTab === 'predictor' && (
          <div className="space-y-8 animate-fadeIn">
            <div className="max-w-3xl">
              <h2 className="text-2xl font-bold text-slate-950 tracking-tight">At-Discharge Clinical Risk Evaluator</h2>
              <p className="text-slate-600 mt-2 text-base leading-relaxed">
                Enter current clinical metrics prior to a patient's final physical discharge. The machine learning model processes key attributes in real-time to alert you of potential 30-day readmission risk.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Patient Entry Form */}
              <div className="bg-white border border-slate-200 shadow-sm rounded-2xl p-6 lg:col-span-5 space-y-6 h-fit">
                <h3 className="font-bold text-slate-900 text-base pb-3 border-b border-slate-100 flex items-center">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 mr-2 animate-pulse"></span>
                  Patient Clinical Profile
                </h3>

                <div className="space-y-4">
                  {/* Age Input */}
                  <div>
                    <div className="flex justify-between text-xs font-semibold text-slate-500 mb-1.5">
                      <label htmlFor="age">Patient Age</label>
                      <span className="text-indigo-600 font-bold">{patientInput.age} Years Old</span>
                    </div>
                    <input 
                      id="age"
                      type="range" min="18" max="100" step="1"
                      value={patientInput.age}
                      onChange={(e) => setPatientInput({ ...patientInput, age: parseInt(e.target.value) })}
                      className="w-full accent-indigo-600 cursor-pointer bg-slate-100 rounded h-1.5"
                    />
                  </div>

                  {/* Diagnosis Select */}
                  <div>
                    <label htmlFor="diagnosis" className="text-xs font-bold text-slate-500 block mb-1.5">Primary Diagnosis</label>
                    <select 
                      id="diagnosis"
                      value={patientInput.diagnosis}
                      onChange={(e) => setPatientInput({ ...patientInput, diagnosis: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm text-slate-800 font-medium focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    >
                      <option value="Heart Failure">Heart Failure (Chronic CV)</option>
                      <option value="Diabetes">Diabetes Mellitus</option>
                      <option value="Pneumonia">Pneumonia & Respiratory Infection</option>
                      <option value="Injury">Acute Trauma / Surgical Injury</option>
                      <option value="Fever">Fever of Unknown Origin</option>
                    </select>
                  </div>

                  {/* Length of Stay */}
                  <div>
                    <div className="flex justify-between text-xs font-semibold text-slate-500 mb-1.5">
                      <label htmlFor="stayDays">Hospitalization Duration</label>
                      <span className="text-indigo-600 font-bold">{patientInput.stayDays} Days Stay</span>
                    </div>
                    <input 
                      id="stayDays"
                      type="range" min="1" max="21" step="1"
                      value={patientInput.stayDays}
                      onChange={(e) => setPatientInput({ ...patientInput, stayDays: parseInt(e.target.value) })}
                      className="w-full accent-indigo-600 cursor-pointer bg-slate-100 rounded h-1.5"
                    />
                  </div>

                  {/* Previous Admissions */}
                  <div>
                    <div className="flex justify-between text-xs font-semibold text-slate-500 mb-1.5">
                      <label htmlFor="prevAdmissions">Admissions Over Past Year</label>
                      <span className="text-indigo-600 font-bold">{patientInput.prevAdmissions} Times</span>
                    </div>
                    <input 
                      id="prevAdmissions"
                      type="range" min="0" max="6" step="1"
                      value={patientInput.prevAdmissions}
                      onChange={(e) => setPatientInput({ ...patientInput, prevAdmissions: parseInt(e.target.value) })}
                      className="w-full accent-indigo-600 cursor-pointer bg-slate-100 rounded h-1.5"
                    />
                  </div>

                  {/* Medication Count */}
                  <div>
                    <div className="flex justify-between text-xs font-semibold text-slate-500 mb-1.5">
                      <label htmlFor="medications">Active Prescribed Medications</label>
                      <span className="text-indigo-600 font-bold">{patientInput.medications} Formulations</span>
                    </div>
                    <input 
                      id="medications"
                      type="range" min="1" max="25" step="1"
                      value={patientInput.medications}
                      onChange={(e) => setPatientInput({ ...patientInput, medications: parseInt(e.target.value) })}
                      className="w-full accent-indigo-600 cursor-pointer bg-slate-100 rounded h-1.5"
                    />
                  </div>
                </div>

                <div className="text-[11px] text-slate-400 font-semibold leading-normal">
                  * Live results recalculate automatically using a standard clinical model algorithm.
                </div>
              </div>

              {/* Live Output & Medical Action Checklist */}
              <div className="lg:col-span-7 space-y-6">
                
                {/* Result Card */}
                {calculatedRisk && (
                  <div className={`border rounded-2xl p-6 md:p-8 relative overflow-hidden transition-all duration-300 shadow-xs ${calculatedRisk.alertClass}`}>
                    
                    {/* Background visual cue indicator */}
                    <div className="absolute right-0 bottom-0 opacity-5 translate-x-4 translate-y-4 text-slate-900">
                      <Icons.Brain />
                    </div>

                    <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                      <div>
                        <span className="text-xs font-bold tracking-widest uppercase block opacity-80">Predictive Diagnostic Evaluation</span>
                        <h4 className="text-4xl font-black mt-1 text-slate-900">
                          {calculatedRisk.probability}% Risk
                        </h4>
                        <p className="text-sm font-bold mt-1">
                          Classification Status: <span className="underline">{calculatedRisk.tier} Readmission Risk</span>
                        </p>
                      </div>

                      <div className="px-4 py-2 bg-white/40 rounded-xl border border-black/5 text-right shrink-0 shadow-xs">
                        <span className="text-[10px] text-slate-600 block uppercase font-bold">Inference Target</span>
                        <span className="text-sm font-bold text-slate-900">30-Day Discharge Alert</span>
                      </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-black/5 flex flex-wrap gap-4 text-xs font-semibold text-slate-700">
                      <div className="flex items-center">
                        <span className="w-1.5 h-1.5 rounded-full bg-slate-800 mr-1.5"></span>
                        Diagnosed: {patientInput.diagnosis}
                      </div>
                      <div className="flex items-center">
                        <span className="w-1.5 h-1.5 rounded-full bg-slate-800 mr-1.5"></span>
                        Hospitalization: {patientInput.stayDays} Days
                      </div>
                      <div className="flex items-center">
                        <span className="w-1.5 h-1.5 rounded-full bg-slate-800 mr-1.5"></span>
                        Admit frequency: {patientInput.prevAdmissions} times prior
                      </div>
                    </div>
                  </div>
                )}

                {/* Patient Discharge Checklist Recommendation */}
                {calculatedRisk && (
                  <div className="bg-white border border-slate-200 shadow-sm rounded-2xl p-6">
                    <h4 className="font-bold text-slate-900 text-base mb-1">Tailored Post-Discharge Checklist Guidance</h4>
                    <p className="text-xs text-slate-500 font-semibold mb-4">ML recommendation protocol based on calculated <strong>{calculatedRisk.tier} Risk Tier</strong> status.</p>
                    
                    <div className="space-y-3">
                      {calculatedRisk.tier === 'High' ? (
                        <>
                          <div className="flex items-start bg-rose-50 border border-rose-100 p-3.5 rounded-xl">
                            <Icons.Warning />
                            <div>
                              <strong className="text-rose-800 text-xs font-bold block mb-0.5">Telehealth Check-In within 48 Hours</strong>
                              <p className="text-rose-900 text-xs leading-normal">Required due to high risk indicators. Coordinate active follow-up before the patient returns home.</p>
                            </div>
                          </div>
                          <div className="flex items-start bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                            <input type="checkbox" className="mt-1 accent-indigo-600" defaultChecked />
                            <div className="ml-3">
                              <strong className="text-slate-900 text-xs font-bold block mb-0.5">Pharmacy Med Reconciliation</strong>
                              <p className="text-slate-500 text-xs leading-normal">Confirm the patient understands and has physical access to {patientInput.medications} active medications.</p>
                            </div>
                          </div>
                          <div className="flex items-start bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                            <input type="checkbox" className="mt-1 accent-indigo-600" />
                            <div className="ml-3">
                              <strong className="text-slate-900 text-xs font-bold block mb-0.5">Primary Care Visit within 7 Days</strong>
                              <p className="text-slate-500 text-xs leading-normal">Mandatory referral scheduled for outpatient clinic support.</p>
                            </div>
                          </div>
                        </>
                      ) : calculatedRisk.tier === 'Medium' ? (
                        <>
                          <div className="flex items-start bg-amber-50 border border-amber-100 p-3.5 rounded-xl">
                            <Icons.Warning />
                            <div>
                              <strong className="text-amber-800 text-xs font-bold block mb-0.5">Routine Nurse Callback in 72h</strong>
                              <p className="text-amber-900 text-xs leading-normal">Call to verify prescription compliance and early symptom tracking.</p>
                            </div>
                          </div>
                          <div className="flex items-start bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                            <input type="checkbox" className="mt-1 accent-indigo-600" defaultChecked />
                            <div className="ml-3">
                              <strong className="text-slate-900 text-xs font-bold block mb-0.5">Discharge Education Review</strong>
                              <p className="text-slate-500 text-xs leading-normal">Provide clear educational materials regarding warning flags for {patientInput.diagnosis}.</p>
                            </div>
                          </div>
                        </>
                      ) : (
                        <div className="bg-emerald-50 border border-emerald-100 p-5 rounded-xl text-center">
                          <span className="text-emerald-800 text-sm font-bold block mb-1">Standard Discharge Flow Approved</span>
                          <p className="text-slate-600 text-xs leading-relaxed max-w-md mx-auto font-medium">
                            The patient profile registers within optimal tolerances. Standard discharge instructions and scheduled primary care follow-up are sufficient. No extra high-frequency alerts triggered.
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                )}

              </div>

            </div>
          </div>
        )}

      </main>

      {/* Persistent Page Footer */}
      <footer className="border-t border-slate-200 bg-white p-6 text-center text-xs text-slate-500 shadow-inner">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4 font-medium">
          <p>© 2026 AegisReadmit AI Systems. Designed for medical data science analysis pipelines.</p>
          <div className="flex space-x-4">
            <span className="hover:text-slate-800 transition cursor-pointer">Accuracy Guarantee &ge; 70%</span>
            <span className="text-slate-300">|</span>
            <span className="hover:text-slate-800 transition cursor-pointer">HIPAA Compliant Simulator</span>
          </div>
        </div>
      </footer>

    </div>
  );
}