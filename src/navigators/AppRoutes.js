import React, { useEffect, useMemo, useState } from "react";
import SplashScreen from "../screens/SplashScreen";
import OnboardingScreen from "../screens/OnboardingScreen";
import LoginScreen from "../screens/LoginScreen";
import SignUpScreen from "../screens/SignupScreen";
import ForgotPasswordScreen from "../screens/ForgotPasswordScreen";
import VerificationScreen from "../screens/VerificationScreen";
import HomeScreen from "../screens/HomeScreen";
import MenuScreen from "../screens/MenuScreen";
import EventDetail from "../screens/EventDetailScreen";
import AllEvent from "../screens/AllEventScreen";
import EventPage from "../screens/EventPageScreen";
import ProfilePage from "../screens/MyProfileScreen";
import MapPage from "../screens/MapScreen";
import SearchScreen from "../screens/SearchScreen";
import FilterScreen from "../screens/FilterScreen";
import OrganizerProfileScreen from "../screens/OrganizerProfileScreen";
import NotificationScreen from "../screens/NotificationScreen";
import InviteFriendScreen from "../screens/InviteFriendScreen";
import ShareScreen from "../screens/ShareScreen";
export const routes = {
  splash: "/splash",
  onboarding: "/onboarding",
  login: "/login",
  signup: "/signup",
  forgotPassword: "/forgot-password",
  verification: "/verification",
  home: "/home",
  menu: "/menu",
  eventDetail: "/event-detail",
  allEvent: "/all-event",
  eventPage: "/event-page",
  profilePage: "/profile-page",
  mapPage: "/map-page",
  search: "/search",
  filter: "/filter",
  organizerProfile: "/organizer-profile",
  notifications: "/notifications",
  inviteFriend: "/invite-friend",
  share: "/share",
};

const AppRoutes = () => {
  const [currentRoute, setCurrentRoute] = useState(routes.splash);
  const [routeParams, setRouteParams] = useState({});
  const [savedEvents, setSavedEvents] = useState({});

  const toggleBookmark = (id, event) => {
    setSavedEvents((current) => {
      if (current[id]) {
        const next = { ...current };
        delete next[id];
        return next;
      }

      return { ...current, [id]: event || { id } };
    });
  };

  const navigation = useMemo(
    () => ({
      navigate: (routeName, params = {}) => {
        const nextRoute = routeName.startsWith("/")
          ? routeName
          : `/${routeName.replace("Screen", "").toLowerCase()}`;

        setCurrentRoute(nextRoute);
        setRouteParams(params);
      },
    }),
    [],
  );

  useEffect(() => {
    if (currentRoute !== routes.splash) {
      return undefined;
    }

    const timer = setTimeout(() => {
      setCurrentRoute(routes.onboarding);
    }, 2000);

    return () => clearTimeout(timer);
  }, [currentRoute]);

  switch (currentRoute) {
    case routes.splash:
      return <SplashScreen />;
    case routes.onboarding:
      return <OnboardingScreen navigation={navigation} />;
    case routes.login:
      return <LoginScreen navigation={navigation} />;
    case routes.signup:
      return <SignUpScreen navigation={navigation} />;
    case routes.forgotPassword:
      return <ForgotPasswordScreen navigation={navigation} />;
    case routes.verification:
      return (
        <VerificationScreen
          navigation={navigation}
          route={{ params: routeParams }}
        />
      );
    case routes.home:
      return (
        <HomeScreen
          navigation={navigation}
          onOpenDrawer={() => navigation.navigate(routes.menu)}
          onEventPress={(event) =>
            navigation.navigate(routes.eventDetail, { event })
          }
          onSeeAll={() => navigation.navigate(routes.allEvent)}
          onOpenEvents={() => navigation.navigate(routes.eventPage)}
          onOpenProfile={() => navigation.navigate(routes.profilePage)}
          onOpenMap={() => navigation.navigate(routes.mapPage)}
          onOpenSearch={() => navigation.navigate(routes.search)}
          onOpenFilter={() => navigation.navigate(routes.filter)}
          onNotificationPress={() => navigation.navigate(routes.notifications)}
          savedEvents={savedEvents}
          onToggleBookmark={(id, event) => toggleBookmark(id, event)}
        />
      );
    case routes.allEvent:
      return (
        <AllEvent
          navigation={navigation}
          savedEvents={savedEvents}
          onToggleBookmark={toggleBookmark}
        />
      );
    case routes.eventDetail:
      return (
        <EventDetail navigation={navigation} route={{ params: routeParams }} />
      );
    case routes.organizerProfile:
      return <OrganizerProfileScreen navigation={navigation} route={{ params: routeParams }} />;
    case routes.notifications:
      return <NotificationScreen navigation={navigation} route={{ params: routeParams }} />;
    case routes.inviteFriend:
      return <InviteFriendScreen navigation={navigation} route={{ params: routeParams }} />;
    case routes.share:
      return <ShareScreen navigation={navigation} route={{ params: routeParams }} />;
    case routes.eventPage:
      return (
        <EventPage
          navigation={navigation}
          savedEvents={savedEvents}
          onToggleBookmark={toggleBookmark}
        />
      );
    case routes.profilePage:
      return <ProfilePage navigation={navigation} />;
    case routes.mapPage:
      return <MapPage navigation={navigation} />;
    case routes.menu:
      return (
        <MenuScreen
          onNavigateBack={() => navigation.navigate(routes.home)}
          onNavigateTo={(destination) => {
            if (destination === "profile") {
              navigation.navigate(routes.profilePage);
              return;
            }

            if (destination === "logout") {
              navigation.navigate(routes.login);
            }
          }}
        />
      );
    case routes.search:
      return <SearchScreen navigation={navigation} onOpenFilter={() => navigation.navigate(routes.filter)} />;
    case routes.filter:
      return <FilterScreen navigation={navigation} />;
    default:
      return <SignUpScreen navigation={navigation} />;
  }
};

export default AppRoutes;
