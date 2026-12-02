// import React from "react";
// import {
//   Image,
//   ImageBackground,
//   SafeAreaView,
//   StyleSheet,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   View,
// } from "react-native";
// import { StatusBar } from "expo-status-bar";
// import { appColors } from "../constants/appColors";
// import Svg, { Path } from "react-native-svg";

// const BackIcon = () => (
//   <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
//     <Path
//       d="M15 6 9 12l6 6"
//       stroke={appColors.text}
//       strokeWidth={2}
//       strokeLinecap="round"
//       strokeLinejoin="round"
//     />
//     <Path
//       d="M9 12h11"
//       stroke={appColors.text}
//       strokeWidth={2}
//       strokeLinecap="round"
//     />
//   </Svg>
// );

// const MAP_EVENTS = [
//   {
//     image: require("../assets/images/event4.png"),
//     color: "#F45C6A",
//     style: "markerOne",
//   },
//   {
//     image: require("../assets/images/event5.png"),
//     color: "#5D6EF4",
//     style: "markerTwo",
//   },
//   {
//     image: require("../assets/images/event3.png"),
//     color: "#35C8E6",
//     style: "markerThree",
//   },
//   {
//     image: require("../assets/images/event2.png"),
//     color: "#36CFA4",
//     style: "markerFour",
//   },
//   {
//     image: require("../assets/images/event6.png"),
//     color: "#5669FF",
//     style: "markerFive",
//   },
// ];

// const MapScreen = ({ navigation }) => (
//   <View style={styles.screen}>
//     <StatusBar style="dark" />
//     <ImageBackground
//       source={require("../assets/images/map_view.png")}
//       style={styles.map}
//       imageStyle={styles.mapImage}
//     >
//       <SafeAreaView style={styles.safeArea}>
//         <View style={[styles.topControls, { marginTop: 20 }]}>
//           <TouchableOpacity
//             accessibilityLabel="Go back"
//             onPress={() => navigation?.navigate("home")}
//             style={styles.backButton}
//           >
//             <BackIcon />
//           </TouchableOpacity>
//           <View style={styles.searchBox}>
//             <Image
//               source={require("../assets/images/search.png")}
//               style={styles.searchIcon}
//             />
//             <TextInput
//               placeholder="Find for food or restaurant..."
//               placeholderTextColor="#B7B6BE"
//               style={styles.searchInput}
//             />
//             <Image
//               source={require("../assets/images/GPS_icon.png")}
//               style={styles.gpsIcon}
//             />
//           </View>
//         </View>

//         <View style={styles.categories}>
//           <Category
//             label="Sports"
//             color="#F45C6A"
//             source={require("../assets/images/ball_icon.png")}
//           />
//           <Category
//             label="Music"
//             color="#6473F4"
//             source={require("../assets/images/music_icon.png")}
//           />
//           <Category
//             label="Food"
//             color="#25CFA0"
//             source={require("../assets/images/food_icon.png")}
//           />
//           <Category
//             label="Art"
//             color="#F2B648"
//             source={require("../assets/images/filter.png")}
//           />
//         </View>

//         {MAP_EVENTS.map((event, index) => (
//           <View
//             key={index}
//             style={[
//               styles.marker,
//               styles[event.style],
//               { backgroundColor: event.color },
//             ]}
//           >
//             <Image source={event.image} style={styles.markerImage} />
//           </View>
//         ))}

//         <TouchableOpacity
//           style={styles.currentLocation}
//           accessibilityLabel="Current location"
//         >
//           <Image
//             source={require("../assets/images/GPS_icon.png")}
//             style={styles.currentLocationIcon}
//           />
//         </TouchableOpacity>

