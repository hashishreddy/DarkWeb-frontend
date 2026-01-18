import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';

import { KeywordTrends } from './pages/KeywordTrends';

import { GroupedTitles } from './pages/GroupedTitles';
import { SourceSummary } from './pages/SourceSummary';
import { TimeTrends } from './pages/TimeTrends';

import { DailyDomains } from './pages/DailyDomains';
import { Admin } from "./pages/Admin";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-950 text-white flex">
        <Sidebar />
        <div className="flex-1 flex flex-col">
          <TopBar title="Dark Web Analytics Dashboard" />
          <main className="flex-1 p-8 overflow-auto">
            <Routes>

              <Route path="/keywords" element={<KeywordTrends />} />

              <Route path="/titles" element={<GroupedTitles />} />
              <Route path="/sources" element={<SourceSummary />} />
              <Route path="/trends" element={<TimeTrends />} />

              <Route path="/" element={<DailyDomains />} />
              <Route path="/admin" element={<Admin />} />
            </Routes>
          </main>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
