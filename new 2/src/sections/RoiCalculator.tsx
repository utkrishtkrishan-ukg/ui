import { useState } from "react";
import { 
  CircleDollarSign, 
  Info, 
  TriangleAlert, 
  TrendingUp, 
  CalendarDays, 
  Shield 
} from "lucide-react";

const INDUSTRIES = [
  { id: 'healthcare', name: 'Healthcare', fraudRate: 0.05, source: 'HHS OIG Medicaid Fraud Report FY 2024' },
  { id: 'financial', name: 'Financial Services', fraudRate: 0.08, source: 'Global Banking Fraud Index 2024' },
  { id: 'ecommerce', name: 'E-commerce', fraudRate: 0.03, source: 'E-commerce Discrepancy Report 2024' },
  { id: 'social', name: 'Social Platforms', fraudRate: 0.12, source: 'Platform Identity Authenticity Study' },
];

const SIZES = [
  { id: 'small', name: 'Small (51-200 employees)', multiplier: 1.5, reason: 'increased exposure and operational complexity' },
  { id: 'medium', name: 'Medium (201-1000 employees)', multiplier: 1.2, reason: 'moderate cross-department risk exposure' },
  { id: 'large', name: 'Enterprise (1000+ employees)', multiplier: 1.0, reason: 'standardized institutional volume baseline' },
];