//         <TouchableOpacity
//           activeOpacity={0.9}
//           onPress={() =>
//             navigation?.navigate("event-detail", {
//               event: {
//                 image: require("../assets/images/event4.png"),
//                 title: "Jo Malon London’s Mother’s Day Presents",
//                 date: "28 April, 2021",
//                 time: "Wednesday, 5:30PM - 8:00PM",
//                 location: "Radius Gallery",
//                 address: "Santa Cruz, CA",
//               },
//             })
//           }
//           style={styles.eventPreview}
//         >
//           <Image
//             source={require("../assets/images/event4.png")}
//             style={styles.previewImage}
//           />
//           <View style={styles.previewCopy}>
//             <Text style={styles.previewDate}>Wed, Apr 28 • 5:30 PM</Text>
//             <Text style={styles.previewTitle} numberOfLines={2}>
//               Jo Malon London’s Mother’s Day Presents
//             </Text>
//             <View style={styles.previewLocation}>
//               <Image
//                 source={require("../assets/images/Location.png")}
//                 style={styles.previewLocationIcon}
//               />
//               <Text style={styles.previewLocationText}>
//                 Radius Gallery • Santa Cruz, CA
//               </Text>
//             </View>
//           </View>
//           <Image
//             source={require("../assets/images/like.png")}
//             style={styles.previewBookmark}
//           />
//         </TouchableOpacity>
//       </SafeAreaView>
//     </ImageBackground>
//   </View>
// );

// const Category = ({ label, color, icon }) => (
//   <View style={styles.category}>
//     <Text style={[styles.categoryIcon, { color }]}>{icon}</Text>
//     <Text style={styles.categoryText}>{label}</Text>
//   </View>
// );

// const styles = StyleSheet.create({
//   screen: { backgroundColor: "#DCDCDC", flex: 1 },
//   map: { flex: 1, overflow: "hidden" },
//   mapImage: { opacity: 0.82, resizeMode: "cover" },
//   safeArea: { flex: 1, paddingHorizontal: 14 },
//   topControls: { alignItems: "center", flexDirection: "row", paddingTop: 8 },
//   backButton: {
//     alignItems: "center",
//     backgroundColor: appColors.white,
//     borderRadius: 9,
//     height: 38,
//     justifyContent: "center",
//     marginRight: 7,
//     width: 32,
//   },
//   backIcon: { color: appColors.text, fontSize: 30, lineHeight: 30 },
//   searchBox: {
//     alignItems: "center",
//     backgroundColor: "rgba(255,255,255,0.95)",
//     borderRadius: 9,
//     flex: 1,
//     flexDirection: "row",
//     height: 38,
//     paddingHorizontal: 9,
//   },
//   searchIcon: { height: 15, marginRight: 7, tintColor: "#A4A2AC", width: 15 },
//   searchInput: { color: appColors.text, flex: 1, fontSize: 10, height: "100%" },
//   gpsIcon: { height: 17, tintColor: appColors.primary, width: 17 },
//   categories: { flexDirection: "row", gap: 7, marginTop: 10 },
//   category: {
//     alignItems: "center",
//     backgroundColor: "rgba(255,255,255,0.94)",
//     borderRadius: 14,
//     flexDirection: "row",
//     paddingHorizontal: 10,
//     paddingVertical: 6,
//   },
//   categoryIcon: { fontSize: 12, marginRight: 5 },
//   categoryText: { color: "#858397", fontSize: 10 },
//   marker: {
//     alignItems: "center",
//     borderColor: appColors.white,
//     borderRadius: 8,
//     borderWidth: 2,
//     height: 24,
//     justifyContent: "center",
//     position: "absolute",
//     width: 24,
//   },
//   markerIcon: { color: appColors.white, fontSize: 12, fontWeight: "700" },
//   markerOne: { left: "20%", top: "54%" },
//   markerTwo: { left: "27%", top: "35%" },
//   markerThree: { left: "62%", top: "40%" },
//   markerFour: { left: "58%", top: "26%" },
//   markerFive: { right: "8%", top: "68%" },
//   currentLocation: {
//     alignItems: "center",
//     backgroundColor: appColors.white,
//     borderRadius: 17,
//     bottom: 140,
//     elevation: 3,
//     height: 34,
//     justifyContent: "center",
//     position: "absolute",
//     right: 15,
//     width: 34,
//   },
//   currentLocationIcon: { height: 20, tintColor: appColors.primary, width: 20 },
//   eventPreview: {
//     alignItems: "center",
//     backgroundColor: "rgba(255,255,255,0.96)",
//     borderRadius: 13,
//     bottom: 22,
//     flexDirection: "row",
//     left: 14,
//     padding: 7,
//     position: "absolute",
//     right: 14,
//   },
//   previewImage: { borderRadius: 9, height: 58, width: 56 },
//   previewCopy: { flex: 1, marginLeft: 10, minWidth: 0 },
//   previewDate: { color: appColors.primary, fontSize: 9, marginBottom: 3 },
//   previewTitle: {
//     color: appColors.text,
//     fontSize: 11,
//     fontWeight: "700",
//     lineHeight: 14,
//   },
//   previewLocation: { alignItems: "center", flexDirection: "row", marginTop: 3 },
//   previewLocationIcon: {
//     height: 11,
//     marginRight: 3,
//     tintColor: "#AAA8B3",
//     width: 11,
//   },
//   previewLocationText: { color: "#858397", flex: 1, fontSize: 8 },
//   previewBookmark: {
//     height: 16,
//     marginLeft: 6,
//     tintColor: "#ED6671",
//     width: 16,
//   },
// });

