import React from "react";
import { Alert, Pressable, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import { appColors } from "../constants/appColors";

const SHARE_OPTIONS = [
  ["↗", "Copy Link", "#E9E8EF"], ["◉", "WhatsApp", "#29C763"], ["f", "Facebook", "#2684F0"], ["◆", "Messenger", "#A946EF"],
  ["♥", "Twitter", "#42A5F5"], ["◎", "Instagram", "#E84882"], ["S", "Skype", "#43B9E8"], ["●", "Message", "#45D978"],
];

const ShareScreen = ({ navigation, route }) => {
  const close = () => navigation?.navigate("event-detail", { event: route?.params?.event });
  const share = (label) => Alert.alert("Share", `Event link ready for ${label}.`);

  return (
    <View style={styles.screen}>
      <StatusBar style="light" />
      <Pressable onPress={close} style={styles.backdrop} />
      <SafeAreaView style={styles.sheet}>
        <View style={styles.grabber} />
        <Text style={styles.title}>Share with friends</Text>
        <View style={styles.grid}>
          {SHARE_OPTIONS.map(([icon, label, color]) => (
            <TouchableOpacity key={label} onPress={() => share(label)} style={styles.option}>
              <View style={[styles.optionIcon, { backgroundColor: color }]}><Text style={styles.optionIconText}>{icon}</Text></View>
              <Text style={styles.optionLabel}>{label}</Text>
            </TouchableOpacity>
          ))}
        </View>
        <TouchableOpacity onPress={close} style={styles.cancelButton}><Text style={styles.cancelText}>CANCEL</Text></TouchableOpacity>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: { backgroundColor: "rgba(0, 0, 0, 0.28)", flex: 1 },
  backdrop: { ...StyleSheet.absoluteFillObject },
  sheet: { backgroundColor: appColors.white, borderTopLeftRadius: 28, borderTopRightRadius: 28, bottom: 0, left: 10, paddingHorizontal: 28, paddingTop: 8, position: "absolute", right: 10 },
  grabber: { alignSelf: "center", backgroundColor: "#D4D4D6", borderRadius: 3, height: 4, marginBottom: 14, width: 17 },
  title: { color: appColors.text, fontSize: 17, fontWeight: "700", marginBottom: 20 },
  grid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", rowGap: 18 },
  option: { alignItems: "center", width: "23%" },
  optionIcon: { alignItems: "center", borderRadius: 11, height: 31, justifyContent: "center", width: 31 },
  optionIconText: { color: appColors.white, fontSize: 17, fontWeight: "700" },
  optionLabel: { color: "#5D5A6F", fontSize: 9, marginTop: 7 },
  cancelButton: { alignItems: "center", backgroundColor: "#EEEEF0", borderRadius: 10, height: 38, justifyContent: "center", marginBottom: 22, marginTop: 25 },
  cancelText: { color: "#3E3C52", fontSize: 10, fontWeight: "600", letterSpacing: 1 },
});

export default ShareScreen;