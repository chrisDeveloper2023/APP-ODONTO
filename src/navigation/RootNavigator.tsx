import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import { LoginScreen } from "../screens/LoginScreen";
import { HomeScreen } from "../screens/HomeScreen";
import { AppointmentsScreen } from "../screens/AppointmentsScreen";
import { BookScreen } from "../screens/BookScreen";
import { ProfileScreen } from "../screens/ProfileScreen";
import { AppointmentDetailScreen } from "../screens/AppointmentDetailScreen";
import { colors } from "../theme/colors";

export type RootStackParamList = {
  Login: undefined;
  MainTabs: undefined;
  AppointmentDetail: { id: number };
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tabs = createBottomTabNavigator();

function AppTabs() {
  return (
    <Tabs.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: "#FFFFFF",
          borderTopColor: colors.steel,
          height: 64,
        },
        tabBarActiveTintColor: colors.tide,
        tabBarInactiveTintColor: colors.muted,
        tabBarIcon: ({ color, size }) => {
          const iconMap: Record<string, keyof typeof Ionicons.glyphMap> = {
            Home: "sparkles",
            Citas: "calendar",
            Agendar: "add-circle",
            Perfil: "person",
          };
          const name = iconMap[route.name] ?? "ellipse";
          return <Ionicons name={name} size={size} color={color} />;
        },
      })}
    >
      <Tabs.Screen name="Home" component={HomeScreen} />
      <Tabs.Screen name="Citas" component={AppointmentsScreen} />
      <Tabs.Screen name="Agendar" component={BookScreen} />
      <Tabs.Screen name="Perfil" component={ProfileScreen} />
    </Tabs.Navigator>
  );
}

type Props = {
  isSignedIn: boolean;
};

export function RootNavigator({ isSignedIn }: Props) {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShadowVisible: false }}>
        {isSignedIn ? (
          <>
            <Stack.Screen name="MainTabs" component={AppTabs} options={{ headerShown: false }} />
            <Stack.Screen
              name="AppointmentDetail"
              component={AppointmentDetailScreen}
              options={{ title: "Detalle de cita" }}
            />
          </>
        ) : (
          <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
