"use client"

export function Footer() {
  // Calculate year directly to avoid hydration mismatch
  const currentYear = new Date().getFullYear()
  const buildVersion = "v0.0.1"

  return (
    <footer className="w-full bg-slate-50 dark:bg-gray-900 border-t border-slate-200 dark:border-gray-700 px-6 py-4 text-sm text-slate-500 dark:text-gray-400 flex justify-between items-center mt-auto transition-colors duration-200">
      <div suppressHydrationWarning>
        {`© ${currentYear} Mansoft Limited. All rights reserved.`}
      </div>
      <div className="font-medium text-slate-600 dark:text-gray-300">
        ManHireAI {buildVersion}
      </div>
    </footer>
  )
}
