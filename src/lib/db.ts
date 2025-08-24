export type PieceType = "video" | "audio" | "note" | "article" | "image";

export type ProfileRole = "user" | "creator" | "verified" | "admin";

export type Profile = {
  id: string;
  handle: string;
  role: ProfileRole;
  credibilityScore: number;
};

export type Piece = {
  id: string;
  slug: string;
  type: PieceType;
  title: string;
  contentUrl?: string;
  contentText?: string;
  images?: string[];
  provider?: string;
  durationSeconds?: number;
  topicTitle?: string;
  tags: string[];
  location?: string;
  creatorId: string;
  visibility: "public" | "limited";
  createdAt: number;
};

export type AdCampaign = {
  id: string;
  name: string;
  type: "card" | "banner";
  assetUrl: string;
  title: string;
  ctaLabel: string;
  ctaUrl: string;
  targetFormats: PieceType[];
  targetTags: string[];
  targetLocations: string[];
  dailyCap: number;
  isActive: boolean;
  createdAt: number;
};

export type FeedItem =
  | { kind: "piece"; data: Piece }
  | { kind: "ad"; data: AdCampaign };

// In-memory store for hackathon MVP
const profiles: Profile[] = [];
const pieces: Piece[] = [];
const adCampaigns: AdCampaign[] = [];

function randomId(prefix: string) {
  return `${prefix}_${Math.random().toString(36).slice(2, 10)}`;
}

function slugify(input: string) {
  return input
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

export function seedDb() {
  if (pieces.length > 0) return; // already seeded
  // Seed profiles
  const creator: Profile = {
    id: randomId("u"),
    handle: "journews_demo",
    role: "verified",
    credibilityScore: 72,
  };
  profiles.push(creator);

  // Seed 10 pieces across formats
  const now = Date.now();
  const demoPieces: Omit<Piece, "id" | "slug" | "createdAt">[] = [
    {
      type: "video",
      title: "Sismo leve en Cusco: lo que sabemos",
      contentUrl:
        "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
      provider: "supabase",
      topicTitle: "Sismo en Cusco",
      tags: ["cusco", "peru", "sismo"],
      location: "Cusco, Perú",
      creatorId: creator.id,
      visibility: "public",
    },
    {
      type: "audio",
      title: "Resumen matutino 60s - Internacional",
      contentUrl:
        "https://interactive-examples.mdn.mozilla.net/media/cc0-audio/t-rex-roar.mp3",
      provider: "supabase",
      topicTitle: "Resumen del día",
      tags: ["resumen", "internacional"],
      location: "Lima, Perú",
      creatorId: creator.id,
      visibility: "public",
    },
    {
      type: "note",
      title: "Corte de agua programado en Miraflores",
      contentText:
        "La municipalidad informó corte de agua este lunes de 10am a 4pm en zonas de Miraflores.",
      topicTitle: "Corte de agua Miraflores",
      tags: ["lima", "servicios"],
      location: "Lima, Perú",
      creatorId: creator.id,
      visibility: "public",
    },
    {
      type: "article",
      title: "Claves del nuevo proyecto de transporte en Cusco",
      contentText:
        "El gobierno regional anunció una inversión significativa en transporte público...",
      topicTitle: "Transporte Cusco",
      tags: ["cusco", "transporte"],
      location: "Cusco, Perú",
      creatorId: creator.id,
      visibility: "public",
    },
    {
      type: "image",
      title: "Galería: Desfile cultural en la Plaza de Armas",
      images: [
        "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1080",
        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1080",
      ],
      topicTitle: "Desfile cultural Cusco",
      tags: ["cultura", "cusco"],
      location: "Cusco, Perú",
      creatorId: creator.id,
      visibility: "public",
    },
  ];

  for (let i = 0; i < 2; i++) {
    demoPieces.push({ ...demoPieces[0] });
    demoPieces.push({ ...demoPieces[1] });
    demoPieces.push({ ...demoPieces[2] });
  }

  demoPieces.forEach((p, idx) => {
    pieces.push({
      id: randomId("p"),
      slug: `${slugify(p.title)}-${idx + 1}`,
      createdAt: now - idx * 3600_000,
      ...p,
    });
  });

  // Seed ads
  const ad1: AdCampaign = {
    id: randomId("ad"),
    name: "Becas en Cusco",
    type: "card",
    assetUrl: "https://images.unsplash.com/photo-1523246191915-4fd9c3f1e549?w=1200",
    title: "Aplica a becas de estudio en Cusco",
    ctaLabel: "Aplicar",
    ctaUrl: "https://example.com/becas",
    targetFormats: ["video", "note", "article", "image", "audio"],
    targetTags: ["educación", "becas", "cusco"],
    targetLocations: ["Cusco"],
    dailyCap: 3,
    isActive: true,
    createdAt: now,
  };
  const ad2: AdCampaign = {
    id: randomId("ad"),
    name: "Turismo en el Valle Sagrado",
    type: "card",
    assetUrl: "https://images.unsplash.com/photo-1521292270410-a8c09fda2f94?w=1200",
    title: "Descubre el Valle Sagrado",
    ctaLabel: "Conocer",
    ctaUrl: "https://example.com/turismo",
    targetFormats: ["video", "image"],
    targetTags: ["turismo", "cusco"],
    targetLocations: [],
    dailyCap: 3,
    isActive: true,
    createdAt: now,
  };
  adCampaigns.push(ad1, ad2);
}

seedDb();

export const db = {
  profiles,
  pieces,
  adCampaigns,
};

export function listPieces(opts: {
  type?: PieceType | "all" | "mixed_text";
  cursor?: number; // timestamp ms; return older than cursor
  limit?: number;
}): { items: Piece[]; nextCursor: number | null } {
  const { type = "all", cursor, limit = 20 } = opts;
  let filtered = pieces
    .filter((p) => p.visibility === "public")
    .sort((a, b) => b.createdAt - a.createdAt);
  if (type === "mixed_text") {
    filtered = filtered.filter((p) => p.type === "note" || p.type === "article" || p.type === "image");
  } else if (type !== "all") {
    filtered = filtered.filter((p) => p.type === type);
  }
  if (cursor) {
    filtered = filtered.filter((p) => p.createdAt < cursor);
  }
  const slice = filtered.slice(0, limit);
  const nextCursor = slice.length === limit ? slice[slice.length - 1].createdAt : null;
  return { items: slice, nextCursor };
}

export function insertPiece(input: Omit<Piece, "id" | "slug" | "createdAt">): Piece {
  const id = randomId("p");
  const slug = `${slugify(input.title)}-${Math.random().toString(36).slice(2, 6)}`;
  const createdAt = Date.now();
  const piece: Piece = { id, slug, createdAt, ...input };
  pieces.unshift(piece);
  return piece;
}

export function getOrCreateProfileByHandle(handle: string, role: ProfileRole = "user"): Profile {
  let profile = profiles.find((p) => p.handle === handle);
  if (!profile) {
    profile = {
      id: randomId("u"),
      handle,
      role,
      credibilityScore: 0,
    };
    profiles.push(profile);
  }
  return profile;
}



