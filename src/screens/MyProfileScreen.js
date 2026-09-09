import React, { useState } from "react";
import {
  Alert,
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import * as ImagePicker from "expo-image-picker";
import { appColors } from "../constants/appColors";
import Svg, { Path } from "react-native-svg";

const BackIcon = () => (
  <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
    <Path
      d="M15 6 9 12l6 6"
      stroke={appColors.text}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M9 12h11"
      stroke={appColors.text}
      strokeWidth={2}
      strokeLinecap="round"
    />
  </Svg>
);

const INTERESTS = [
  ["Games Online", "#7280FF"],
  ["Concert", "#F06464"],
  ["Music", "#FF8D5D"],
  ["Art", "#7D67EE"],
  ["Movie", "#38CFA2"],
  ["Others", "#31C2D8"],
];

const MyProfileScreen = ({ navigation }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState("Ashfak Sayem");
  const [about, setAbout] = useState("Enjoy your favorite dishe and a lovely your friends and family and have a great time. Food from local food trucks will be available for purchase.");
  const [profileImage, setProfileImage] = useState(require("../assets/images/avatar3.png"));
  const [draftName, setDraftName] = useState(name);
  const [draftAbout, setDraftAbout] = useState(about);
  const [draftImage, setDraftImage] = useState(profileImage);
  const [selectedInterests, setSelectedInterests] = useState(INTERESTS.map(([label]) => label));
  const [draftInterests, setDraftInterests] = useState(selectedInterests);

  const startEditing = () => {
    setDraftName(name);
    setDraftAbout(about);
    setDraftImage(profileImage);
    setDraftInterests(selectedInterests);
    setIsEditing(true);
  };

  const cancelEditing = () => setIsEditing(false);

  const saveProfile = () => {
    if (!draftName.trim()) {
      Alert.alert("Missing name", "Please enter your name.");
      return;
    }
    setName(draftName.trim());
    setAbout(draftAbout.trim());
    setProfileImage(draftImage);
    setSelectedInterests(draftInterests);
    setIsEditing(false);
  };

  const pickProfileImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert("Permission required", "Please allow photo access to change your profile picture.");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled && result.assets?.[0]?.uri) {
      setDraftImage({ uri: result.assets[0].uri });
    }
  };

  const toggleInterest = (interest) => {
    setDraftInterests((current) =>
      current.includes(interest)
        ? current.filter((item) => item !== interest)
        : [...current, interest],
    );
  };

  return (
    <View style={styles.screen}>
      <StatusBar style="dark" />
      <SafeAreaView style={styles.safeArea}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
          <View style={styles.header}>
            <TouchableOpacity accessibilityLabel="Go back" onPress={() => navigation?.navigate("home")} style={styles.backButton}>
              <BackIcon />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Profile</Text>
            {isEditing ? (
              <TouchableOpacity onPress={cancelEditing} style={styles.cancelButton}><Text style={styles.cancelText}>CANCEL</Text></TouchableOpacity>
            ) : null}
          </View>

          <View style={styles.profileSummary}>
            <TouchableOpacity disabled={!isEditing} onPress={pickProfileImage} activeOpacity={0.8} style={styles.avatarButton}>
              <Image source={isEditing ? draftImage : profileImage} style={styles.avatar} />
              {isEditing ? <View style={styles.cameraBadge}><Text style={styles.cameraText}>+</Text></View> : null}
            </TouchableOpacity>
            {isEditing ? (
              <TextInput value={draftName} onChangeText={setDraftName} placeholder="Your name" style={styles.nameInput} />
            ) : <Text style={styles.name}>{name}</Text>}
            <View style={styles.statsRow}>
              <View style={styles.stat}><Text style={styles.statValue}>350</Text><Text style={styles.statLabel}>Following</Text></View>
              <View style={styles.stat}><Text style={styles.statValue}>346</Text><Text style={styles.statLabel}>Followers</Text></View>
            </View>
            {isEditing ? (
              <TouchableOpacity onPress={saveProfile} style={styles.saveButton}><Text style={styles.saveText}>SAVE CHANGES</Text></TouchableOpacity>
            ) : (
              <TouchableOpacity onPress={startEditing} style={styles.editButton} activeOpacity={0.8}>
                <Image source={require("../assets/images/edit.png")} style={styles.editIcon} />
                <Text style={styles.editText}>Edit Profile</Text>
              </TouchableOpacity>
            )}
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>About Me</Text>
            {isEditing ? <TextInput value={draftAbout} onChangeText={setDraftAbout} multiline textAlignVertical="top" style={styles.aboutInput} /> : <Text style={styles.aboutText}>{about} <Text style={styles.readMore}>Read More</Text></Text>}
          </View>

          <View style={styles.interestHeader}>
            <Text style={styles.sectionTitle}>Interest</Text>
            {!isEditing ? <TouchableOpacity onPress={startEditing} style={styles.changeButton}><Image source={require("../assets/images/edit_mini.png")} style={styles.changeIcon} /><Text style={styles.changeText}>CHANGE</Text></TouchableOpacity> : null}
          </View>
          <View style={styles.chips}>
            {INTERESTS.map(([label, color]) => {
              const selected = (isEditing ? draftInterests : selectedInterests).includes(label);
              return <InterestChip key={label} label={label} color={color} selected={selected} onPress={() => isEditing && toggleInterest(label)} />;
            })}
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
};

