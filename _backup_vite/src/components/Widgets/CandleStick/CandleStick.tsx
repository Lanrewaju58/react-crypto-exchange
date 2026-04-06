import { useState, useEffect } from 'react';
import ReactApexChart from 'react-apexcharts';

const generateData = () => {
  const data = [];
  let basePrice = 68432.10;
  const now = new Date().getTime();
  
  for (let i = 0; i < 60; i++) {
    const open = basePrice + (Math.random() - 0.5) * 100;
    const high = open + Math.random() * 50;
    const low = open - Math.random() * 50;
    const close = (open + high + low) / 3 + (Math.random() - 0.5) * 40;
    
    data.push({
      x: now - (60 - i) * 60000,
      y: [open.toFixed(2), high.toFixed(2), low.toFixed(2), close.toFixed(2)]
    });
    basePrice = close;
  }
  return data;
};

const CandleStick: React.FC = () => {
  const [series, setSeries] = useState<any[]>([]);

  useEffect(() => {
    setSeries([{ data: generateData() }]);
    
    const interval = setInterval(() => {
      setSeries(prev => {
        const lastCandle = prev[0].data[prev[0].data.length - 1];
        const newClose = parseFloat(lastCandle.y[3]) + (Math.random() - 0.5) * 10;
        const updatedLast = {
          ...lastCandle,
          y: [lastCandle.y[0], Math.max(lastCandle.y[1], newClose), Math.min(lastCandle.y[2], newClose), newClose.toFixed(2)]
        };
        return [{ data: [...prev[0].data.slice(0, -1), updatedLast] }];
      });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const options: any = {
    chart: {
      type: 'candlestick',
      toolbar: { show: false },
      animations: { enabled: false },
      background: 'transparent',
      sparkline: { enabled: false },
      offsetY: -10
    },
    theme: { mode: 'dark' },
    plotOptions: {
      candlestick: {
        colors: {
          upward: '#0ecb81',
          downward: '#f6465d'
        },
        wick: { useFillColor: true }
      }
    },
    grid: {
      show: true,
      borderColor: '#1e2329',
      strokeDashArray: 2,
      position: 'back',
      xaxis: { lines: { show: true } },
      yaxis: { lines: { show: true } },
      padding: { left: 10, right: 10, top: 0, bottom: 0 }
    },
    xaxis: {
      type: 'datetime',
      labels: {
        style: { colors: '#848e9c', fontSize: '10px', fontWeight: 600 },
        datetimeUTC: false
      },
      axisBorder: { show: false },
      axisTicks: { show: false },
      crosshairs: {
        show: true,
        stroke: { color: '#848e9c', width: 1, dashArray: 3 }
      }
    },
    yaxis: {
      opposite: true,
      labels: {
        style: { colors: '#848e9c', fontSize: '10px', fontWeight: 600 },
        formatter: (val: number) => val.toLocaleString()
      }
    },
    tooltip: {
      theme: 'dark',
      custom: ({ seriesIndex, dataPointIndex, w }: any) => {
        const o = w.globals.seriesCandleO[seriesIndex][dataPointIndex];
        const h = w.globals.seriesCandleH[seriesIndex][dataPointIndex];
        const l = w.globals.seriesCandleL[seriesIndex][dataPointIndex];
        const c = w.globals.seriesCandleC[seriesIndex][dataPointIndex];
        return `
          <div style="padding: 10px; background: #181a20; border: 1px solid #1e2329; font-size: 11px; font-weight: 600;">
            <div style="color: #848e9c">O: <span style="color: #fff">${o}</span></div>
            <div style="color: #848e9c">H: <span style="color: #fff">${h}</span></div>
            <div style="color: #848e9c">L: <span style="color: #fff">${l}</span></div>
            <div style="color: #848e9c">C: <span style="color: #fff">${c}</span></div>
          </div>
        `;
      }
    }
  };

  return (
    <div style={{ width: '100%', height: '100%', minHeight: '400px' }}>
      {series.length > 0 && (
        <ReactApexChart
          options={options}
          series={series}
          type="candlestick"
          height="100%"
        />
      )}
    </div>
  );
};

export default CandleStick;
