
import React, { createContext, useContext, useMemo, useState } from "react";
import type { Post } from "../components/PostCard";
import { seedPosts } from "./seedPosts";


type FeedStore = {
  posts: Post[];
  addPost: (post: Post) => void;
};

const FeedContext = createContext<FeedStore | null>(null);

const [posts, setPosts] = useState(() => seedPosts);



export function FeedProvider({ children }: { children: React.ReactNode }) {
  const [posts, setPosts] = useState<Post[]>(initialPosts);

  const addPost = (post: Post) => {
    setPosts((prev) => [post, ...prev]);
  };

  const value = useMemo(() => ({ posts, addPost }), [posts]);

  return <FeedContext.Provider value={value}>{children}</FeedContext.Provider>;
}

export function useFeedStore() {
  const ctx = useContext(FeedContext);
  if (!ctx) {
    throw new Error("useFeedStore must be used within FeedProvider");
  }
  return ctx;
}