const InterestChip = ({ label, color, selected, onPress }) => (
  <TouchableOpacity disabled={!onPress} onPress={onPress} style={[styles.chip, { backgroundColor: selected ? color : "#E9E9EE" }]}>
    <Text style={[styles.chipText, !selected && styles.unselectedChipText]}>{label}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  screen: { backgroundColor: "#DCDCDC", flex: 1 },
  safeArea: { backgroundColor: appColors.white, flex: 1, marginHorizontal: 5 },
  content: { paddingBottom: 40, paddingHorizontal: 22 },
  header: { alignItems: "center", flexDirection: "row", height: 72 },
  backButton: { alignItems: "flex-start", justifyContent: "center", width: 34 },
  headerTitle: {
    color: appColors.text,
    fontSize: 24,
    fontWeight: "600",
    marginLeft: 3,
  },
  cancelButton: { marginLeft: "auto", padding: 8 },
  cancelText: { color: "#858397", fontSize: 10, fontWeight: "700" },
  profileSummary: { alignItems: "center", paddingTop: 1 },
  avatar: { borderRadius: 43, height: 86, width: 86 },
  avatarButton: { position: "relative" },
  cameraBadge: { alignItems: "center", backgroundColor: appColors.primary, borderColor: appColors.white, borderRadius: 13, borderWidth: 2, bottom: 0, height: 26, justifyContent: "center", position: "absolute", right: 0, width: 26 },
  cameraText: { color: appColors.white, fontSize: 18, lineHeight: 18 },
  name: {
    color: appColors.text,
    fontSize: 19,
    fontWeight: "600",
    marginTop: 16,
  },
  statsRow: { flexDirection: "row", marginTop: 13 },
  stat: { alignItems: "center", marginHorizontal: 24 },
  statValue: { color: appColors.text, fontSize: 15, fontWeight: "600" },
  statLabel: { color: "#9B99A7", fontSize: 11, marginTop: 4 },
  editButton: {
    alignItems: "center",
    borderColor: appColors.primary,
    borderRadius: 9,
    borderWidth: 1,
    flexDirection: "row",
    height: 42,
    justifyContent: "center",
    marginTop: 17,
    width: 144,
  },
  editIcon: { height: 18, marginRight: 8, width: 18 },
  editText: { color: appColors.primary, fontSize: 13 },
  saveButton: { alignItems: "center", backgroundColor: appColors.primary, borderRadius: 9, height: 42, justifyContent: "center", marginTop: 17, paddingHorizontal: 24 },
  saveText: { color: appColors.white, fontSize: 12, fontWeight: "700" },
  nameInput: { borderBottomColor: appColors.primary, borderBottomWidth: 1, color: appColors.text, fontSize: 19, fontWeight: "600", marginTop: 10, minWidth: 180, paddingVertical: 4, textAlign: "center" },
  section: { marginTop: 30 },
  sectionTitle: {
    color: appColors.text,
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 12,
  },
  aboutText: { color: "#777585", fontSize: 16, lineHeight: 20, maxWidth: 360 },
  readMore: { color: appColors.primary },
  aboutInput: { borderColor: "#E3E1EA", borderRadius: 10, borderWidth: 1, color: appColors.text, fontSize: 14, height: 105, lineHeight: 20, padding: 12 },
  interestHeader: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 28,
  },
  changeButton: {
    alignItems: "center",
    flexDirection: "row",
    marginRight: 4,
    padding: 4,
  },
  changeIcon: {
    height: 14,
    marginRight: 5,
    tintColor: appColors.primary,
    width: 14,
  },
  changeText: { color: appColors.primary, fontSize: 10 },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  chip: { borderRadius: 13, paddingHorizontal: 13, paddingVertical: 7 },
  chipText: { color: appColors.white, fontSize: 11, fontWeight: "600" },
  unselectedChipText: { color: "#858397" },
});

export default MyProfileScreen;