// export default MapScreen;
import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  Animated,
  BackHandler,
  Dimensions,
  Easing,
  Image,
  PanResponder,
  Platform,
  StatusBar as RNStatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { appColors } from "../constants/appColors";
import Svg, { Path } from "react-native-svg";

const MIN_ZOOM = 1;
const MAX_ZOOM = 3.5;
const ZOOM_STEP = 0.5;
const USE_NATIVE_DRIVER = Platform.OS !== "web";

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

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

const PlusIcon = ({ disabled }) => (
  <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
    <Path
      d="M12 5v14M5 12h14"
      stroke={disabled ? "#C4C3CE" : appColors.text}
      strokeWidth={2.2}
      strokeLinecap="round"
    />
  </Svg>
);

const MinusIcon = ({ disabled }) => (
  <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
    <Path
      d="M5 12h14"
      stroke={disabled ? "#C4C3CE" : appColors.text}
      strokeWidth={2.2}
      strokeLinecap="round"
    />
  </Svg>
);

const MAP_EVENTS = [
  {
    image: require("../assets/images/ball_icon.png"),
    color: "#F45C6A",
    style: "markerOne",
  },
  {
    image: require("../assets/images/music_icon.png"),
    color: "#5D6EF4",
    style: "markerTwo",
  },
  {
    image: require("../assets/images/food_icon.png"),
    color: "#35C8E6",
    style: "markerThree",
  },
  {
    image: require("../assets/images/music_icon.png"),
    color: "#5D6EF4",
    style: "markerFour",
  },
  {
    image: require("../assets/images/food_icon.png"),
    color: "#35C8E6",
    style: "markerFive",
  },
];

