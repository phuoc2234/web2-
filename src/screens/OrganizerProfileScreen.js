import React, { useState } from "react";
import {
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import Svg, { Path } from "react-native-svg";
import { appColors } from "../constants/appColors";

const ORGANIZER_EVENTS = [
  { id: "organizer-1", image: require("../assets/images/event5.png"), date: "1ST MAY - SAT • 2:00 PM", title: "A virtual evening of smooth jazz" },
  { id: "organizer-2", image: require("../assets/images/event4.png"), date: "1ST MAY - SAT • 2:00 PM", title: "Jo malone london's mother's day" },
  { id: "organizer-3", image: require("../assets/images/event3.png"), date: "1ST MAY - SAT • 2:00 PM", title: "Women's leadership conference" },
];

const REVIEWS = [
  { name: "Rocks Velkeinjen", date: "10 Feb", text: "Cinemas is the ultimate experience to see new movies in Gold Class or Vmax. Find a cinema near you." },
  { name: "Angelina Zolly", date: "10 Feb", text: "Cinemas is the ultimate experience to see new movies in Gold Class or Vmax. Find a cinema near you." },
  { name: "Zenifero Bolex", date: "10 Feb", text: "Great event organizer with a friendly and professional team." },
];

const BackIcon = () => (
  <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
    <Path d="M15 6 9 12l6 6M9 12h11" stroke={appColors.text} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const MoreIcon = () => (
  <View style={styles.moreIcon}>
    <View style={styles.moreDot} />
    <View style={styles.moreDot} />
    <View style={styles.moreDot} />
  </View>
);

const MessageIcon = () => (
  <Svg width={15} height={15} viewBox="0 0 24 24" fill="none">
    <Path
      d="M20 11.5a7.5 7.5 0 0 1-8 7.5 8.5 8.5 0 0 1-3.2-.6L4 20l1.3-3.7A7.3 7.3 0 0 1 4 11.5 7.5 7.5 0 0 1 12 4a7.5 7.5 0 0 1 8 7.5Z"
      stroke={appColors.primary}
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

const OrganizerProfileScreen = ({ navigation, route }) => {
  const [activeTab, setActiveTab] = useState("about");
  const [isFollowing, setIsFollowing] = useState(false);
  const organizerName = route?.params?.organizer || "David Silvia";

  return (
    <View style={styles.screen}>
      <StatusBar style="dark" />
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <TouchableOpacity accessibilityLabel="Go back" onPress={() => navigation?.navigate("event-detail")} style={styles.backButton}>
            <BackIcon />
          </TouchableOpacity>
          <View style={styles.headerSpacer} />
          <TouchableOpacity accessibilityLabel="More options" style={styles.moreButton}>
            <MoreIcon />
          </TouchableOpacity>
        </View>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
          <View style={styles.profileSummary}>
            <Image source={require("../assets/images/avatar2.png")} style={styles.avatar} />
            <Text style={styles.name}>{organizerName}</Text>
            <View style={styles.statsRow}>
              <ProfileStat value="350" label="Following" />
              <ProfileStat value="346" label="Followers" />
            </View>
            <View style={styles.actionRow}>
              <TouchableOpacity onPress={() => setIsFollowing((following) => !following)} style={[styles.followButton, isFollowing && styles.followingButton]}>
                <Text style={[styles.followText, isFollowing && styles.followingText]}>{isFollowing ? "Following" : "Follow"}</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.messageButton}>
                <MessageIcon />
                <Text style={styles.messageText}>Messages</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.tabs}>
            {[
              ["about", "ABOUT"],
              ["event", "EVENT"],
              ["reviews", "REVIEWS"],
            ].map(([id, label]) => (
              <TouchableOpacity key={id} onPress={() => setActiveTab(id)} style={styles.tab}>
                <Text style={[styles.tabText, activeTab === id && styles.activeTabText]}>{label}</Text>
                {activeTab === id ? <View style={styles.tabIndicator} /> : null}
              </TouchableOpacity>
            ))}
          </View>

          {activeTab === "about" ? <AboutContent /> : null}
          {activeTab === "event" ? (
            <View style={styles.eventList}>{ORGANIZER_EVENTS.map((event) => <EventItem key={event.id} event={event} onPress={() => navigation?.navigate("event-detail", { event })} />)}</View>
          ) : null}
          {activeTab === "reviews" ? <ReviewList /> : null}
        </ScrollView>
      </SafeAreaView>
    </View>
  );
};

const ProfileStat = ({ value, label }) => (
  <View style={styles.stat}>
    <Text style={styles.statValue}>{value}</Text>
    <Text style={styles.statLabel}>{label}</Text>
  </View>
);

const AboutContent = () => (
  <View style={styles.aboutContent}>
    <Text style={styles.aboutText}>Enjoy your favorite dishe and a lovely your friends and family and have a great time. Food from local food trucks will be available for purchase. <Text style={styles.readMore}>Read More</Text></Text>
  </View>
);

const EventItem = ({ event, onPress }) => (
  <TouchableOpacity onPress={onPress} activeOpacity={0.85} style={styles.eventItem}>
    <Image source={event.image} style={styles.eventImage} />
    <View style={styles.eventCopy}>
      <Text style={styles.eventDate}>{event.date}</Text>
      <Text style={styles.eventTitle} numberOfLines={2}>{event.title}</Text>
    </View>
  </TouchableOpacity>
);

const ReviewList = () => (
  <View style={styles.reviewList}>
    {REVIEWS.map((review) => (
      <View key={review.name} style={styles.reviewItem}>
        <Image source={require("../assets/images/avatar.png")} style={styles.reviewerAvatar} />
        <View style={styles.reviewCopy}>
          <View style={styles.reviewHeader}>
            <Text style={styles.reviewerName}>{review.name}</Text>
            <Text style={styles.reviewDate}>{review.date}</Text>
          </View>
          <Text style={styles.stars}>★ ★ ★</Text>
          <Text style={styles.reviewText}>{review.text}</Text>
        </View>
      </View>
    ))}
  </View>
);

const styles = StyleSheet.create({
  screen: { backgroundColor: "#DCDCDC", flex: 1 },
  safeArea: { backgroundColor: appColors.white, flex: 1, marginHorizontal: 5 },
  header: { alignItems: "center", flexDirection: "row", height: 64, paddingHorizontal: 16 },
  backButton: { height: 42, justifyContent: "center", width: 30 },
  headerSpacer: { flex: 1 },
  moreButton: { alignItems: "center", height: 38, justifyContent: "center", width: 28 },
  moreIcon: { alignItems: "center", gap: 3, justifyContent: "center" },
  moreDot: { backgroundColor: appColors.text, borderRadius: 2, height: 3, width: 3 },
  content: { paddingBottom: 40, paddingHorizontal: 18 },
  profileSummary: { alignItems: "center", paddingTop: 5 },
  avatar: { borderRadius: 34, height: 68, width: 68 },
  name: { color: appColors.text, fontSize: 18, fontWeight: "700", marginTop: 12 },
  statsRow: { flexDirection: "row", marginTop: 11 },
  stat: { alignItems: "center", marginHorizontal: 20 },
  statValue: { color: appColors.text, fontSize: 12, fontWeight: "600" },
  statLabel: { color: "#9B99A7", fontSize: 10, marginTop: 4 },
  actionRow: { flexDirection: "row", gap: 10, marginTop: 15 },
  followButton: { alignItems: "center", backgroundColor: appColors.primary, borderRadius: 8, height: 34, justifyContent: "center", width: 99 },
  followingButton: { backgroundColor: "#EEF0FF" },
  followText: { color: appColors.white, fontSize: 11, fontWeight: "600" },
  followingText: { color: appColors.primary },
  messageButton: { alignItems: "center", borderColor: appColors.primary, borderRadius: 8, borderWidth: 1, flexDirection: "row", height: 34, justifyContent: "center", width: 99 },
  messageText: { color: appColors.primary, fontSize: 11, fontWeight: "600" },
  tabs: { flexDirection: "row", marginTop: 19 },
  tab: { alignItems: "center", flex: 1, height: 36, justifyContent: "flex-start" },
  tabText: { color: "#858397", fontSize: 10 },
  activeTabText: { color: appColors.primary },
  tabIndicator: { backgroundColor: appColors.primary, height: 2, marginTop: 9, width: 36 },
  aboutContent: { paddingTop: 5 },
  aboutText: { color: "#777585", fontSize: 13, lineHeight: 19 },
  readMore: { color: appColors.primary },
  eventList: { gap: 12, paddingTop: 4 },
  eventItem: { alignItems: "center", backgroundColor: appColors.white, borderRadius: 12, elevation: 2, flexDirection: "row", minHeight: 76, padding: 7, shadowColor: "#242044", shadowOpacity: 0.06, shadowRadius: 8 },
  eventImage: { borderRadius: 9, height: 62, width: 58 },
  eventCopy: { flex: 1, marginLeft: 11 },
  eventDate: { color: appColors.primary, fontSize: 8, marginBottom: 5 },
  eventTitle: { color: appColors.text, fontSize: 13, fontWeight: "700", lineHeight: 17 },
  reviewList: { gap: 17, paddingTop: 4 },
  reviewItem: { flexDirection: "row" },
  reviewerAvatar: { borderRadius: 15, height: 30, width: 30 },
  reviewCopy: { flex: 1, marginLeft: 9 },
  reviewHeader: { alignItems: "center", flexDirection: "row", justifyContent: "space-between" },
  reviewerName: { color: appColors.text, fontSize: 12, fontWeight: "700" },
  reviewDate: { color: "#A7A5B1", fontSize: 10 },
  stars: { color: "#FFB52E", fontSize: 12, marginTop: 3 },
  reviewText: { color: "#3E3C52", fontSize: 11, lineHeight: 17, marginTop: 3 },
});

export default OrganizerProfileScreen;