export default function RoiCalculator() {
  const [industryId, setIndustryId] = useState('healthcare');
  const [sizeId, setSizeId] = useState('small');
  
  const [imagesPerDay, setImagesPerDay] = useState(5000);
  const [costPerImage, setCostPerImage] = useState(500);

  const selectedIndustry = INDUSTRIES.find(i => i.id === industryId) || INDUSTRIES[0];
  const selectedSize = SIZES.find(s => s.id === sizeId) || SIZES[0];

  const fraudPerDay = imagesPerDay * selectedIndustry.fraudRate;
  const dailyRisk = fraudPerDay * costPerImage * selectedSize.multiplier;
  const monthlyRisk = dailyRisk * 30;
  const yearlyRisk = dailyRisk * 365;

  const formatCurrency = (val: number) => 
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);
  
  const formatNumber = (val: number) => 
    new Intl.NumberFormat('en-US').format(val);

  return (
    <section className="w-full relative bg-[#131f4a] py-24 px-6 overflow-hidden">
      {/* Subtle dotted background overlay */}
      <div 
        className="absolute inset-0 opacity-20 pointer-events-none" 
        style={{
          backgroundImage: 'radial-gradient(circle, #3366ff 1px, transparent 1px)',
          backgroundSize: '32px 32px'
        }}
      />

      <div className="max-w-[1100px] mx-auto relative z-10 flex flex-col items-center">
        
        {/* Header Section */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/20 bg-white/5 backdrop-blur-md mb-6">
            <CircleDollarSign className="w-4 h-4 text-white" />
            <span className="text-white text-[13px] font-bold tracking-wider uppercase">ROI Risk Calculator</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-[54px] font-extrabold tracking-tight text-white mb-6">
            How TruthScan Helps You Save
          </h2>
          <p className="text-white/80 text-lg md:text-xl max-w-2xl leading-relaxed">
            Discover how TruthScan helps you identify AI images risks early. Saving time,
            reducing costs, and protecting brand trust.
          </p>
        </div>

        {/* Calculator Main White Card */}
        <div className="w-full bg-white rounded-[24px] shadow-2xl p-6 md:p-10 text-gray-900 border border-gray-100">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
            {/* Industry Dropdown */}
            <div className="flex flex-col gap-2">
              <label className="text-[15px] font-semibold text-gray-700">Industry</label>
              <select 
                value={industryId}
                onChange={(e) => setIndustryId(e.target.value)}
                className="w-full appearance-none bg-white border border-gray-200 text-gray-900 text-[15px] rounded-lg px-4 py-3.5 outline-none focus:ring-2 focus:ring-[#3366ff] focus:border-transparent transition-all cursor-pointer bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20width%3D%2220%22%20height%3D%2220%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cpath%20d%3D%22M6%209L12%2015L18%209%22%20stroke%3D%22%239CA3AF%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%3C%2Fsvg%3E')] bg-[length:20px_20px] bg-[position:right_1rem_center] bg-no-repeat pr-10"
              >
                {INDUSTRIES.map(i => <option key={i.id} value={i.id}>{i.name}</option>)}
              </select>
              <div className="flex gap-3 items-start bg-blue-50/50 border border-blue-100/60 rounded-lg p-4 mt-2">
                <Info className="w-5 h-5 text-[#3366ff] flex-shrink-0 mt-0.5" />
                <p className="text-[14px] text-gray-600 leading-snug">
                  Industry fraud rate: <strong className="text-gray-800">{(selectedIndustry.fraudRate * 100).toFixed(1)}%</strong> of images contain fraud<br/>
                  <a href="#" className="text-[#3366ff] hover:underline flex items-center gap-1 mt-1">Source: {selectedIndustry.source}</a>
                </p>
              </div>
            </div>

            {/* Company Size Dropdown */}
            <div className="flex flex-col gap-2">
              <label className="text-[15px] font-semibold text-gray-700">Company Size</label>
              <select 
                value={sizeId}
                onChange={(e) => setSizeId(e.target.value)}
                className="w-full appearance-none bg-white border border-gray-200 text-gray-900 text-[15px] rounded-lg px-4 py-3.5 outline-none focus:ring-2 focus:ring-[#3366ff] focus:border-transparent transition-all cursor-pointer bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20width%3D%2220%22%20height%3D%2220%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cpath%20d%3D%22M6%209L12%2015L18%209%22%20stroke%3D%22%239CA3AF%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%3C%2Fsvg%3E')] bg-[length:20px_20px] bg-[position:right_1rem_center] bg-no-repeat pr-10"
              >
                {SIZES.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
              </select>
              <div className="flex gap-3 items-start bg-blue-50/50 border border-blue-100/60 rounded-lg p-4 mt-2">
                <Info className="w-5 h-5 text-[#3366ff] flex-shrink-0 mt-0.5" />
                <p className="text-[14px] text-gray-600 leading-snug">
                  Risk multiplier: <strong className="text-gray-800">{selectedSize.multiplier}x</strong> due to {selectedSize.reason}
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 mb-12">
            
            {/* Slider 1: Daily Images */}
            <div className="flex flex-col gap-4">
              <div className="flex justify-between items-center">
                <label className="text-[16px] font-medium text-gray-700">Daily Images Processed</label>
                <span className="text-2xl font-bold font-mono text-gray-900">{formatNumber(imagesPerDay)}</span>
              </div>
              <input 
                type="range" 
                min="100" 
                max="50000" 
                step="100"
                value={imagesPerDay}
                onChange={(e) => setImagesPerDay(Number(e.target.value))}
                className="w-full h-2.5 bg-gray-200 rounded-full appearance-none cursor-pointer outline-none slider-thumb-blue"
                style={{
                  background: `linear-gradient(to right, #3366ff 0%, #3366ff ${((imagesPerDay - 100) / 49900) * 100}%, #e5e7eb ${((imagesPerDay - 100) / 49900) * 100}%, #e5e7eb 100%)`
                }}
              />
              <div className="flex justify-between text-[13px] text-gray-500 font-medium">
                <span>100</span>
                <span>50,000</span>
              </div>
            </div>

            {/* Slider 2: Cost per Image */}
            <div className="flex flex-col gap-4">
              <div className="flex justify-between items-center">
                <label className="text-[16px] font-medium text-gray-700">Cost Per Fraudulent Image</label>
                <span className="text-2xl font-bold font-mono text-gray-900">{formatCurrency(costPerImage)}</span>
              </div>
              <input 
                type="range" 
                min="50" 
                max="10000" 
                step="50"
                value={costPerImage}
                onChange={(e) => setCostPerImage(Number(e.target.value))}
                className="w-full h-2.5 bg-gray-200 rounded-full appearance-none cursor-pointer outline-none slider-thumb-blue"
                style={{
                  background: `linear-gradient(to right, #3366ff 0%, #3366ff ${((costPerImage - 50) / 9950) * 100}%, #e5e7eb ${((costPerImage - 50) / 9950) * 100}%, #e5e7eb 100%)`
                }}
              />
              <div className="flex justify-between text-[13px] text-gray-500 font-medium">
                <span>$50</span>
                <span>$10,000</span>
              </div>
            </div>

          </div>

          {/* Results Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
            {/* Setup of cards array */}
            {[
              { label: 'Daily Risk', value: formatCurrency(dailyRisk), icon: <TriangleAlert className="w-5 h-5 text-white" /> },
              { label: 'Monthly Risk', value: formatCurrency(monthlyRisk), icon: <TrendingUp className="w-5 h-5 text-white" /> },
              { label: 'Yearly Risk', value: formatCurrency(yearlyRisk), icon: <CalendarDays className="w-5 h-5 text-white" /> },
              { label: 'Fraud / Day', value: formatNumber(Math.round(fraudPerDay)), icon: <Shield className="w-5 h-5 text-white" /> },
            ].map((card, idx) => (
              <div key={idx} className="border-t-4 border-t-[#3366ff] border border-gray-100 rounded-xl p-6 shadow-sm flex flex-col items-start hover:shadow-md transition-shadow">
                <div className="w-10 h-10 rounded-lg bg-[#3366ff] flex items-center justify-center mb-5 shadow-sm">
                  {card.icon}
                </div>
                <h4 className="text-gray-500 text-[15px] font-semibold mb-1">{card.label}</h4>
                <p className="text-3xl font-extrabold text-gray-900 font-mono tracking-tight">{card.value}</p>
              </div>
            ))}
          </div>

          {/* Dark CTA Bottom Box */}
          <div className="bg-[#101729] rounded-[20px] p-8 md:p-12 flex flex-col items-center text-center shadow-inner relative overflow-hidden">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 z-10">
              Protect Your Business with TruthScan
            </h3>
            <p className="text-gray-400 text-[16px] max-w-2xl leading-relaxed mb-8 z-10">
              Stop fraudulent images before they cost you. Our AI-powered verification catches
              manipulated content in real-time, saving you <strong className="text-white bg-[#3366ff]/20 px-2 py-0.5 rounded">{formatCurrency(yearlyRisk)}</strong> annually.
            </p>
            <div className="absolute inset-0 bg-gradient-to-t from-[#3366ff]/10 to-transparent pointer-events-none"></div>
          </div>

        </div>
      </div>
      
      {/* Slider extra Custom CSS injected here since range styling is complex natively */}
      <style>{`
        .slider-thumb-blue::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: #ffffff;
          border: 3px solid #3366ff;
          cursor: pointer;
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }
        .slider-thumb-blue::-moz-range-thumb {
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: #ffffff;
          border: 3px solid #3366ff;
          cursor: pointer;
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }
      `}</style>
    </section>
  );
}
