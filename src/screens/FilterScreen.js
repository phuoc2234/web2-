import React, { useState } from "react";
import { Image, Pressable, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import { appColors } from "../constants/appColors";

const CATEGORIES = [
  { id: "sports", label: "Sports", color: "#5669FF", image: require("../assets/images/ball_icon.png") },
  { id: "music", label: "Music", color: "#B8B8B8", image: require("../assets/images/music_icon.png") },
  { id: "art", label: "Art", color: "#5669FF", image: require("../assets/images/edit.png") },
  { id: "food", label: "Food", color: "#B8B8B8", image: require("../assets/images/food_icon.png") },
  { id: "other", label: "Other", color: "#B8B8B8", image: require("../assets/images/filter.png") },
];
const DATE_OPTIONS = ["Today", "Tomorrow", "This week"];

const FilterScreen = ({ navigation, onApply }) => {
  const [selectedCategory, setSelectedCategory] = useState("sports");
  const [selectedDate, setSelectedDate] = useState("Tomorrow");
  const [maxPrice, setMaxPrice] = useState(120);
  const handleReset = () => { setSelectedCategory("sports"); setSelectedDate("Tomorrow"); setMaxPrice(120); };
  const handleApply = () => { onApply?.({ selectedCategory, selectedDate, maxPrice }); navigation?.navigate("home"); };

  return (
    <View style={styles.screen}>
      <StatusBar style="dark" />
      <Pressable accessibilityLabel="Close filters" onPress={() => navigation?.navigate("home")} style={styles.backdrop} />
      <SafeAreaView style={styles.sheet}>
        <View style={styles.grabber} />
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
          <Text style={styles.title}>Filter</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoryList}>
            {CATEGORIES.map((category) => {
              const selected = category.id === selectedCategory;
              return (
                <TouchableOpacity key={category.id} onPress={() => setSelectedCategory(category.id)} style={styles.category}>
                  <View style={[styles.categoryCircle, { backgroundColor: selected ? category.color : "#F5F5F7" }]}>
                    <Image source={category.image} style={[styles.categoryImage, { tintColor: selected ? appColors.white : category.color }]} resizeMode="contain" />
                  </View>
                  <Text style={styles.categoryLabel}>{category.label}</Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          <Text style={styles.sectionLabel}>Time &amp; Date</Text>
          <View style={styles.dateRow}>
            {DATE_OPTIONS.map((date) => (
              <TouchableOpacity key={date} onPress={() => setSelectedDate(date)} style={[styles.dateButton, selectedDate === date && styles.selectedDateButton]}>
                <Text style={[styles.dateText, selectedDate === date && styles.selectedDateText]}>{date}</Text>
              </TouchableOpacity>
            ))}
          </View>
          <TouchableOpacity style={styles.calendarButton}>
            <Image source={require("../assets/images/Calendar.png")} style={styles.calendarIcon} />
            <Text style={styles.calendarText}>Choose from calender</Text>
            <Text style={styles.chevron}>›</Text>
          </TouchableOpacity>

          <Text style={styles.sectionLabel}>Location</Text>
          <TouchableOpacity style={styles.locationButton}>
            <View style={styles.locationIconBox}><Image source={require("../assets/images/GPS_icon.png")} style={styles.locationIcon} /></View>
            <Text style={styles.locationText}>New York, USA</Text>
            <Text style={styles.chevron}>›</Text>
          </TouchableOpacity>

          <View style={styles.priceHeader}>
            <Text style={styles.sectionLabel}>Select price range</Text>
            <Text style={styles.priceValue}>$20-${maxPrice}</Text>
          </View>
          <View style={styles.sliderArea}>
            <View style={styles.sliderTrack} />
            <View style={styles.sliderFill} />
            <View style={styles.sliderDots}>{[0, 1, 2, 3, 4, 5, 6, 7].map((dot) => <View key={dot} style={[styles.sliderDot, { height: 8 + (dot % 3) * 5 }]} />)}</View>
            <Pressable style={styles.minThumb} />
            <Pressable onPress={() => setMaxPrice((price) => (price === 120 ? 80 : 120))} style={styles.maxThumb} />
          </View>

          <View style={styles.actions}>
            <TouchableOpacity onPress={handleReset} style={styles.resetButton}><Text style={styles.resetText}>RESET</Text></TouchableOpacity>
            <TouchableOpacity onPress={handleApply} style={styles.applyButton}><Text style={styles.applyText}>APPLY</Text></TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: { backgroundColor: "rgba(0, 0, 0, 0.18)", flex: 1 },
  backdrop: { ...StyleSheet.absoluteFillObject },
  sheet: { backgroundColor: appColors.white, borderTopLeftRadius: 28, borderTopRightRadius: 28, bottom: 0, left: 10, maxHeight: "93%", position: "absolute", right: 10 },
  grabber: { alignSelf: "center", backgroundColor: "#D4D4D6", borderRadius: 3, height: 4, marginTop: 8, width: 17 },
  content: { paddingBottom: 24, paddingHorizontal: 14, paddingTop: 8 },
  title: { color: appColors.text, fontSize: 17, fontWeight: "500", marginBottom: 14 },
  categoryList: { gap: 16, paddingBottom: 20 },
  category: { alignItems: "center", width: 43 },
  categoryCircle: { alignItems: "center", borderRadius: 22, height: 43, justifyContent: "center", width: 43 },
  categoryImage: { height: 21, width: 21 },
  categoryLabel: { color: "#3E3C52", fontSize: 9, marginTop: 6 },
  sectionLabel: { color: "#3E3C52", fontSize: 11, fontWeight: "700", marginBottom: 10 },
  dateRow: { flexDirection: "row", gap: 8 },
  dateButton: { alignItems: "center", borderColor: "#E5E4EA", borderRadius: 7, borderWidth: 1, height: 28, justifyContent: "center", width: 52 },
  selectedDateButton: { backgroundColor: appColors.primary, borderColor: appColors.primary, width: 72 },
  dateText: { color: "#9998A1", fontSize: 10 },
  selectedDateText: { color: appColors.white },
  calendarButton: { alignItems: "center", borderColor: "#E5E4EA", borderRadius: 7, borderWidth: 1, flexDirection: "row", height: 28, marginTop: 9, paddingHorizontal: 8, width: 156 },
  calendarIcon: { height: 16, marginRight: 8, tintColor: appColors.primary, width: 16 },
  calendarText: { color: "#858397", flex: 1, fontSize: 10 },
  chevron: { color: appColors.primary, fontSize: 20, lineHeight: 20 },
  locationButton: { alignItems: "center", borderColor: "#E5E4EA", borderRadius: 10, borderWidth: 1, flexDirection: "row", height: 45, paddingHorizontal: 7 },
  locationIconBox: { alignItems: "center", backgroundColor: "#EEF0FF", borderRadius: 8, height: 31, justifyContent: "center", width: 31 },
  locationIcon: { height: 17, tintColor: appColors.primary, width: 17 },
  locationText: { color: "#3E3C52", flex: 1, fontSize: 11, marginLeft: 10 },
  priceHeader: { alignItems: "flex-end", flexDirection: "row", justifyContent: "space-between", marginTop: 18 },
  priceValue: { color: appColors.primary, fontSize: 11, marginBottom: 10 },
  sliderArea: { height: 58, justifyContent: "center", marginBottom: 13 },
  sliderTrack: { backgroundColor: "#D9DEFF", height: 2, left: 0, position: "absolute", right: 0 },
  sliderFill: { backgroundColor: "#AEB8FF", height: 2, left: 0, position: "absolute", right: 0 },
  sliderDots: { alignItems: "flex-end", bottom: 24, flexDirection: "row", gap: 2, left: "35%", position: "absolute" },
  sliderDot: { backgroundColor: "#E5E5E9", borderTopLeftRadius: 5, borderTopRightRadius: 5, width: 9 },
  minThumb: { backgroundColor: appColors.white, borderColor: appColors.primary, borderRadius: 5, borderWidth: 1, height: 23, left: "20%", position: "absolute", width: 23 },
  maxThumb: { backgroundColor: appColors.white, borderColor: appColors.primary, borderRadius: 5, borderWidth: 1, height: 23, position: "absolute", right: "27%", width: 23 },
  actions: { flexDirection: "row", gap: 12, marginTop: 4 },
  resetButton: { alignItems: "center", borderColor: "#E5E4EA", borderRadius: 10, borderWidth: 1, flex: 1, height: 39, justifyContent: "center" },
  resetText: { color: "#3E3C52", fontSize: 10, fontWeight: "700" },
  applyButton: { alignItems: "center", backgroundColor: appColors.primary, borderRadius: 10, flex: 1.35, height: 39, justifyContent: "center" },
  applyText: { color: appColors.white, fontSize: 10, fontWeight: "700" },
});

export default FilterScreen;