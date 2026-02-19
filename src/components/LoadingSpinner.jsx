/**
 * LoadingSpinner - Reusable loading indicator (Netflix-style red accent)
 */

export function LoadingSpinner({ className = '' }) {
  return (
    <div
      className={`w-12 h-12 border-4 border-netflix-red border-t-transparent rounded-full animate-spin ${className}`}
      role="status"
      aria-label="Loading"
    />
  )
}
