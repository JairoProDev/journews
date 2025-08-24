export type PieceType = "video" | "audio" | "article" | "image";

export type ProfileRole = "user" | "creator" | "verified" | "admin";

export type Profile = {
  id: string;
  handle: string;
  name: string;
  role: ProfileRole;
  credibilityScore: number;
  avatar?: string;
};

export type Piece = {
  id: string;
  title: string;
  content: string;
  contentUrl?: string;
  type: PieceType;
  topicTitle?: string;
  tags: string[];
  images?: string[];
  creatorId: string;
  createdAt: Date;
  status: "draft" | "published" | "archived";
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
