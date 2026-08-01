import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
} from 'recharts';
import { TrendingUp, Calendar, BarChart3 } from 'lucide-react';

interface ProgressData {
  date: string;
  cardsStudied: number;
}

interface ProgressChartProps {
  data: ProgressData[];
}

export const ProgressChart: React.FC<ProgressChartProps> = ({ data }) => {
  // Calculate statistics
  const totalStudied = data.reduce((sum, item) => sum + item.cardsStudied, 0);
  const average = Math.round(totalStudied / data.length);
  const max = Math.max(...data.map(item => item.cardsStudied));
  const trend = data.length > 1 ? 
    data[data.length - 1].cardsStudied - data[0].cardsStudied : 0;

  // Custom tooltip
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-lg border border-white/50 p-4 min-w-[140px] animate-fadeIn">
          <p className="text-sm font-medium text-slate-600 mb-1">{label}</p>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />
            <p className="text-lg font-bold text-slate-900">
              {payload[0].value} cards
            </p>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            {payload[0].value > average ? '📈 Above average' : '📉 Below average'}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="group relative overflow-hidden bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl shadow-slate-200/50 p-6 border border-white/50 hover:shadow-2xl hover:shadow-blue-200/30 transition-all duration-500">
      {/* Decorative background */}
      <div className="absolute -top-20 -right-20 w-64 h-64 bg-gradient-to-br from-blue-500/5 to-purple-500/5 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700" />
      <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-gradient-to-tr from-purple-500/5 to-pink-500/5 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700" />

      {/* Header with stats */}
      <div className="relative">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl border border-blue-100/50">
              <TrendingUp className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-slate-800">Study Progress</h3>
              <p className="text-sm text-slate-500 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                Last 7 days
              </p>
            </div>
          </div>
          
          {/* Quick stats chips */}
          <div className="flex items-center gap-2 flex-wrap">
            <div className="px-3 py-1.5 bg-slate-50/80 backdrop-blur-sm rounded-lg border border-slate-200/50">
              <span className="text-xs text-slate-500">Total</span>
              <span className="ml-1.5 text-sm font-bold text-slate-800">{totalStudied}</span>
            </div>
            <div className="px-3 py-1.5 bg-slate-50/80 backdrop-blur-sm rounded-lg border border-slate-200/50">
              <span className="text-xs text-slate-500">Avg</span>
              <span className="ml-1.5 text-sm font-bold text-slate-800">{average}</span>
            </div>
            <div className="px-3 py-1.5 bg-slate-50/80 backdrop-blur-sm rounded-lg border border-slate-200/50">
              <span className="text-xs text-slate-500">Peak</span>
              <span className="ml-1.5 text-sm font-bold text-slate-800">{max}</span>
            </div>
            <div className={`px-3 py-1.5 rounded-lg border ${
              trend > 0 ? 'bg-green-50/80 border-green-200/50' : 
              trend < 0 ? 'bg-red-50/80 border-red-200/50' : 
              'bg-slate-50/80 border-slate-200/50'
            }`}>
              <span className="text-xs text-slate-500">Trend</span>
              <span className={`ml-1.5 text-sm font-bold ${
                trend > 0 ? 'text-green-600' : 
                trend < 0 ? 'text-red-600' : 
                'text-slate-600'
              }`}>
                {trend > 0 ? '↑' : trend < 0 ? '↓' : '→'} {Math.abs(trend)}
              </span>
            </div>
          </div>
        </div>

        {/* Chart */}
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart 
              data={data}
              margin={{ top: 10, right: 10, left: -10, bottom: 0 }}
            >
              <defs>
                <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="strokeGradient" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#3b82f6" />
                  <stop offset="100%" stopColor="#8b5cf6" />
                </linearGradient>
              </defs>
              
              <CartesianGrid 
                strokeDasharray="4 4" 
                stroke="#e5e7eb" 
                vertical={false}
                className="opacity-50"
              />
              
              <XAxis 
                dataKey="date" 
                stroke="#94a3b8" 
                fontSize={12}
                axisLine={false}
                tickLine={false}
                dy={10}
              />
              
              <YAxis 
                stroke="#94a3b8" 
                fontSize={12}
                axisLine={false}
                tickLine={false}
                dx={-10}
                allowDecimals={false}
              />
              
              <Tooltip content={<CustomTooltip />} />
              
              {/* Area fill under the line */}
              <Area
                type="monotone"
                dataKey="cardsStudied"
                stroke="none"
                fill="url(#colorGradient)"
                fillOpacity={1}
              />
              
              {/* Main line with gradient */}
              <Line
                type="monotone"
                dataKey="cardsStudied"
                stroke="url(#strokeGradient)"
                strokeWidth={3}
                dot={{
                  fill: 'white',
                  stroke: '#3b82f6',
                  strokeWidth: 2.5,
                  r: 5,
                }}
                activeDot={{
                  fill: '#3b82f6',
                  stroke: 'white',
                  strokeWidth: 3,
                  r: 7,
                  className: 'animate-pulse',
                }}
                animationDuration={1500}
                animationEasing="ease-in-out"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Bottom stats bar */}
        <div className="relative mt-4 pt-4 border-t border-slate-200/50 flex items-center justify-between">
          <div className="flex items-center gap-4 text-xs text-slate-500">
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />
              Cards studied
            </span>
          </div>
          <div className="flex items-center gap-2">
            <BarChart3 className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-xs text-slate-400">
              {data.length} days tracked
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};