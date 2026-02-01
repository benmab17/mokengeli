import * as React from "react";
import { View, StyleSheet, Dimensions, Image, Pressable } from "react-native";
import { Audio, Video, ResizeMode } from "expo-av";
import { Feather } from "@expo/vector-icons";
import AppText from "./AppText";
import { colors } from "../theme/colors";

const { height } = Dimensions.get("window");

export default function PostCard({ post, isActive }: any) {
  const soundRef = React.useRef<Audio.Sound | null>(null);
  const videoRef = React.useRef<Video | null>(null);

  const [muted, setMuted] = React.useState(true);
  const [following, setFollowing] = React.useState(false);

  // AUDIO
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
      if (!post?.audioUri || muted) return;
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
  }, [isActive, post?.type, post?.audioUri, muted]);

  // VIDEO
  React.useEffect(() => {
    (async () => {
      if (post?.type !== "video") return;
      if (!videoRef.current) return;
      try {
        await videoRef.current.setIsMutedAsync(muted);
        if (isActive) await videoRef.current.playAsync();
        else await videoRef.current.pauseAsync();
      } catch {}
    })();
  }, [isActive, post?.type, muted]);

  const category = String(post?.category ?? "INFO").toUpperCase();
  const quartier = String(post?.quartier ?? "Quartier");
  const likes = post?.likes ?? 0;
  const stars = post?.stars ?? 0;
  const shares = post?.shares ?? 0;
  const comments = post?.comments ?? 0;

  return (
    <View style={styles.container}>
      {/* MEDIA */}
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
          <Feather name="volume-2" size={56} color="rgba(246,196,69,0.95)" />
          <AppText style={styles.label}>AUDIO</AppText>
        </View>
      )}

      {/* TOP BAR: left quartier + right search/bell/mute */}
      <View style={styles.topBar}>
        <View style={styles.topLeft}>
          <Feather name="map-pin" size={16} color={colors.accent} />
          <AppText style={styles.topText}>{quartier}</AppText>
        </View>

        <View style={styles.topRight}>
          <Pressable style={styles.iconBtn} hitSlop={10}>
            <Feather name="search" size={20} color={colors.text} />
          </Pressable>

          <Pressable style={styles.iconBtn} hitSlop={10}>
            <Feather name="bell" size={20} color={colors.text} />
          </Pressable>

          <Pressable
            style={styles.iconBtn}
            hitSlop={10}
            onPress={() => setMuted((m) => !m)}
          >
            <Feather name={muted ? "volume-x" : "volume-2"} size={20} color={colors.text} />
          </Pressable>
        </View>
      </View>

      {/* ACTION ICONS */}
      <View style={styles.actions}>
        <View style={styles.action}>
          <Feather name="heart" size={28} color={colors.accent} />
          <AppText style={styles.count}>{likes}</AppText>
        </View>

        <View style={styles.action}>
          <Feather name="star" size={28} color={colors.accent} />
          <AppText style={styles.count}>{stars}</AppText>
        </View>

        <View style={styles.action}>
          <Feather name="message-circle" size={26} color={colors.accent} />
          <AppText style={styles.count}>{comments}</AppText>
        </View>

        <View style={styles.action}>
          <Feather name="share-2" size={26} color={colors.accent} />
          <AppText style={styles.count}>{shares}</AppText>
        </View>

        <View style={styles.action}>
          <Feather name="flag" size={24} color={colors.muted} />
          <AppText style={styles.count}> </AppText>
        </View>
      </View>

      {/* TEXT + FOLLOW */}
      <View style={styles.bottom}>
        <View style={styles.userRow}>
          <AppText style={styles.user}>@{post?.username ?? "user"}</AppText>
          <Pressable onPress={() => setFollowing((f) => !f)}>
            <AppText style={[styles.follow, following && styles.following]}>
              {following ? "Suivi" : "+ Suivre"}
            </AppText>
          </Pressable>
        </View>

        {post?.caption ? <AppText style={styles.caption}>{post.caption}</AppText> : null}
        <AppText style={styles.meta}>
          {quartier} · {category}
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

  topBar: {
    position: "absolute",
    top: 18,
    left: 14,
    right: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  topLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "rgba(0,0,0,0.30)",
    borderRadius: 18,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.10)",
  },
  topText: { color: colors.text, fontWeight: "900", fontSize: 13 },

  topRight: { flexDirection: "row", gap: 10 },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(0,0,0,0.30)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.10)",
  },

  actions: {
    position: "absolute",
    right: 14,
    bottom: 170,
    alignItems: "center",
    gap: 18,
  },
  action: { alignItems: "center" },
  count: { marginTop: 4, fontSize: 12, fontWeight: "800", color: colors.text },

  bottom: {
    position: "absolute",
    bottom: 110,
    left: 18,
    right: 80,
    backgroundColor: "rgba(0,0,0,0.22)",
    borderRadius: 18,
    padding: 12,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
  },
  userRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  user: { fontWeight: "900", fontSize: 14, color: colors.text },

  follow: {
    fontWeight: "900",
    fontSize: 12,
    color: colors.accent,
    borderWidth: 1,
    borderColor: colors.accent,
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  following: { color: colors.text, borderColor: colors.text },

  caption: { marginTop: 6, fontWeight: "700", color: colors.text },
  meta: { marginTop: 4, color: colors.muted, fontSize: 12, fontWeight: "800" },
});
