export default function Dashboard() {
  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">Portfolio Overview</h2>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-panel p-6 rounded-lg border border-border overflow-hidden relative">
          <div className="absolute top-0 right-0 w-24 h-24 bg-accent/5 rounded-bl-full -mr-8 -mt-8"></div>
          <span className="text-sm font-medium text-textSecondary mb-2 block">Estimated Balance</span>
          <div className="text-3xl font-bold font-mono">0.00000000 <span className="text-lg text-textSecondary">BTC</span></div>
          <div className="text-sm text-textSecondary mt-2 font-mono">≈ $0.00</div>
        </div>
        
        <div className="bg-panel p-6 rounded-lg border border-border">
          <span className="text-sm font-medium text-textSecondary mb-2 block">Total Profit & Loss (30D)</span>
          <div className="text-3xl font-bold font-mono text-buy">+0.00 <span className="text-lg text-textSecondary">BTC</span></div>
          <div className="text-sm text-buy mt-2 font-mono">+0.00%</div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
         <div className="bg-panel rounded-lg border border-border p-6 h-64 flex flex-col">
           <h3 className="text-lg font-bold mb-4">Quick Buy/Sell</h3>
           <div className="flex-1 flex items-center justify-center text-textSecondary text-sm border border-dashed border-border rounded">
             Connect payment methods to seamlessly ramp fiat here.
           </div>
         </div>
         
         <div className="bg-panel rounded-lg border border-border p-6 h-64 flex flex-col">
           <div className="flex items-center justify-between mb-4">
             <h3 className="text-lg font-bold">Recent P2P Activity</h3>
             <a href="/p2p" className="text-accent text-sm font-medium hover:underline">View P2P Market</a>
           </div>
           <div className="flex-1 flex items-center justify-center text-textSecondary text-sm border border-dashed border-border rounded">
             No active P2P executions found.
           </div>
         </div>
      </div>
    </div>
  );
}
