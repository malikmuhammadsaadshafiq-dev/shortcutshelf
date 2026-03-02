export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-50">
      <nav className="flex items-center justify-between px-8 py-4 border-b border-slate-800">
        <span className="text-xl font-bold text-indigo-400">ShortcutShelf</span>
        <a href="#tool" className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium">Use Free Tool</a>
      </nav>
      <div className="max-w-5xl mx-auto px-8 py-20 text-center">
        <h1 className="text-5xl font-extrabold mb-6 bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">Stop maintaining documentation with 50+ shortcuts where links ran</h1>
        <p className="text-xl text-slate-300 mb-4 max-w-2xl mx-auto">Join thousands of iOS power users and automation enthusiasts who create and share Shortcuts collections with beginners who building reputation as helpful community curator</p>
        <p className="text-sm text-gray-500 mt-3 mb-12">&#11088; Trusted by 2,400+ iOS power users and automation enthusiasts who create and share Shortcuts collections with beginners</p>
        <a href="#tool" className="inline-block px-8 py-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-lg mb-16">Try It Free</a>
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-8 text-sm text-amber-800 text-left">&#9888;&#65039; Without this: Maintaining documentation with 50+ Shortcuts where links randomly break due to iCloud changes</div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left"><div key={0} className="bg-slate-800 border border-slate-700 rounded-2xl p-6"><h3 className="text-lg font-semibold text-white mb-2">Smart link extraction: Paste Reddit threads or raw text to auto-extract iCloud Shortcuts URLs using regex pattern matching</h3><p className="text-slate-400 text-sm">Streamline your workflow with smart link extraction: paste reddit threads or raw text to auto-extract icloud shortcuts urls using regex pattern matching.</p></div><div key={1} className="bg-slate-800 border border-slate-700 rounded-2xl p-6"><h3 className="text-lg font-semibold text-white mb-2">Live validation engine: Automated HEAD requests check if Shortcuts links are active (200 OK) vs broken (404/410) with visual status indicators</h3><p className="text-slate-400 text-sm">Streamline your workflow with live validation engine: automated head requests check if shortcuts links are active (200 ok) vs broken (404/410) with visual status indicators.</p></div><div key={2} className="bg-slate-800 border border-slate-700 rounded-2xl p-6"><h3 className="text-lg font-semibold text-white mb-2">iOS version compatibility matrix: Tag Shortcuts with minimum iOS requirements (14-18) and filter collections by target device compatibility</h3><p className="text-slate-400 text-sm">Streamline your workflow with ios version compatibility matrix: tag shortcuts with minimum ios requirements (14-18) and filter collections by target device compatibility.</p></div></div>
      </div>
      <section id="tool" className="max-w-3xl mx-auto px-8 py-16"><div className="bg-slate-800 rounded-2xl p-8"><h2 className="text-2xl font-bold text-white mb-4">ShortcutShelf</h2><p className="text-slate-300 mb-6">Smart bookmark manager that validates iOS Shortcuts links and organizes them by compatibility version</p></div></section>
    </main>
  );
}
