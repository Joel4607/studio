import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export const GeoAttendLogo = ({ className }: { className?: string }) => {
  const logoImage = PlaceHolderImages.find(img => img.id === 'logo');

  if (!logoImage) return null;

  return (
    <div className={`relative ${className}`}>
      <Image
        src={logoImage.imageUrl}
        alt={logoImage.description}
        width={40}
        height={40}
        data-ai-hint={logoImage.imageHint}
        className="rounded-full"
      />
    </div>
  );
};
