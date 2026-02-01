import * as React from "react";
import { seedPosts } from "./seedPosts";

export type PostType = "video" | "audio" | "image";

export type Post = {
  id: string;
  type: PostType;
  caption: string;
  category: string;
  username: string;
  quartier: string;
  likes: number;
  stars: number;
  shares: number;
  videoUri?: string;
  audioUri?: string;
  imageUri?: string;
};

type FeedStore = {
  posts: Post[];
  addPost: (post: Post) => void;
};

const FeedContext = React.createContext<FeedStore | null>(null);

const initialPosts: Post[] = seedPosts as Post[];

export function FeedProvider({ children }: { children: React.ReactNode }) {
  const [posts, setPosts] = React.useState<Post[]>(initialPosts);

  const addPost = React.useCallback((post: Post) => {
    setPosts((prev) => [post, ...prev]);
  }, []);

  const value = React.useMemo(() => ({ posts, addPost }), [posts, addPost]);

  return <FeedContext.Provider value={value}>{children}</FeedContext.Provider>;
}

export function useFeedStore() {
  const ctx = React.useContext(FeedContext);
  if (!ctx) throw new Error("useFeedStore must be used within FeedProvider");
  return ctx;
}
