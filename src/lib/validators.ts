import { z } from "zod";

export const createPieceSchema = z
  .object({
    type: z.enum(["video", "audio", "note", "article", "image"]),
    title: z.string().min(3).max(200),
    contentUrl: z.string().url().optional(),
    contentText: z.string().optional(),
    images: z.array(z.string().url()).optional(),
    topicTitle: z.string().max(120).optional(),
    tags: z.array(z.string()).max(10).default([]),
    location: z.string().max(120).optional(),
  })
  .refine(
    (v) => {
      if (v.type === "video" || v.type === "audio") return !!v.contentUrl;
      if (v.type === "image") return Array.isArray(v.images) && v.images.length > 0;
      if (v.type === "note" || v.type === "article") return !!v.contentText;
      return false;
    },
    { message: "Content fields do not match selected type" }
  );

export type CreatePieceInput = z.infer<typeof createPieceSchema>;


