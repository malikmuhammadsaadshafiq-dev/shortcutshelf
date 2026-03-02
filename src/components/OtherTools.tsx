import Link from 'next/link'

interface Tool {
  slug: string
  name: string
  description: string
  icon: React.ReactNode
}

const tools: Tool[] = [
  {
    slug: 'link-validator',
    name: 'Link Validator',
    description: 'Instantly verify if iCloud Shortcuts URLs are active (200 OK) or broken (404) before sharing with your community.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    )
  },
  {
    slug: 'batch-extractor',
    name: 'Batch Extractor',
    description: 'Paste Reddit threads or raw text to auto-extract iCloud Shortcuts URLs using smart regex pattern matching.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.121 14.121L19 19m-7-7l7-7m-7 7l-2.879 2.879M12 12L9.121 9.121m0 5.758a3 3 0 10-4.243 4.243 3 3 0 004.243-4.243zm0-5.758a3 3 0 10-4.243-4.243 3 3 0 004.243 4.243z" />
      </svg>
    )
  },
  {
    slug: 'version-matrix',
    name: 'Version Matrix',
    description: 'Tag Shortcuts with minimum iOS requirements (14-18) and filter collections by target device compatibility.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
      </svg>
    )
  },
  {
    slug: 'backup-studio',
    name: 'Backup Studio',
    description: 'Export your entire Shortcuts collection to JSON or CSV for offline backup and disaster recovery.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
      </svg>
    )
  },
  {
    slug: 'markdown-studio',
    name: 'Markdown Studio',
    description: 'Generate beautiful markdown documentation for GitHub wikis and Reddit posts with compatibility tables.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    )
  },
  {
    slug: 'compatibility-scanner',
    name: 'Compatibility Scanner',
    description: 'Check which Shortcuts in your library will actually run on your current iOS version before updating.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    )
  }
]

export default function OtherTools() {
  return (
    <section className="w-full py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-900 font-sans mb-3">
            Free iOS Shortcuts Tools
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto font-sans">
            Professional utilities trusted by 50,000+ automation enthusiasts to maintain bulletproof Shortcuts collections
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tools.map((tool) => (
            <Link
              key={tool.slug}
              href={`/tools/${tool.slug}`}
              className="group block bg-white rounded-2xl border border-gray-200 p-6 shadow-sm hover:shadow-lg hover:border-[#DC2626]/30 transition-all duration-200"
            >
              <div className="w-12 h-12 rounded-xl bg-[#DC2626]/10 text-[#DC2626] flex items-center justify-center mb-4 group-hover:bg-[#DC2626] group-hover:text-white transition-colors duration-200">
                {tool.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2 font-sans group-hover:text-[#DC2626] transition-colors">
                {tool.name}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed font-sans">
                {tool.description}
              </p>
              <div className="mt-4 flex items-center text-[#DC2626] text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                Try it free
                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}