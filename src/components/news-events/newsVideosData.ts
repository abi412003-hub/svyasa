// Videos shown in the "Watch Video" section of the News & Events page.
// Order = play order. The carousel moves to the next video only when the
// current one has finished (file + YouTube). Instagram embeds can't report
// when they end, so keep Instagram reels at the end of the list.

export type NewsVideo =
  | {
      id: string;
      type: "file";
      title: string;
      src: string;
      poster?: string;
      orientation: "portrait" | "landscape";
    }
  | {
      id: string;
      type: "youtube";
      title: string;
      videoId: string;
      orientation: "portrait" | "landscape";
    }
  | {
      id: string;
      type: "instagram";
      title: string;
      reelId: string;
      orientation: "portrait";
    };

export const newsVideos: NewsVideo[] = [
  {
    id: "golden-jubilee-50-years",
    type: "file",
    title: "50 Years of S-VYASA — Golden Jubilee Journey",
    src: "/videos/svyasa-news-2026-11-30.mp4",
    poster: "/videos/svyasa-news-2026-11-30.jpg",
    orientation: "portrait",
  },
  {
    id: "pm-golden-jubilee-speech",
    type: "youtube",
    title: "PM Modi's speech at the Golden Jubilee Celebrations of Prashanti Kutiram",
    videoId: "BVOhphHfBo4",
    orientation: "landscape",
  },
  {
    id: "pm-yoga-curiosity-short",
    type: "youtube",
    title: "PM Modi recalls world leaders' curiosity for Yoga at Prashanti Kutiram",
    videoId: "2XXSEDDCS4Y",
    orientation: "portrait",
  },
  {
    id: "dd-india-golden-jubilee",
    type: "youtube",
    title: "PM Modi attends the Prashanti Kutiram Golden Jubilee Celebrations — DD India",
    videoId: "zYKN0ZOYJoU",
    orientation: "landscape",
  },
  {
    id: "news9-grand-welcome",
    type: "youtube",
    title: "PM Modi gets a grand welcome in Bengaluru for the Prashanti Kutiram Golden Jubilee — NEWS9 Live",
    videoId: "KBmGn2UKeVw",
    orientation: "landscape",
  },
  {
    id: "yoga-beyond-tradition",
    type: "youtube",
    title: "How Prashanti Kutiram is taking yoga beyond tradition",
    videoId: "0bYXgxLaBa0",
    orientation: "landscape",
  },
  {
    id: "thiruvananthapuram-campus-inauguration",
    type: "youtube",
    title: "Prime Minister inaugurates the S-VYASA Thiruvananthapuram campus — Reporter Live",
    videoId: "U2qMoWJ-YZc",
    orientation: "landscape",
  },
  {
    id: "instagram-reel",
    type: "instagram",
    title: "S-VYASA on Instagram",
    reelId: "DfrEn7eAElP",
    orientation: "portrait",
  },
];
