import { TrendingUp } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Header() {
  const avatarImage = PlaceHolderImages.find(p => p.id === 'avatar-1');
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <div className="mr-4 flex">
          <a href="/" className="mr-6 flex items-center space-x-2">
            <TrendingUp className="h-6 w-6 text-primary" />
            <span className="font-bold sm:inline-block">MarathonMind</span>
          </a>
        </div>
        <div className="flex flex-1 items-center justify-end space-x-2">
          <Avatar>
            {avatarImage && <AvatarImage src={avatarImage.imageUrl} alt="User Avatar" />}
            <AvatarFallback>RR</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  );
}
