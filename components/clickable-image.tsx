'use client'

interface ClickableImageProps {
  src: string
  alt: string
  className?: string
  caption?: string
  onClick: () => void
}

export function ClickableImage({ src, alt, className = '', caption, onClick }: ClickableImageProps) {
  return (
    <div 
      className={`relative rounded-lg overflow-hidden group cursor-pointer ${className}`}
      onClick={onClick}
    >
      <img 
        src={src} 
        alt={alt} 
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
        <div className="bg-white/90 rounded-full p-3">
          <svg className="w-6 h-6 text-accent-bright" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
          </svg>
        </div>
      </div>
      {caption && (
        <p className="absolute bottom-3 left-3 text-white text-xs font-medium drop-shadow-lg">
          {caption}
        </p>
      )}
    </div>
  )
}
