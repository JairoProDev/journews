export type FeatureFlags = {
  AI_METADATA: boolean;
  TOPIC_HUB: boolean;
  STREAMING_PRO: boolean;
};

export const featureFlags: FeatureFlags = {
  AI_METADATA: process.env.NEXT_PUBLIC_FF_AI_METADATA === "true",
  TOPIC_HUB: process.env.NEXT_PUBLIC_FF_TOPIC_HUB === "true",
  STREAMING_PRO: process.env.NEXT_PUBLIC_FF_STREAMING_PRO === "true",
};


