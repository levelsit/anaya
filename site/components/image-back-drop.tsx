type ImageWithBackdropProps = {
    imageUrl: string;
    backdropColor?: string;
    offset?: number;
    className?: string;
    alt?: string;
  };
  
  export default function ImageWithBackdrop({
    imageUrl,
    backdropColor = '#E6C27A',
    offset = 14,
    className = '',
    alt = '',
  }: ImageWithBackdropProps) {
    return (
      <div className={`relative ${className}`}>
        {/* Backdrop */}
        <div
          className="absolute rounded-xl z-0"
          style={{
            width: `calc(100% - ${offset}px)`,
            height: `calc(100% - ${offset}px)`,
            backgroundColor: backdropColor,
            bottom: 0,
            left: 0,
          }}
        />
  
        {/* Image */}
        <img
          src={imageUrl}
          alt={alt}
          className="absolute rounded-xl object-cover z-10"
          style={{
            width: `calc(100% - ${offset}px)`,
            height: `calc(100% - ${offset}px)`,
            top: 0,
            right: 0,
          }}
        />
      </div>
    );
  }
  