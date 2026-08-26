import React from 'react';
import { Heart } from 'lucide-react';
import { InstagramIcon } from '../ui/Icons';

export const InstagramSection: React.FC = () => {
  const posts = [
    {
      id: 1,
      image: "/images/instagram/instagram-01.jpg",
      likes: 428,
      caption: "Morning bloom routine with fresh Oriental Lilies 🌷 #lilyflorist",
    },
    {
      id: 2,
      image: "/images/instagram/instagram-02.jpg",
      likes: 612,
      caption: "Blush romance for a special 10th wedding anniversary ✨",
    },
    {
      id: 3,
      image: "/images/instagram/instagram-03.jpg",
      likes: 890,
      caption: "Peonies are officially in season! Limited batch daily 🌸",
    },
    {
      id: 4,
      image: "/images/instagram/instagram-04.jpg",
      likes: 345,
      caption: "Pastel tulips bringing sunshine to this graduation season 🎓",
    },
    {
      id: 5,
      image: "/images/instagram/instagram-05.jpg",
      likes: 521,
      caption: "White serenity for an intimate garden wedding 🕊️",
    },
    {
      id: 6,
      image: "/images/instagram/instagram-06.jpg",
      likes: 489,
      caption: "Handcrafted bouquets ready for same-day delivery today 🌿",
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-lily-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-12 space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-lily-natural-green">
            <InstagramIcon className="w-4 h-4" />
            <span>@lilyflorist</span>
          </div>
          <h2 className="font-serif text-3xl md:text-4xl text-lily-charcoal font-normal">
            Follow Our Floral Stories
          </h2>
          <p className="text-xs md:text-sm text-lily-muted">
            See more flowers, moments, and inspiration from Lily Florist on Instagram.
          </p>
        </div>

        {/* 6-Grid Images */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4">
          {posts.map((post) => (
            <a
              key={post.id}
              href="https://instagram.com/lilyflorist"
              target="_blank"
              rel="noreferrer"
              className="group relative aspect-square rounded-2xl overflow-hidden bg-white shadow-soft block"
            >
              <img
                src={post.image}
                alt={post.caption}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-lily-charcoal/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-3 text-center text-white">
                <InstagramIcon className="w-6 h-6 text-lily-pink mb-2" />
                <div className="flex items-center gap-1 text-xs font-semibold">
                  <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500" />
                  <span>{post.likes}</span>
                </div>
                <p className="text-[10px] line-clamp-2 text-white/80 mt-1 font-light">
                  {post.caption}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
