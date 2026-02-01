import * as React from "react";
import { View, StyleSheet, Dimensions, Image } from "react-native";
import { Audio, Video, ResizeMode } from "expo-av";
import { Feather } from "@expo/vector-icons";
import AppText from "./AppText";
import { colors } from "../theme/colors";

const { height } = Dimensions.get("window");

export default function PostCard({ post, isActive }: any) {
  const soundRef = React.useRef<Audio.Sound | null>(null);
  const videoRef = React.useRef<Video | null>(null);

  // AUDIO (unchanged)
  React.useEffect(() => {
    let mounted = true;

    async function stop() {
      if (soundRef.current) {
        await soundRef.current.stopAsync();
        await soundRef.current.unloadAsync();
        soundRef.current = null;
      }
    }

    async function play() {
      if (!post?.audioUri) return;
      const { sound } = await Audio.Sound.createAsync(
        { uri: post.audioUri },
        { shouldPlay: true }
      );
      if (!mounted) {
        await sound.unloadAsync();
        return;
      }
      soundRef.current = sound;
    }

    if (post?.type === "audio") {
      if (isActive) play();
      else stop();
    } else {
      stop();
    }

    return () => {
      mounted = false;
      stop();
    };
  }, [isActive, post?.type, post?.audioUri]);

  // VIDEO: pause when not active (extra safety)
  React.useEffect(() => {
    (async () => {
      if (post?.type !== "video") return;
      if (!videoRef.current) return;

      try {
        if (isActive) {
          await videoRef.current.playAsync();
        } else {
          await videoRef.current.pauseAsync();
        }
      } catch {}
    })();
  }, [isActive, post?.type]);

  return (
    <View style={styles.container}>
      {/* MEDIA LAYER */}
      {post?.type === "image" && post?.imageUri ? (
        <Image source={{ uri: post.imageUri }} style={styles.media} resizeMode="cover" />
      ) : post?.type === "video" && post?.videoUri ? (
        <Video
          ref={(r) => (videoRef.current = r)}
          source={{ uri: post.videoUri }}
          style={styles.media}
          resizeMode={ResizeMode.COVER}
          isLooping
          shouldPlay={isActive}
          useNativeControls={false}
        />
      ) : (
        <View style={styles.center}>
          <Feather
            name={
              post?.type === "audio" ? "volume-2" :
              post?.type === "image" ? "image" :
              "video"
            }
            size={56}
            color="rgba(246,196,69,0.95)"
          />
          <AppText style={styles.label}>{String(post?.type ?? "post").toUpperCase()}</AppText>
        </View>
      )}

      {/* TEXT OVERLAY */}
      <View style={styles.bottom}>
        <AppText style={styles.user}>@{post?.username ?? "user"}</AppText>
        {post?.caption ? <AppText style={styles.caption}>{post.caption}</AppText> : null}
        <AppText style={styles.meta}>
          {post?.quartier ?? "Quartier"} · {post?.category ?? "INFO"}
        </AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { height, width: "100%", backgroundColor: colors.bg },
  media: { ...StyleSheet.absoluteFillObject },
  center: { alignItems: "center", justifyContent: "center", flex: 1 },
  label: { marginTop: 12, fontWeight: "900", letterSpacing: 2, color: colors.text2 },
  bottom: {
    position: "absolute",
    bottom: 110,
    left: 18,
    right: 18,
    backgroundColor: "rgba(0,0,0,0.22)",
    borderRadius: 18,
    padding: 12,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
  },
  user: { fontWeight: "900", fontSize: 14, color: colors.text },
  caption: { marginTop: 6, fontWeight: "700", color: colors.text },
  meta: { marginTop: 4, color: colors.muted, fontSize: 12, fontWeight: "800" },
});