const MapScreen = ({ navigation }) => {
  const [zoomLevel, setZoomLevel] = useState(MIN_ZOOM);
  const insets = useSafeAreaInsets();
  const topInset =
    Platform.OS === "web"
      ? 12
      : Platform.OS === "android"
        ? Math.max(insets.top, RNStatusBar.currentHeight || 0, 40)
        : insets.top > 0
          ? insets.top
          : 48;
  const bottomInset =
    Platform.OS === "web"
      ? 12
      : insets.bottom > 0
        ? insets.bottom
        : Platform.OS === "android"
          ? 28
          : 24;

  const handleGoBack = useCallback(() => {
    navigation?.navigate?.("/home");
  }, [navigation]);

  useEffect(() => {
    if (Platform.OS !== "android") {
      return undefined;
    }

    const subscription = BackHandler.addEventListener(
      "hardwareBackPress",
      () => {
        handleGoBack();
        return true;
      },
    );

    return () => subscription.remove();
  }, [handleGoBack]);

  const viewportRef = useRef(null);
  const windowSize = Dimensions.get("window");
  const layoutRef = useRef({
    width: windowSize.width,
    height: windowSize.height,
    pageX: 0,
    pageY: 0,
  });

  const scaleAnim = useRef(new Animated.Value(MIN_ZOOM)).current;
  const pan = useRef(new Animated.ValueXY({ x: 0, y: 0 })).current;
  const scaleValueRef = useRef(MIN_ZOOM);
  const panValueRef = useRef({ x: 0, y: 0 });
  const lastTapRef = useRef(0);
  const gestureRef = useRef({
    mode: "none",
    startScale: MIN_ZOOM,
    startPanX: 0,
    startPanY: 0,
    startX: 0,
    startY: 0,
    startDist: 1,
    startFocalX: 0,
    startFocalY: 0,
  });

  useEffect(() => {
    const scaleListener = scaleAnim.addListener(({ value }) => {
      scaleValueRef.current = value;
    });
    const panXListener = pan.x.addListener(({ value }) => {
      panValueRef.current.x = value;
    });
    const panYListener = pan.y.addListener(({ value }) => {
      panValueRef.current.y = value;
    });

    return () => {
      scaleAnim.removeListener(scaleListener);
      pan.x.removeListener(panXListener);
      pan.y.removeListener(panYListener);
    };
  }, [pan, scaleAnim]);

  const clampPanForScale = (x, y, scale) => {
    const { width, height } = layoutRef.current;
    const maxX = Math.max(0, ((scale - 1) * width) / 2);
    const maxY = Math.max(0, ((scale - 1) * height) / 2);
    return {
      x: clamp(x, -maxX, maxX),
      y: clamp(y, -maxY, maxY),
    };
  };

  const computeFocalPan = (
    nextScale,
    prevScale,
    currPan,
    focalOffset = { x: 0, y: 0 },
  ) => {
    if (nextScale <= MIN_ZOOM) {
      return { x: 0, y: 0 };
    }
    const ratio = prevScale > 0 ? nextScale / prevScale : 1;
    const rawX = focalOffset.x - (focalOffset.x - currPan.x) * ratio;
    const rawY = focalOffset.y - (focalOffset.y - currPan.y) * ratio;
    return clampPanForScale(rawX, rawY, nextScale);
  };

  const applyTransformImmediate = (nextScale, nextX, nextY) => {
    const clampedScale = clamp(nextScale, MIN_ZOOM, MAX_ZOOM);
    const clampedPan = clampPanForScale(nextX, nextY, clampedScale);
    scaleValueRef.current = clampedScale;
    panValueRef.current = clampedPan;
    scaleAnim.setValue(clampedScale);
    pan.setValue(clampedPan);
  };

  const animateToZoom = (targetScale, focalOffsetX = 0, focalOffsetY = 0) => {
    const prevScale = scaleValueRef.current;
    const nextScale = clamp(
      Number(targetScale.toFixed(2)),
      MIN_ZOOM,
      MAX_ZOOM,
    );
    const clampedPan = computeFocalPan(
      nextScale,
      prevScale,
      panValueRef.current,
      { x: focalOffsetX, y: focalOffsetY },
    );

    scaleValueRef.current = nextScale;
    panValueRef.current = clampedPan;
    setZoomLevel(nextScale);

    Animated.parallel([
      Animated.timing(scaleAnim, {
        toValue: nextScale,
        duration: 200,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: USE_NATIVE_DRIVER,
      }),
      Animated.timing(pan, {
        toValue: clampedPan,
        duration: 200,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: USE_NATIVE_DRIVER,
      }),
    ]).start();
  };

  const handleZoomIn = () => {
    animateToZoom(scaleValueRef.current + ZOOM_STEP);
  };

  const handleZoomOut = () => {
    animateToZoom(scaleValueRef.current - ZOOM_STEP);
  };

  const handleResetZoom = () => {
    animateToZoom(MIN_ZOOM);
  };

  const getFocalOffset = (pageX, pageY) => {
    const { width, height, pageX: originX, pageY: originY } = layoutRef.current;
    return {
      x: pageX - (originX + width / 2),
      y: pageY - (originY + height / 2),
    };
  };

  const beginGesture = (touches) => {
    if (touches.length >= 2) {
      const [t1, t2] = touches;
      const dist = Math.hypot(t1.pageX - t2.pageX, t1.pageY - t2.pageY) || 1;
      const mid = getFocalOffset(
        (t1.pageX + t2.pageX) / 2,
        (t1.pageY + t2.pageY) / 2,
      );
      gestureRef.current = {
        mode: "pinch",
        startScale: scaleValueRef.current,
        startPanX: panValueRef.current.x,
        startPanY: panValueRef.current.y,
        startX: 0,
        startY: 0,
        startDist: dist,
        startFocalX: mid.x,
        startFocalY: mid.y,
      };
      return;
    }

    const touch = touches[0];
    gestureRef.current = {
      mode: "pan",
      startScale: scaleValueRef.current,
      startPanX: panValueRef.current.x,
      startPanY: panValueRef.current.y,
      startX: touch?.pageX ?? 0,
      startY: touch?.pageY ?? 0,
      startDist: 1,
      startFocalX: 0,
      startFocalY: 0,
    };
  };

  const handleViewportLayout = (event) => {
    const { width, height } = event.nativeEvent.layout;
    layoutRef.current.width = width;
    layoutRef.current.height = height;

    if (viewportRef.current?.measureInWindow) {
      viewportRef.current.measureInWindow((x, y, measuredW, measuredH) => {
        layoutRef.current = {
          width: measuredW || width,
          height: measuredH || height,
          pageX: x,
          pageY: y,
        };
      });
    }
  };

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: (evt, gestureState) =>
        evt.nativeEvent.touches.length >= 2 ||
        Math.abs(gestureState.dx) > 2 ||
        Math.abs(gestureState.dy) > 2,
      onPanResponderGrant: (evt) => {
        scaleAnim.stopAnimation();
        pan.stopAnimation();
        beginGesture(evt.nativeEvent.touches);
      },
      onPanResponderMove: (evt) => {
        const touches = evt.nativeEvent.touches;

        if (touches.length >= 2) {
          if (gestureRef.current.mode !== "pinch") {
            beginGesture(touches);
            return;
          }

          const [t1, t2] = touches;
          const dist = Math.hypot(t1.pageX - t2.pageX, t1.pageY - t2.pageY) || 1;
          const mid = getFocalOffset(
            (t1.pageX + t2.pageX) / 2,
            (t1.pageY + t2.pageY) / 2,
          );
          const {
            startScale,
            startPanX,
            startPanY,
            startDist,
            startFocalX,
            startFocalY,
          } = gestureRef.current;
          const nextScale = clamp(
            startScale * (dist / startDist),
            MIN_ZOOM,
            MAX_ZOOM,
          );
          const actualRatio = nextScale / startScale;
          const nextX = mid.x - (startFocalX - startPanX) * actualRatio;
          const nextY = mid.y - (startFocalY - startPanY) * actualRatio;

          applyTransformImmediate(nextScale, nextX, nextY);
          return;
        }

        if (touches.length === 1) {
          if (gestureRef.current.mode !== "pan") {
            beginGesture(touches);
            return;
          }

          const touch = touches[0];
          const dx = touch.pageX - gestureRef.current.startX;
          const dy = touch.pageY - gestureRef.current.startY;
          applyTransformImmediate(
            scaleValueRef.current,
            gestureRef.current.startPanX + dx,
            gestureRef.current.startPanY + dy,
          );
        }
      },
      onPanResponderRelease: (evt, gestureState) => {
        const wasPinch = gestureRef.current.mode === "pinch";
        gestureRef.current.mode = "none";
        setZoomLevel(Number(scaleValueRef.current.toFixed(2)));

        const isTap =
          !wasPinch &&
          Math.abs(gestureState.dx) < 6 &&
          Math.abs(gestureState.dy) < 6;
        if (isTap) {
          const now = Date.now();
          if (now - lastTapRef.current < 280) {
            lastTapRef.current = 0;
            const touch = evt.nativeEvent.changedTouches?.[0];
            const focal = touch
              ? getFocalOffset(touch.pageX, touch.pageY)
              : { x: 0, y: 0 };
            const targetScale = scaleValueRef.current > 1.2 ? MIN_ZOOM : 2;
            animateToZoom(targetScale, focal.x, focal.y);
          } else {
            lastTapRef.current = now;
          }
        }
      },
      onPanResponderTerminate: () => {
        gestureRef.current.mode = "none";
        setZoomLevel(Number(scaleValueRef.current.toFixed(2)));
      },
    }),
  ).current;

  const handleWheel = (event) => {
    const deltaY = event?.nativeEvent?.deltaY ?? 0;
    if (!deltaY) {
      return;
    }

    event.preventDefault?.();
    const prevScale = scaleValueRef.current;
    const step = deltaY < 0 ? 0.25 : -0.25;
    const nextScale = clamp(
      Number((prevScale + step).toFixed(2)),
      MIN_ZOOM,
      MAX_ZOOM,
    );
    if (nextScale === prevScale) {
      return;
    }

    const clientX = event.nativeEvent.clientX ?? event.nativeEvent.pageX;
    const clientY = event.nativeEvent.clientY ?? event.nativeEvent.pageY;
    const focal =
      typeof clientX === "number" && typeof clientY === "number"
        ? getFocalOffset(clientX, clientY)
        : { x: 0, y: 0 };
    const nextPan = computeFocalPan(
      nextScale,
      prevScale,
      panValueRef.current,
      focal,
    );

    applyTransformImmediate(nextScale, nextPan.x, nextPan.y);
    setZoomLevel(nextScale);
  };

  const markerScale = scaleAnim.interpolate({
    inputRange: [1, 1.5, 2, 2.5, 3, 3.5],
    outputRange: [1, 0.72, 0.56, 0.46, 0.38, 0.33],
  });

  const canZoomIn = zoomLevel < MAX_ZOOM;
  const canZoomOut = zoomLevel > MIN_ZOOM;

  return (
    <View
      ref={viewportRef}
      onLayout={handleViewportLayout}
      style={styles.screen}
    >
      <StatusBar style="dark" />
      <View
        style={styles.map}
        {...panResponder.panHandlers}
        {...(Platform.OS === "web" ? { onWheel: handleWheel } : {})}
      >
        <Animated.View
          style={[
            styles.mapCanvas,
            {
              transform: [
                { translateX: pan.x },
                { translateY: pan.y },
                { scale: scaleAnim },
              ],
            },
          ]}
        >
          <Image
            source={require("../assets/images/map_view.png")}
            style={styles.mapImage}
            resizeMode="cover"
          />

          {MAP_EVENTS.map((event, index) => (
            <Animated.View
              key={index}
              style={[
                styles.marker,
                styles[event.style],
                {
                  backgroundColor: event.color,
                  transform: [{ scale: markerScale }],
                },
              ]}
            >
              <Image source={event.image} style={styles.markerImage} />
            </Animated.View>
          ))}
        </Animated.View>
      </View>

      <View style={[styles.topControls, { top: topInset + 8 }]}>
        <TouchableOpacity
          accessibilityLabel="Go back"
          activeOpacity={0.75}
          hitSlop={10}
          onPress={handleGoBack}
          style={styles.backButton}
        >
          <BackIcon />
        </TouchableOpacity>
        <View style={styles.searchBox}>
          <Image
            source={require("../assets/images/search.png")}
            style={styles.searchIcon}
          />
          <TextInput
            placeholder="Find for food or restaurant..."
            placeholderTextColor="#B7B6BE"
            style={styles.searchInput}
          />
          <Image
            source={require("../assets/images/GPS_icon.png")}
            style={styles.gpsIcon}
          />
        </View>
      </View>

      <View style={[styles.categories, { top: topInset + 56 }]}>
        <Category
          label="Sports"
          color="#F45C6A"
          source={require("../assets/images/ball_icon.png")}
        />
        <Category
          label="Music"
          color="#6473F4"
          source={require("../assets/images/music_icon.png")}
        />
        <Category
          label="Food"
          color="#25CFA0"
          source={require("../assets/images/food_icon.png")}
        />
      </View>

      <View style={[styles.zoomControls, { bottom: 162 + bottomInset }]}>
        <TouchableOpacity
          accessibilityLabel="Zoom in"
          disabled={!canZoomIn}
          onPress={handleZoomIn}
          style={styles.zoomButton}
        >
          <PlusIcon disabled={!canZoomIn} />
        </TouchableOpacity>
        <View style={styles.zoomDivider} />
        <TouchableOpacity
          accessibilityLabel="Reset zoom"
          disabled={!canZoomOut}
          onPress={handleResetZoom}
          style={styles.zoomBadgeButton}
        >
          <Text style={styles.zoomBadgeText}>{zoomLevel.toFixed(1)}x</Text>
        </TouchableOpacity>
        <View style={styles.zoomDivider} />
        <TouchableOpacity
          accessibilityLabel="Zoom out"
          disabled={!canZoomOut}
          onPress={handleZoomOut}
          style={styles.zoomButton}
        >
          <MinusIcon disabled={!canZoomOut} />
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={[styles.currentLocation, { bottom: 114 + bottomInset }]}
        accessibilityLabel="Current location"
        onPress={handleResetZoom}
      >
        <Image
          source={require("../assets/images/filter.png")}
          style={styles.currentLocationIcon}
        />
      </TouchableOpacity>

      <TouchableOpacity
        activeOpacity={0.9}
        onPress={() =>
          navigation?.navigate("event-detail", {
            event: {
              image: require("../assets/images/event4.png"),
              title: "Jo Malon London's Mother's Day Presents",
              date: "28 April, 2021",
              time: "Wednesday, 5:30PM - 8:00PM",
              location: "Radius Gallery",
              address: "Santa Cruz, CA",
            },
          })
        }
        style={[styles.eventPreview, { bottom: 24 + bottomInset }]}
      >
        <Image
          source={require("../assets/images/event4.png")}
          style={styles.previewImage}
        />
        <View style={styles.previewCopy}>
          <Text style={styles.previewDate}>Wed, Apr 28 • 5:30 PM</Text>
          <Text style={styles.previewTitle} numberOfLines={2}>
            Jo Malon London's Mother's Day Presents
          </Text>
          <View style={styles.previewLocation}>
            <Image
              source={require("../assets/images/Location.png")}
              style={styles.previewLocationIcon}
            />
            <Text style={styles.previewLocationText}>
              Radius Gallery • Santa Cruz, CA
            </Text>
          </View>
        </View>
        <Image
          source={require("../assets/images/like.png")}
          style={styles.previewBookmark}
        />
      </TouchableOpacity>
    </View>
  );
};

