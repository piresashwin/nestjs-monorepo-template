import { useState } from 'react';
import { IdentityPage } from './features/identity/pages/identity-page';

function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center font-bold">T</div>
            <h1 className="text-xl font-bold tracking-tight">TradeX <span className="text-blue-500">Template</span></h1>
          </div>
          <nav className="flex gap-4">
            <button className="text-sm font-medium hover:text-blue-400 transition-colors">Users</button>
            <button className="text-sm font-medium text-slate-400 hover:text-slate-200 transition-colors">Settings</button>
          </nav>
        </div>
      </header>
      
      <main className="container mx-auto px-4 py-8">
        <IdentityPage />
      </main>
    </div>
  );
}

export default App;
