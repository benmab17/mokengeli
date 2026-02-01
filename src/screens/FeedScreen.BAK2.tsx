import * as React from "react";
import { FlatList, Dimensions, View, StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import PostCard from "../components/PostCard";
import { useFeedStore } from "../store/feedStore";

const { height } = Dimensions.get("window");

export default function FeedScreen() {
  const { posts } = useFeedStore();
  const [activeId, setActiveId] = React.useState<string | null>(null);
  const insets = useSafeAreaInsets();

  const viewabilityConfig = React.useRef({ itemVisiblePercentThreshold: 80 }).current;

  const onViewableItemsChanged = React.useRef(({ viewableItems }: any) => {
    if (viewableItems?.length > 0) setActiveId(viewableItems[0].item.id);
  }).current;

  return (
    <View style={[styles.wrap, { paddingBottom: 90 + insets.bottom }]}>
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <PostCard post={item} isActive={item.id === activeId} />
        )}
        pagingEnabled
        snapToInterval={height}
        decelerationRate="fast"
        showsVerticalScrollIndicator={false}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig}
        getItemLayout={(_, index) => ({ length: height, offset: height * index, index })}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1 },
});
