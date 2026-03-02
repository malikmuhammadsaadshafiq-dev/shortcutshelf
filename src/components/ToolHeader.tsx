import React from 'react';
import Link from 'next/link';

interface BreadcrumbItem {
  label: string;
  href?: string;
  isActive?: boolean;
}

interface ToolHeaderProps {
  breadcrumbs?: BreadcrumbItem[];
}

const defaultBreadcrumbs: BreadcrumbItem[] = [
  { label: 'Home', href: '/' },
  { label: 'ShortcutShelf', isActive: true }
];

export default function ToolHeader({ breadcrumbs = defaultBreadcrumbs }: ToolHeaderProps) {
  return (
    <header className="w-full bg-white border-b border-gray-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="mb-4">
          <ol className="flex items-center space-x-2 text-sm" style={{ fontFamily: 'DM Sans, sans-serif' }}>
            {breadcrumbs.map((item, index) => (
              <React.Fragment key={`${item.label}-${index}`}>
                {index > 0 && (
                  <li className="text-gray-400">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </li>
                )}
                <li>
                  {item.href && !item.isActive ? (
                    <Link 
                      href={item.href}
                      className="text-gray-500 hover:text-[#DC2626] transition-colors duration-200 font-medium"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <span className={item.isActive ? 'text-[#DC2626] font-semibold' : 'text-gray-900 font-semibold'}>
                      {item.label}
                    </span>
                  )}
                </li>
              </React.Fragment>
            ))}
          </ol>
        </nav>

        {/* Title Section */}
        <div className="space-y-2">
          <h1 
            className="text-3xl font-bold text-[#DC2626] tracking-tight"
            style={{ fontFamily: 'DM Sans, sans-serif' }}
          >
            ShortcutShelf
          </h1>
          <p 
            className="text-gray-600 text-base sm:text-lg max-w-2xl leading-relaxed"
            style={{ fontFamily: 'DM Sans, sans-serif' }}
          >
            Smart bookmark manager that validates iOS Shortcuts links and organizes them by compatibility version
          </p>
        </div>
      </div>
    </header>
  );
}