import React, { useMemo, useRef, useState } from "react";
import {
  Image,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import Svg, { Path } from "react-native-svg";
import { appColors } from "../constants/appColors";

const EVENTS = [
  { id: "search-1", image: require("../assets/images/event5.png"), date: "1ST MAY - SAT, 2:00 PM", title: "A virtual evening of smooth jazz", location: "Radius Gallery, Santa Cruz" },
  { id: "search-2", image: require("../assets/images/event4.png"), date: "1ST MAY - SAT, 2:00 PM", title: "Jo malone london's mother's day", location: "London, UK" },
  { id: "search-3", image: require("../assets/images/event3.png"), date: "1ST MAY - SAT, 2:00 PM", title: "Women's leadership conference", location: "San Francisco, CA" },
  { id: "search-4", image: require("../assets/images/event1.png"), date: "1ST MAY - SAT, 2:00 PM", title: "International kids safe parents night out", location: "Oakland, CA" },
  { id: "search-5", image: require("../assets/images/event2.png"), date: "1ST MAY - SAT, 2:00 PM", title: "International gala music festival", location: "London, UK" },
];

const BackIcon = () => (
  <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
    <Path d="M15 6 9 12l6 6M9 12h11" stroke={appColors.text} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const SearchIcon = ({ color = appColors.primary }) => (
  <Svg width={19} height={19} viewBox="0 0 24 24" fill="none">
    <Path d="m20 20-4.4-4.4M10.8 18a7.2 7.2 0 1 0 0-14.4A7.2 7.2 0 0 0 10.8 18Z" stroke={color} strokeWidth={2} strokeLinecap="round" />
  </Svg>
);

const SearchScreen = ({ navigation, onOpenFilter }) => {
  const [query, setQuery] = useState("");
  const searchInputRef = useRef(null);
  const filteredEvents = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return EVENTS;
    return EVENTS.filter((event) =>
      `${event.title} ${event.location}`.toLowerCase().includes(normalizedQuery),
    );
  }, [query]);

  return (
    <View style={styles.screen}>
      <StatusBar style="dark" />
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <TouchableOpacity accessibilityLabel="Go back" onPress={() => navigation?.navigate("home")} style={styles.backButton}>
            <BackIcon />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Search</Text>
          <View style={styles.headerSpacer} />
        </View>

        <View style={styles.searchRow}>
          <Pressable
            style={styles.searchBox}
            onPress={() => searchInputRef.current?.focus()}
          >
            <SearchIcon />
            <TextInput
              ref={searchInputRef}
              autoFocus
              value={query}
              onChangeText={setQuery}
              placeholder="Search..."
              placeholderTextColor="#B7B5C1"
              style={styles.searchInput}
              returnKeyType="search"
            />
          </Pressable>
          <TouchableOpacity accessibilityLabel="Open filters" onPress={onOpenFilter} style={styles.filterButton}>
            <Text style={styles.filterIcon}>+</Text>
            <Text style={styles.filterText}>Filters</Text>
          </TouchableOpacity>
        </View>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.listContent}>
          {filteredEvents.map((event) => (
            <TouchableOpacity key={event.id} activeOpacity={0.85} onPress={() => navigation?.navigate("event-detail", { event })} style={styles.eventCard}>
              <Image source={event.image} style={styles.eventImage} />
              <View style={styles.eventCopy}>
                <Text style={styles.eventDate}>{event.date}</Text>
                <Text style={styles.eventTitle} numberOfLines={2}>{event.title}</Text>
                <Text style={styles.eventLocation} numberOfLines={1}>{event.location}</Text>
              </View>
            </TouchableOpacity>
          ))}
          {filteredEvents.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyTitle}>No events found</Text>
              <Text style={styles.emptyText}>Try another keyword.</Text>
            </View>
          ) : null}
        </ScrollView>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#F9F9FC" },
  safeArea: { flex: 1, paddingHorizontal: 20 },
  header: { alignItems: "center", flexDirection: "row", height: 66 },
  backButton: { height: 42, justifyContent: "center", width: 30 },
  headerTitle: { color: appColors.text, fontSize: 19, fontWeight: "700", marginLeft: 8 },
  headerSpacer: { flex: 1 },
  searchRow: { alignItems: "center", flexDirection: "row", gap: 10 },
  searchBox: { alignItems: "center", backgroundColor: appColors.white, borderRadius: 11, flex: 1, flexDirection: "row", height: 48, paddingHorizontal: 12 },
  searchInput: { color: appColors.text, flex: 1, fontSize: 15, marginLeft: 7 },
  filterButton: { alignItems: "center", backgroundColor: appColors.primary, borderRadius: 18, flexDirection: "row", height: 36, justifyContent: "center", paddingHorizontal: 10 },
  filterIcon: { borderColor: appColors.white, borderRadius: 7, borderWidth: 1, color: appColors.white, fontSize: 12, height: 14, lineHeight: 12, marginRight: 4, textAlign: "center", width: 14 },
  filterText: { color: appColors.white, fontSize: 11, fontWeight: "600" },
  listContent: { paddingBottom: 28, paddingTop: 18 },
  eventCard: { alignItems: "center", backgroundColor: appColors.white, borderRadius: 13, flexDirection: "row", marginBottom: 12, minHeight: 78, padding: 7, shadowColor: "#242044", shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.06, shadowRadius: 10, elevation: 2 },
  eventImage: { borderRadius: 9, height: 64, width: 58 },
  eventCopy: { flex: 1, marginLeft: 12, minWidth: 0 },
  eventDate: { color: appColors.primary, fontSize: 8, fontWeight: "700", marginBottom: 4 },
  eventTitle: { color: appColors.text, fontSize: 14, fontWeight: "700", lineHeight: 18, textTransform: "capitalize" },
  eventLocation: { color: "#858397", fontSize: 10, marginTop: 4 },
  emptyState: { alignItems: "center", paddingTop: 70 },
  emptyTitle: { color: appColors.text, fontSize: 18, fontWeight: "700" },
  emptyText: { color: "#858397", fontSize: 14, marginTop: 8 },
});

export default SearchScreen;