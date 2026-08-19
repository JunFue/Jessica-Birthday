export interface Greeting {
  id: string;
  created_at: string;
  sender_name: string;
  message: string;
  favorite_memory: string | null;
  avatar_color: string;
}

export interface ActionResult {
  success: boolean;
  error?: string;
}

export type AvatarColor =
  | "rose"
  | "amber"
  | "violet"
  | "emerald"
  | "sky"
  | "fuchsia";

export const AVATAR_COLORS: Record<AvatarColor, string> = {
  rose: "from-rose-400 to-pink-600",
  amber: "from-amber-400 to-orange-600",
  violet: "from-violet-400 to-purple-600",
  emerald: "from-emerald-400 to-teal-600",
  sky: "from-sky-400 to-blue-600",
  fuchsia: "from-fuchsia-400 to-pink-600",
};

export const GALLERY_IMAGES = [
  { src: "/jess/1344731e-fc03-4896-990b-9d700fde5fc5.jpg", caption: "Glow & Serenity", span: "col-span-2 row-span-2" },
  { src: "/jess/47976d03-3e7b-4a3a-b050-5678bb42fc10.jpg", caption: "Candid Joy", span: "col-span-1 row-span-1" },
  { src: "/jess/768c6efc-7ae2-4c16-bcfe-c0710decd1a3.jpg", caption: "Golden Moments", span: "col-span-1 row-span-1" },
  { src: "/jess/871b57b8-2fe9-4427-9f14-bf37a2342d54.jpg", caption: "Unforgettable", span: "col-span-1 row-span-2" },
  { src: "/jess/8c5c0597-346c-4db2-9045-5e663bfb8c4d.jpg", caption: "Sweet Smile", span: "col-span-1 row-span-1" },
  { src: "/jess/939949a1-05b9-42a5-bae1-b0206d2b29c8.jpg", caption: "Cheers to You!", span: "col-span-1 row-span-1" },
  { src: "/jess/a7481d8e-b260-415b-8293-ca680b8cb919.jpg", caption: "Captivating", span: "col-span-2 row-span-1" },
  { src: "/jess/b5949061-3dca-436a-90ab-7336bebc20d9.jpg", caption: "A Perfect Vibe", span: "col-span-1 row-span-1" },
  { src: "/jess/cc8abbf6-0443-48c4-abee-5e8f0d9ba659.jpg", caption: "Sunny Mood", span: "col-span-1 row-span-1" },
  { src: "/jess/fe769c79-597b-48bb-a225-fe559662e666.jpg", caption: "Gorgeous", span: "col-span-2 row-span-2" },
];
