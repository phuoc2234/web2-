import React, { useState } from "react";
import { Image, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import Svg, { Path } from "react-native-svg";
import { appColors } from "../constants/appColors";

const NOTIFICATIONS = [
  { id: "n1", name: "David Silvia", action: "Invite Jo Malone London's Mother's Day", time: "Just now", image: require("../assets/images/avatar.png"), type: "invite" },
  { id: "n2", name: "Adnan Safi", action: "Started following you", time: "5 min ago", image: require("../assets/images/avatar2.png") },
  { id: "n3", name: "Joan Baker", action: "Invite A Virtual Evening of Smooth Jazz", time: "20 min ago", image: require("../assets/images/avatar3.png"), type: "invite" },
  { id: "n4", name: "Ronald C. Kinch", action: "Like your events", time: "1 hr ago", image: require("../assets/images/avatar.png") },
  { id: "n5", name: "Clara Tolson", action: "Join your Event Gala Music Festival", time: "9 hr ago", image: require("../assets/images/avatar2.png") },
  { id: "n6", name: "Jennifer Fritz", action: "Invite you International Kids Safe", time: "Tue, 5:10 pm", image: require("../assets/images/avatar3.png"), type: "invite" },
  { id: "n7", name: "Eric G. Prickett", action: "Started following you", time: "Wed, 3:30 pm", image: require("../assets/images/avatar.png") },
];

const BackIcon = () => (
  <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
    <Path d="M15 6 9 12l6 6M9 12h11" stroke={appColors.text} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const NotificationScreen = ({ navigation, route }) => {
  const [notifications, setNotifications] = useState(NOTIFICATIONS);
  const isEmpty = route?.params?.empty;

  const removeNotification = (id) => setNotifications((items) => items.filter((item) => item.id !== id));

  return (
    <View style={styles.screen}>
      <StatusBar style="dark" />
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <TouchableOpacity accessibilityLabel="Go back" onPress={() => navigation?.navigate("home")} style={styles.backButton}><BackIcon /></TouchableOpacity>
          <Text style={styles.headerTitle}>Notification</Text>
          <Text style={styles.more}>⋮</Text>
        </View>
        {isEmpty || notifications.length === 0 ? (
          <View style={styles.emptyState}>
            <View style={styles.emptyBell}><Text style={styles.emptyBellText}>♧</Text><View style={styles.emptyBadge}><Text style={styles.emptyBadgeText}>0</Text></View></View>
            <Text style={styles.emptyTitle}>No Notifications!</Text>
            <Text style={styles.emptyText}>Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod tempor</Text>
          </View>
        ) : (
          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.list}>
            {notifications.map((notification) => (
              <View key={notification.id} style={styles.notificationItem}>
                <Image source={notification.image} style={styles.avatar} />
                <View style={styles.copy}>
                  <Text style={styles.notificationText}><Text style={styles.name}>{notification.name}</Text> {notification.action}</Text>
                  {notification.type === "invite" ? (
                    <View style={styles.inviteActions}>
                      <TouchableOpacity onPress={() => removeNotification(notification.id)} style={styles.rejectButton}><Text style={styles.rejectText}>Reject</Text></TouchableOpacity>
                      <TouchableOpacity onPress={() => removeNotification(notification.id)} style={styles.acceptButton}><Text style={styles.acceptText}>Accept</Text></TouchableOpacity>
                    </View>
                  ) : null}
                </View>
                <Text style={styles.time}>{notification.time}</Text>
              </View>
            ))}
          </ScrollView>
        )}
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: { backgroundColor: "#DCDCDC", flex: 1 },
  safeArea: { backgroundColor: appColors.white, flex: 1, marginHorizontal: 5 },
  header: { alignItems: "center", flexDirection: "row", height: 70, paddingHorizontal: 16 },
  backButton: { height: 42, justifyContent: "center", width: 30 },
  headerTitle: { color: appColors.text, fontSize: 19, fontWeight: "700", marginLeft: 7 },
  more: { color: appColors.text, fontSize: 25, marginLeft: "auto" },
  list: { paddingHorizontal: 17, paddingTop: 12 },
  notificationItem: { alignItems: "flex-start", flexDirection: "row", marginBottom: 18, minHeight: 42 },
  avatar: { borderRadius: 21, height: 42, width: 42 },
  copy: { flex: 1, marginLeft: 10, paddingRight: 4 },
  notificationText: { color: "#858397", fontSize: 10, lineHeight: 15 },
  name: { color: appColors.text, fontWeight: "700" },
  time: { color: "#858397", fontSize: 8, marginLeft: 4, minWidth: 49, textAlign: "right" },
  inviteActions: { flexDirection: "row", gap: 8, marginTop: 7 },
  rejectButton: { alignItems: "center", borderColor: "#E9E8ED", borderRadius: 5, borderWidth: 1, height: 24, justifyContent: "center", width: 62 },
  rejectText: { color: "#9998A1", fontSize: 9 },
  acceptButton: { alignItems: "center", backgroundColor: appColors.primary, borderRadius: 5, height: 24, justifyContent: "center", width: 62 },
  acceptText: { color: appColors.white, fontSize: 9 },
  emptyState: { alignItems: "center", flex: 1, justifyContent: "center", paddingHorizontal: 35, paddingBottom: 40 },
  emptyBell: { alignItems: "center", backgroundColor: "#FBFCFF", borderRadius: 44, height: 100, justifyContent: "center", marginBottom: 24, width: 100 },
  emptyBellText: { color: "#DCE2FF", fontSize: 70 },
  emptyBadge: { alignItems: "center", backgroundColor: appColors.primary, borderRadius: 12, bottom: 0, height: 24, justifyContent: "center", position: "absolute", right: 0, width: 24 },
  emptyBadgeText: { color: appColors.white, fontSize: 12, fontWeight: "700" },
  emptyTitle: { color: "#3E3C52", fontSize: 14, fontWeight: "700" },
  emptyText: { color: "#858397", fontSize: 11, lineHeight: 18, marginTop: 12, textAlign: "center" },
});

export default NotificationScreen;