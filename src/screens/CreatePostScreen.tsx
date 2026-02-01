import React, { useEffect, useMemo, useRef, useState } from "react";
import { View, TextInput, StyleSheet, Pressable, Platform } from "react-native";import { Feather } from "@expo/vector-icons";
import { Audio, Video } from "expo-av";
import { Camera, CameraType } from "expo-camera";
import { colors } from "../theme/colors";
import AppText from "../components/AppText";
import AppCard from "../components/AppCard";
import AppButton from "../components/AppButton";
import { useFeedStore } from "../store/feedStore";

const categories = ["ALERTE", "PRIX", "DIVERT", "QUESTION", "TRAVAIL", "AUTRE"] as const;
type Category = (typeof categories)[number];
type Mode = "audio" | "video";

export default function CreatePostScreen({ navigation }: any) {
  const { addPost } = useFeedStore();const [mode, setMode] = useState<Mode>("audio");
  const [caption, setCaption] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);

  // AUDIO
  const recordingRef = useRef<Audio.Recording | null>(null);
  const [isRecordingAudio, setIsRecordingAudio] = useState(false);
  const [audioUri, setAudioUri] = useState<string | null>(null);

  // VIDEO
  const cameraRef = useRef<Camera | null>(null);
  const [hasCamPerm, setHasCamPerm] = useState<boolean | null>(null);
  const [hasMicPerm, setHasMicPerm] = useState<boolean | null>(null);
  const [isRecordingVideo, setIsRecordingVideo] = useState(false);
  const [videoUri, setVideoUri] = useState<string | null>(null);

  useEffect(() => {
    // Demander permissions uniquement si on va sur mobile
    if (Platform.OS === "web") return;

    (async () => {
      const cam = await Camera.requestCameraPermissionsAsync();
      const mic = await Camera.requestMicrophonePermissionsAsync();
      setHasCamPerm(cam.status === "granted");
      setHasMicPerm(mic.status === "granted");
    })();
  }, []);

  async function startRecordingAudio() {
    if (Platform.OS === "web") {
      alert("Audio/vidéo : teste plutôt via APK sur Android.");
      return;
    }
    await Audio.requestPermissionsAsync();
    await Audio.setAudioModeAsync({ allowsRecordingIOS: true, playsInSilentModeIOS: true });

    const recording = new Audio.Recording();
    await recording.prepareToRecordAsync(Audio.RecordingOptionsPresets.HIGH_QUALITY);
    await recording.startAsync();

    recordingRef.current = recording;
    setIsRecordingAudio(true);
  }

  async function stopRecordingAudio() {
    const recording = recordingRef.current;
    if (!recording) return;

    await recording.stopAndUnloadAsync();
    const uri = recording.getURI();
    setAudioUri(uri || null);
    setIsRecordingAudio(false);
  }

  async function startRecordingVideo() {
    if (Platform.OS === "web") {
      alert("Vidéo : teste plutôt via APK sur Android.");
      return;
    }
    if (!cameraRef.current) return;
    if (hasCamPerm === false || hasMicPerm === false) {
      alert("Permissions caméra/micro refusées.");
      return;
    }

    setIsRecordingVideo(true);

    try {
      const video = await cameraRef.current.recordAsync({
        maxDuration: 20,
        quality: "720p",
        mute: false,
      });
      setVideoUri(video?.uri ?? null);
    } catch (e) {
      // ignore
    } finally {
      setIsRecordingVideo(false);
    }
  }

  function stopRecordingVideo() {
    if (!cameraRef.current) return;
    cameraRef.current.stopRecording();
  }

  const hasMedia = useMemo(() => {
    if (mode === "audio") return !!audioUri;
    if (mode === "video") return !!videoUri;
    return false;
  }, [mode, audioUri, videoUri]);

  const canPublish = !!selectedCategory && hasMedia;

  function publish() {
    const id = Date.now().toString();

    if (mode === "audio") {
      addPost({
        id,
        type: "audio",
        audioUri,
        caption,
        category: selectedCategory,
        username: "toi",
        quartier: "Masina",
        likes: 0,
        stars: 0,
        shares: 0,
      });
    } else {
      addPost({
        id,
        type: "video",
        videoUri,
        caption,
        category: selectedCategory,
        username: "toi",
        quartier: "Masina",
        likes: 0,
        stars: 0,
        shares: 0,
      });
    }

    navigation.goBack();
  }

  return (
    <View style={styles.container}>
      <View style={styles.top}>
        <Pressable onPress={() => navigation.goBack()} style={styles.iconBtn}>
          <Feather name="x" size={20} color={colors.text} />
        </Pressable>
        <AppText style={styles.title}>Publier</AppText>
        <View style={{ width: 44 }} />
      </View>

      <AppCard style={styles.card}>
        <AppText style={styles.section}>Choisir un format</AppText>

        <View style={styles.modeRow}>
          <Pressable
            onPress={() => setMode("audio")}
            style={[styles.modeBtn, mode === "audio" && styles.modeBtnActive]}
          >
            <Feather name="mic" size={18} color={mode === "audio" ? colors.bg : colors.text} />
            <AppText style={[styles.modeText, mode === "audio" && styles.modeTextActive]}>Audio</AppText>
          </Pressable>

          <Pressable
            onPress={() => setMode("video")}
            style={[styles.modeBtn, mode === "video" && styles.modeBtnActive]}
          >
            <Feather name="video" size={18} color={mode === "video" ? colors.bg : colors.text} />
            <AppText style={[styles.modeText, mode === "video" && styles.modeTextActive]}>Vidéo 20s</AppText>
          </Pressable>
        </View>

        {/* AUDIO UI */}
        {mode === "audio" ? (
          <View style={{ marginTop: 12 }}>
            <Pressable
              onPress={isRecordingAudio ? stopRecordingAudio : startRecordingAudio}
              style={[styles.recordBtn, isRecordingAudio && styles.recordActive]}
            >
              <Feather name="mic" size={22} color={isRecordingAudio ? "#fff" : colors.bg} />
              <AppText style={styles.recordText}>
                {isRecordingAudio ? "Enregistrement..." : audioUri ? "Réenregistrer" : "Record"}
              </AppText>
            </Pressable>

            {audioUri ? (
              <AppText style={styles.hint}>Audio prêt ✅</AppText>
            ) : (
              <AppText style={styles.hint}>Appuie sur Record, parle, stop, puis publie.</AppText>
            )}
          </View>
        ) : null}

        {/* VIDEO UI */}
        {mode === "video" ? (
          <View style={{ marginTop: 12 }}>
            {Platform.OS === "web" ? (
              <AppText style={styles.hint}>
                Vidéo sur web : limité. Teste via APK Android.
              </AppText>
            ) : videoUri ? (
              <View style={styles.videoPreview}>
                <Video
                  source={{ uri: videoUri }}
                  style={StyleSheet.absoluteFillObject}
                  useNativeControls
                  resizeMode="cover"
                />
              </View>
            ) : (
              <View style={styles.cameraBox}>
                {hasCamPerm === false ? (
                  <AppText style={styles.hint}>Permission caméra refusée.</AppText>
                ) : (
                  <Camera
                    ref={(r) => (cameraRef.current = r)}
                    style={StyleSheet.absoluteFillObject}
                    type={CameraType.front}
                    ratio="16:9"
                  />
                )}
              </View>
            )}

            <View style={{ flexDirection: "row", gap: 12, marginTop: 12 }}>
              {!videoUri ? (
                <Pressable
                  onPress={isRecordingVideo ? stopRecordingVideo : startRecordingVideo}
                  style={[styles.recordBtn, isRecordingVideo && styles.recordActive]}
                >
                  <Feather name="video" size={22} color={isRecordingVideo ? "#fff" : colors.bg} />
                  <AppText style={styles.recordText}>
                    {isRecordingVideo ? "Stop" : "Filmer (20s)"}
                  </AppText>
                </Pressable>
              ) : (
                <Pressable
                  onPress={() => setVideoUri(null)}
                  style={[styles.recordBtn, { backgroundColor: "rgba(255,255,255,0.10)" }]}
                >
                  <Feather name="refresh-ccw" size={18} color={colors.text} />
                  <AppText style={[styles.recordText, { color: colors.text }]}>Refaire</AppText>
                </Pressable>
              )}
            </View>

            <AppText style={styles.hint}>Astuce: la vidéo s’arrête automatiquement à 20 secondes.</AppText>
          </View>
        ) : null}

        <AppText style={[styles.section, { marginTop: 14 }]}>Texte</AppText>
        <TextInput
          value={caption}
          onChangeText={(t) => t.slice(0, 140)}
          placeholder="Décris ce qui se passe dans ton quartier..."
          placeholderTextColor={colors.muted}
          style={styles.caption}
          multiline
        />

        <AppText style={[styles.section, { marginTop: 14 }]}>Catégorie</AppText>
        <View style={styles.chips}>
          {categories.map((c) => {
            const active = selectedCategory === c;
            return (
              <Pressable
                key={c}
                onPress={() => setSelectedCategory(active ? null : c)}
                style={[styles.chip, active && styles.chipActive]}
              >
                <AppText style={{ fontWeight: "900", color: active ? colors.text : colors.text2 }}>{c}</AppText>
              </Pressable>
            );
          })}
        </View>

        <AppButton title="Publier" disabled={!canPublish} onPress={publish} style={{ marginTop: 14 }} />
      </AppCard>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg, padding: 18 },
  top: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginTop: 10 },
  iconBtn: {
    width: 44, height: 44, borderRadius: 14,
    backgroundColor: "rgba(255,255,255,0.06)",
    alignItems: "center", justifyContent: "center",
    borderWidth: 1, borderColor: "rgba(255,255,255,0.08)",
  },
  title: { fontSize: 18, fontWeight: "900" },
  card: { marginTop: 16, borderRadius: 26 },
  section: { color: colors.text2, fontWeight: "900", fontSize: 12, letterSpacing: 0.2 },

  modeRow: { flexDirection: "row", gap: 12, marginTop: 12 },
  modeBtn: {
    flex: 1,
    height: 56,
    borderRadius: 18,
    backgroundColor: "rgba(255,255,255,0.06)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.10)",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
  },
  modeBtnActive: { backgroundColor: colors.accent, borderColor: "rgba(0,0,0,0.12)" },
  modeText: { fontWeight: "900", fontSize: 12, color: colors.text },
  modeTextActive: { color: colors.bg },

  recordBtn: {
    height: 56,
    borderRadius: 18,
    backgroundColor: colors.accent,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 8,
  },
  recordActive: { backgroundColor: colors.danger },
  recordText: { color: colors.bg, fontWeight: "900" },
  hint: { marginTop: 10, color: colors.muted, fontSize: 12, fontWeight: "700" },

  cameraBox: {
    width: "100%",
    height: 220,
    borderRadius: 18,
    overflow: "hidden",
    backgroundColor: "rgba(255,255,255,0.06)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.10)",
  },
  videoPreview: {
    width: "100%",
    height: 220,
    borderRadius: 18,
    overflow: "hidden",
    backgroundColor: "rgba(255,255,255,0.06)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.10)",
  },

  caption: {
    marginTop: 8,
    backgroundColor: colors.surface2,
    borderRadius: 18,
    padding: 12,
    color: colors.text,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
    minHeight: 90,
  },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: 10, marginTop: 10 },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,0.05)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.10)",
  },
  chipActive: { backgroundColor: "rgba(246,196,69,0.16)", borderColor: "rgba(246,196,69,0.35)" },
});


