import React, { useMemo, useState } from "react";
import { Image, Pressable, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import { appColors } from "../constants/appColors";

const FRIENDS = [
  ["Alex Lee", "2k Followers", require("../assets/images/avatar.png")],
  ["Micheal Ulasi", "56 Followers", require("../assets/images/avatar2.png")],
  ["Cristofer", "300 Followers", require("../assets/images/avatar3.png")],
  ["David Silvia", "5k Followers", require("../assets/images/avatar.png")],
  ["Ashfak Sayem", "402 Followers", require("../assets/images/avatar3.png")],
  ["Rocks Velkeinjen", "893 Followers", require("../assets/images/avatar2.png")],
  ["Roman Kutepov", "225 Followers", require("../assets/images/avatar.png")],
  ["Cristofer Nolan", "322 Followers", require("../assets/images/avatar2.png")],
  ["Zenifero Bolex", "64 Followers", require("../assets/images/avatar3.png")],
];

const InviteFriendScreen = ({ navigation, route }) => {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(["Alex Lee", "Cristofer", "Ashfak Sayem"]);
  const friends = useMemo(() => FRIENDS.filter(([name]) => name.toLowerCase().includes(query.toLowerCase())), [query]);
  const close = () => navigation?.navigate("event-detail", { event: route?.params?.event });

  return (
    <View style={styles.screen}>
      <StatusBar style="dark" />
      <Pressable onPress={close} style={styles.backdrop} />
      <SafeAreaView style={styles.sheet}>
        <View style={styles.grabber} />
        <Text style={styles.title}>Invite Friend</Text>
        <View style={styles.searchBox}>
          <TextInput value={query} onChangeText={setQuery} placeholder="Search" placeholderTextColor="#B7B5C1" style={styles.searchInput} />
          <Text style={styles.searchIcon}>⌕</Text>
        </View>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.list}>
          {friends.map(([name, followers, image]) => {
            const isSelected = selected.includes(name);
            return (
              <TouchableOpacity key={name} onPress={() => setSelected((items) => isSelected ? items.filter((item) => item !== name) : [...items, name])} style={styles.friendRow}>
                <Image source={image} style={styles.avatar} />
                <View style={styles.friendCopy}><Text style={styles.friendName}>{name}</Text><Text style={styles.followers}>{followers}</Text></View>
                <View style={[styles.check, isSelected && styles.selectedCheck]}><Text style={styles.checkText}>{isSelected ? "✓" : ""}</Text></View>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
        <TouchableOpacity onPress={() => close()} style={styles.inviteButton}>
          <Text style={styles.inviteText}>INVITE</Text><Text style={styles.arrow}>›</Text>
        </TouchableOpacity>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: { backgroundColor: "rgba(0, 0, 0, 0.2)", flex: 1 },
  backdrop: { ...StyleSheet.absoluteFillObject },
  sheet: { backgroundColor: appColors.white, borderTopLeftRadius: 28, borderTopRightRadius: 28, bottom: 0, left: 10, maxHeight: "89%", paddingHorizontal: 15, position: "absolute", right: 10 },
  grabber: { alignSelf: "center", backgroundColor: "#D4D4D6", borderRadius: 3, height: 4, marginTop: 8, width: 17 },
  title: { color: appColors.text, fontSize: 18, fontWeight: "700", marginBottom: 12, marginTop: 10 },
  searchBox: { alignItems: "center", borderColor: "#EEEEF2", borderRadius: 20, borderWidth: 1, flexDirection: "row", height: 37, paddingHorizontal: 13 },
  searchInput: { color: appColors.text, flex: 1, fontSize: 11 },
  searchIcon: { color: appColors.primary, fontSize: 22 },
  list: { paddingBottom: 82, paddingTop: 17 },
  friendRow: { alignItems: "center", flexDirection: "row", marginBottom: 13 },
  avatar: { borderRadius: 18, height: 36, width: 36 },
  friendCopy: { flex: 1, marginLeft: 10 },
  friendName: { color: appColors.text, fontSize: 11, fontWeight: "700" },
  followers: { color: "#858397", fontSize: 9, marginTop: 3 },
  check: { alignItems: "center", borderColor: "#E0E1E5", borderRadius: 10, borderWidth: 1, height: 20, justifyContent: "center", width: 20 },
  selectedCheck: { backgroundColor: appColors.primary, borderColor: appColors.primary },
  checkText: { color: appColors.white, fontSize: 12, fontWeight: "700" },
  inviteButton: { alignItems: "center", backgroundColor: appColors.primary, borderRadius: 25, bottom: 20, elevation: 5, flexDirection: "row", height: 48, justifyContent: "center", left: "12%", position: "absolute", right: "12%", shadowColor: appColors.primary, shadowOpacity: 0.3, shadowRadius: 8 },
  inviteText: { color: appColors.white, fontSize: 12, fontWeight: "700" },
  arrow: { alignItems: "center", backgroundColor: "#4055E8", borderRadius: 14, color: appColors.white, fontSize: 24, height: 28, lineHeight: 25, marginLeft: 14, textAlign: "center", width: 28 },
});

export default InviteFriendScreen;