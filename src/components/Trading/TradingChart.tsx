'use client';
import { useEffect, useRef } from 'react';
import { createChart, ColorType, IChartApi, CandlestickData, Time } from 'lightweight-charts';

/**
 * Advanced Candlestick Chart for PayNa Spot Trading.
 * Uses TradingView Lightweight Charts.
 */
export default function TradingChart() {
  const chartContainerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<IChartApi | null>(null);

  useEffect(() => {
    if (!chartContainerRef.current) return;

    const handleResize = () => {
      chartRef.current?.applyOptions({ width: chartContainerRef.current?.clientWidth });
    };

    const chart = createChart(chartContainerRef.current, {
      layout: {
        background: { type: ColorType.Solid, color: '#0d0e14' },
        textColor: '#848E9C',
      },
      grid: {
        vertLines: { color: 'rgba(43, 49, 57, 0.5)' },
        horzLines: { color: 'rgba(43, 49, 57, 0.5)' },
      },
      width: chartContainerRef.current.clientWidth,
      height: 480,
      timeScale: {
        borderColor: '#2b3139',
        timeVisible: true,
        secondsVisible: false,
      },
    });

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const candleSeries = (chart as any).addCandlestickSeries({
      upColor: '#0ecb81',
      downColor: '#f6465d',
      borderVisible: false,
      wickUpColor: '#0ecb81',
      wickDownColor: '#f6465d',
    });

    // Mock initial data
    const data: CandlestickData<Time>[] = [];
    const baseTime = Math.floor(Date.now() / 1000) - 100 * 60;
    for (let i = 0; i < 100; i++) {
        const open = 68430 + Math.random() * 100;
        const close = open + (Math.random() - 0.5) * 50;
        data.push({
            time: (baseTime + i * 60) as Time,
            open,
            high: Math.max(open, close) + Math.random() * 20,
            low: Math.min(open, close) - Math.random() * 20,
            close,
        });
    }

    candleSeries.setData(data);
    chartRef.current = chart;

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      chart.remove();
    };
  }, []);

  return (
    <div className="relative w-full h-full bg-[#0d0e14] border border-border rounded-lg overflow-hidden">
      <div ref={chartContainerRef} className="w-full" />
      
      {/* Chart Overlay Controls */}
      <div className="absolute top-4 left-4 z-10 flex gap-2">
         {['1m', '5m', '15m', '1h', '4h', '1d'].map(t => (
           <button key={t} className="px-2 py-0.5 rounded text-[0.65rem] font-bold bg-panel border border-border text-textSecondary hover:text-accent hover:border-accent/50 transition-colors">
             {t}
           </button>
         ))}
      </div>

      <div className="absolute top-4 right-4 z-10">
         <span className="text-[0.65rem] font-mono text-textSecondary uppercase tracking-widest">Live BTC/USDT</span>
      </div>
    </div>
  );
}
