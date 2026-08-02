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
  const max = Math.max(...data.map((item) => item.cardsStudied));
  const trend =
    data.length > 1 ? data[data.length - 1].cardsStudied - data[0].cardsStudied : 0;

  // Custom tooltip
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="min-w-[130px] animate-fadeIn rounded-xl border border-white/50 bg-white/95 p-3 shadow-lg backdrop-blur-sm dark:border-slate-700/50 dark:bg-slate-800/95 sm:min-w-[140px] sm:p-4">
          <p className="mb-1 text-xs font-medium text-slate-600 dark:text-slate-300 sm:text-sm">
            {label}
          </p>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />
            <p className="text-base font-bold text-slate-900 dark:text-white sm:text-lg">
              {payload[0].value} cards
            </p>
          </div>
          <p className="mt-1 text-xs text-slate-400 dark:text-slate-400">
            {payload[0].value > average ? '📈 Above average' : '📉 Below average'}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="group relative overflow-hidden rounded-2xl border border-white/50 bg-white/80 p-4 shadow-xl shadow-slate-200/50 backdrop-blur-sm transition-all duration-500 hover:shadow-2xl hover:shadow-blue-200/30 dark:border-slate-700/50 dark:bg-slate-900/60 dark:shadow-black/20 dark:hover:shadow-blue-950/30 sm:p-6">
      {/* Decorative background */}
      <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-gradient-to-br from-blue-500/5 to-purple-500/5 blur-3xl transition-transform duration-700 group-hover:scale-150" />
      <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-gradient-to-tr from-purple-500/5 to-pink-500/5 blur-3xl transition-transform duration-700 group-hover:scale-150" />

      {/* Header with stats */}
      <div className="relative">
        <div className="mb-5 flex flex-col justify-between gap-4 sm:mb-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <div className="rounded-xl border border-blue-100/50 bg-gradient-to-br from-blue-50 to-purple-50 p-2.5 dark:border-blue-400/10 dark:from-blue-500/10 dark:to-purple-500/10">
              <TrendingUp className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <h3 className="text-base font-semibold text-slate-800 dark:text-white sm:text-lg">
                Study Progress
              </h3>
              <p className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
                <Calendar className="h-3.5 w-3.5" />
                Last 7 days
              </p>
            </div>
          </div>

          {/* Quick stats chips */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="rounded-lg border border-slate-200/50 bg-slate-50/80 px-2.5 py-1.5 backdrop-blur-sm dark:border-slate-700/50 dark:bg-slate-800/60 sm:px-3">
              <span className="text-xs text-slate-500 dark:text-slate-400">Total</span>
              <span className="ml-1.5 text-sm font-bold text-slate-800 dark:text-white">
                {totalStudied}
              </span>
            </div>
            <div className="rounded-lg border border-slate-200/50 bg-slate-50/80 px-2.5 py-1.5 backdrop-blur-sm dark:border-slate-700/50 dark:bg-slate-800/60 sm:px-3">
              <span className="text-xs text-slate-500 dark:text-slate-400">Avg</span>
              <span className="ml-1.5 text-sm font-bold text-slate-800 dark:text-white">
                {average}
              </span>
            </div>
            <div className="rounded-lg border border-slate-200/50 bg-slate-50/80 px-2.5 py-1.5 backdrop-blur-sm dark:border-slate-700/50 dark:bg-slate-800/60 sm:px-3">
              <span className="text-xs text-slate-500 dark:text-slate-400">Peak</span>
              <span className="ml-1.5 text-sm font-bold text-slate-800 dark:text-white">
                {max}
              </span>
            </div>
            <div
              className={`rounded-lg border px-2.5 py-1.5 sm:px-3 ${
                trend > 0
                  ? 'border-green-200/50 bg-green-50/80 dark:border-green-400/20 dark:bg-green-500/10'
                  : trend < 0
                    ? 'border-red-200/50 bg-red-50/80 dark:border-red-400/20 dark:bg-red-500/10'
                    : 'border-slate-200/50 bg-slate-50/80 dark:border-slate-700/50 dark:bg-slate-800/60'
              }`}
            >
              <span className="text-xs text-slate-500 dark:text-slate-400">Trend</span>
              <span
                className={`ml-1.5 text-sm font-bold ${
                  trend > 0
                    ? 'text-green-600 dark:text-green-400'
                    : trend < 0
                      ? 'text-red-600 dark:text-red-400'
                      : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {trend > 0 ? '↑' : trend < 0 ? '↓' : '→'} {Math.abs(trend)}
              </span>
            </div>
          </div>
        </div>

        {/* Chart */}
        <div className="h-56 w-full sm:h-72">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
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
                stroke="currentColor"
                vertical={false}
                className="text-slate-200 opacity-50 dark:text-slate-700"
              />

              <XAxis
                dataKey="date"
                stroke="currentColor"
                fontSize={12}
                axisLine={false}
                tickLine={false}
                dy={10}
                className="text-slate-400 dark:text-slate-500"
              />

              <YAxis
                stroke="currentColor"
                fontSize={12}
                axisLine={false}
                tickLine={false}
                dx={-10}
                allowDecimals={false}
                className="text-slate-400 dark:text-slate-500"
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
        <div className="relative mt-4 flex items-center justify-between border-t border-slate-200/50 pt-4 dark:border-slate-700/50">
          <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
            <span className="flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />
              Cards studied
            </span>
          </div>
          <div className="flex items-center gap-2">
            <BarChart3 className="h-3.5 w-3.5 text-slate-400 dark:text-slate-500" />
            <span className="text-xs text-slate-400 dark:text-slate-500">
              {data.length} days tracked
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};