const Category = ({ label, color, source }) => (
  <View style={styles.category}>
    <Image
      source={source}
      style={[styles.categoryIcon, { tintColor: color }]}
    />
    <Text style={styles.categoryText}>{label}</Text>
  </View>
);

const styles = StyleSheet.create({
  screen: { backgroundColor: "#DCDCDC", flex: 1, overflow: "hidden" },
  map: { ...StyleSheet.absoluteFillObject, overflow: "hidden", zIndex: 1 },
  mapCanvas: { ...StyleSheet.absoluteFillObject },
  mapImage: { ...StyleSheet.absoluteFillObject, height: "100%", opacity: 0.82, width: "100%" },
  topControls: {
    alignItems: "center",
    flexDirection: "row",
    left: 14,
    position: "absolute",
    right: 14,
    zIndex: 20,
  },
  backButton: {
    alignItems: "center",
    backgroundColor: appColors.white,
    borderColor: "#E4E2EC",
    borderRadius: 10,
    borderWidth: 1,
    elevation: 4,
    height: 38,
    justifyContent: "center",
    marginRight: 8,
    shadowColor: "#242044",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.14,
    shadowRadius: 6,
    width: 38,
  },
  backIcon: {
    height: 18,
    tintColor: appColors.text,
    transform: [{ rotate: "-90deg" }],
    width: 18,
  },
  searchBox: {
    alignItems: "center",
    backgroundColor: appColors.white,
    borderColor: "#ECEBF2",
    borderRadius: 10,
    borderWidth: 1,
    elevation: 4,
    flex: 1,
    flexDirection: "row",
    height: 38,
    paddingHorizontal: 10,
    shadowColor: "#242044",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },
  searchIcon: { height: 15, marginRight: 7, tintColor: "#A4A2AC", width: 15 },
  searchInput: { color: appColors.text, flex: 1, fontSize: 10, height: "100%" },
  gpsIcon: { height: 17, tintColor: appColors.primary, width: 17 },
  categories: {
    flexDirection: "row",
    gap: 7,
    left: 14,
    position: "absolute",
    zIndex: 20,
  },
  category: {
    alignItems: "center",
    backgroundColor: appColors.white,
    borderRadius: 14,
    elevation: 3,
    flexDirection: "row",
    paddingHorizontal: 10,
    paddingVertical: 6,
    shadowColor: "#242044",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 5,
  },
  categoryIcon: { height: 13, marginRight: 5, width: 13 },
  categoryText: { color: "#858397", fontSize: 10 },
  marker: {
    alignItems: "center",
    borderColor: appColors.white,
    borderRadius: 8,
    borderWidth: 2,
    height: 24,
    justifyContent: "center",
    position: "absolute",
    width: 24,
  },
  markerImage: { borderRadius: 5, height: 17, width: 17 },
  markerOne: { left: "20%", top: "54%" },
  markerTwo: { left: "27%", top: "35%" },
  markerThree: { left: "62%", top: "40%" },
  markerFour: { left: "58%", top: "26%" },
  markerFive: { right: "8%", top: "68%" },
  zoomControls: {
    alignItems: "center",
    backgroundColor: appColors.white,
    borderRadius: 12,
    bottom: 184,
    elevation: 4,
    overflow: "hidden",
    position: "absolute",
    right: 15,
    shadowColor: "#242044",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    width: 34,
    zIndex: 20,
  },
  zoomButton: {
    alignItems: "center",
    height: 34,
    justifyContent: "center",
    width: 34,
  },
  zoomDivider: {
    backgroundColor: "#ECEBF2",
    height: 1,
    width: "100%",
  },
  zoomBadgeButton: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 4,
    width: 34,
  },
  zoomBadgeText: {
    color: appColors.primary,
    fontSize: 9,
    fontWeight: "700",
  },
  currentLocation: {
    alignItems: "center",
    backgroundColor: appColors.white,
    borderRadius: 17,
    bottom: 140,
    elevation: 4,
    height: 34,
    justifyContent: "center",
    position: "absolute",
    right: 15,
    shadowColor: "#242044",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    width: 34,
    zIndex: 20,
  },
  currentLocationIcon: { height: 20, tintColor: appColors.primary, width: 20 },
  eventPreview: {
    alignItems: "center",
    backgroundColor: appColors.white,
    borderColor: "#ECEBF2",
    borderRadius: 13,
    borderWidth: 1,
    bottom: 22,
    elevation: 4,
    flexDirection: "row",
    left: 14,
    padding: 7,
    position: "absolute",
    right: 14,
    shadowColor: "#242044",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    zIndex: 20,
  },
  previewImage: { borderRadius: 9, height: 58, width: 56 },
  previewCopy: { flex: 1, marginLeft: 10, minWidth: 0 },
  previewDate: { color: appColors.primary, fontSize: 9, marginBottom: 3 },
  previewTitle: {
    color: appColors.text,
    fontSize: 11,
    fontWeight: "700",
    lineHeight: 14,
  },
  previewLocation: { alignItems: "center", flexDirection: "row", marginTop: 3 },
  previewLocationIcon: {
    height: 11,
    marginRight: 3,
    tintColor: "#AAA8B3",
    width: 11,
  },
  previewLocationText: { color: "#858397", flex: 1, fontSize: 8 },
  previewBookmark: {
    height: 16,
    marginLeft: 6,
    tintColor: "#ED6671",
    width: 16,
  },
});

export default MapScreen;
