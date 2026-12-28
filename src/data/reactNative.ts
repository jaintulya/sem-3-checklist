import type { SubjectData } from '../types/exam';

export const reactNativeData: SubjectData = {
  "id": "react-native",
  "mcqs": [
    {
      "id": "rn-mcq-1",
      "number": 1,
      "topic": "React Native & Expo",
      "question": "Which component is used to display text in React Native?",
      "options": [
        {
          "label": "A",
          "text": "`<p>`"
        },
        {
          "label": "B",
          "text": "`<span>`"
        },
        {
          "label": "C",
          "text": "`<Text>`"
        },
        {
          "label": "D",
          "text": "`<label>`"
        }
      ],
      "correctIndex": 2,
      "explanation": "<Text> is the required React Native core component for rendering any text string; raw text outside <Text> throws a runtime error.",
      "memoryTip": "No HTML tags in RN — every visible string MUST live inside <Text>."
    },
    {
      "id": "rn-mcq-2",
      "number": 2,
      "topic": "React Native & Expo",
      "question": "Which component is used to display a loading indicator?",
      "options": [
        {
          "label": "A",
          "text": "ActivityIndicator"
        },
        {
          "label": "B",
          "text": "LoadingView"
        },
        {
          "label": "C",
          "text": "ProgressText"
        },
        {
          "label": "D",
          "text": "SpinnerView"
        }
      ],
      "correctIndex": 0,
      "explanation": "ActivityIndicator renders the platform's native loading spinner (iOS wheel / Android circular progress).",
      "memoryTip": "Spinner in RN = ActivityIndicator (key props: animating, size, color)."
    },
    {
      "id": "rn-mcq-3",
      "number": 3,
      "topic": "React Native & Expo",
      "question": "Which Expo package is used to prevent the device screen from automatically sleeping?",
      "options": [
        {
          "label": "A",
          "text": "expo-screen"
        },
        {
          "label": "B",
          "text": "expo-keep-awake"
        },
        {
          "label": "C",
          "text": "expo-device"
        },
        {
          "label": "D",
          "text": "expo-display"
        }
      ],
      "correctIndex": 1,
      "explanation": "expo-keep-awake prevents the device screen from dimming or auto-locking via useKeepAwake() or activateKeepAwakeAsync().",
      "memoryTip": "Keep screen awake = expo-keep-awake (think: video players, timers, navigation)."
    },
    {
      "id": "rn-mcq-4",
      "number": 4,
      "topic": "React Native & Expo",
      "question": "Which FlatList prop is used to display a component at the end of the list?",
      "options": [
        {
          "label": "A",
          "text": "ListHeaderComponent"
        },
        {
          "label": "B",
          "text": "ListFooterComponent"
        },
        {
          "label": "C",
          "text": "EndComponent"
        },
        {
          "label": "D",
          "text": "FooterView"
        }
      ],
      "correctIndex": 1,
      "explanation": "ListFooterComponent renders a React element or component at the bottom/end of a FlatList after all items.",
      "memoryTip": "FlatList bookends: ListHeaderComponent (top) ↔ ListFooterComponent (bottom) ↔ ListEmptyComponent (0 items)."
    },
    {
      "id": "rn-mcq-5",
      "number": 5,
      "topic": "React Native & Expo",
      "question": "Which FlatList prop is used to render multiple columns?",
      "options": [
        {
          "label": "A",
          "text": "columns"
        },
        {
          "label": "B",
          "text": "columnCount"
        },
        {
          "label": "C",
          "text": "numColumns"
        },
        {
          "label": "D",
          "text": "gridCount"
        }
      ],
      "correctIndex": 2,
      "explanation": "numColumns (e.g., numColumns={2}) renders a vertical FlatList in a multi-column grid layout.",
      "memoryTip": "Grid in FlatList = numColumns (not columns/columnCount; cannot combine with horizontal={true})."
    },
    {
      "id": "rn-mcq-6",
      "number": 6,
      "topic": "React Native & Expo",
      "question": "Which option is used to customize the background and styling of the tab bar?",
      "options": [
        {
          "label": "A",
          "text": "headerStyle"
        },
        {
          "label": "B",
          "text": "tabBarStyle"
        },
        {
          "label": "C",
          "text": "screenStyle"
        },
        {
          "label": "D",
          "text": "navigationStyle"
        }
      ],
      "correctIndex": 1,
      "explanation": "tabBarStyle customizes the bottom tab bar container's background color, height, padding, and borders in <Tabs screenOptions>.",
      "memoryTip": "Bottom bar styling starts with 'tabBar...' → tabBarStyle, tabBarIcon, tabBarLabel, tabBarBadge."
    },
    {
      "id": "rn-mcq-7",
      "number": 7,
      "topic": "React Native & Expo",
      "question": "Which Stack screen option provides the plain-text fallback title displayed in the header when `headerTitle` is not specified?",
      "options": [
        {
          "label": "A",
          "text": "headerTitle"
        },
        {
          "label": "B",
          "text": "title"
        },
        {
          "label": "C",
          "text": "screenName"
        },
        {
          "label": "D",
          "text": "pageTitle"
        }
      ],
      "correctIndex": 1,
      "explanation": "The title option sets the plain-text fallback header title (and tab label), whereas headerTitle overrides it with a string or custom component.",
      "memoryTip": "title = simple string fallback; headerTitle = string OR custom JSX header component."
    },
    {
      "id": "rn-mcq-8",
      "number": 8,
      "topic": "React Native & Expo",
      "question": "What is the purpose of a route group such as `(auth)` in Expo Router?",
      "options": [
        {
          "label": "A",
          "text": "It creates a URL segment named auth"
        },
        {
          "label": "B",
          "text": "It groups related routes without adding the group name to the URL"
        },
        {
          "label": "C",
          "text": "It creates a database collection"
        },
        {
          "label": "D",
          "text": "It automatically creates login credentials"
        }
      ],
      "correctIndex": 1,
      "explanation": "Parentheses like (auth) create an Expo Router route group that shares a _layout file without appearing in the URL path.",
      "memoryTip": "(folder) = invisible in URL (grouping/layouts); [param] = dynamic URL segment."
    },
    {
      "id": "rn-mcq-9",
      "number": 9,
      "topic": "React Native & Expo",
      "question": "Which method is used to get the current geographical location of a device?",
      "options": [
        {
          "label": "A",
          "text": "getCurrentPositionAsync()"
        },
        {
          "label": "B",
          "text": "getLocationAsync()"
        },
        {
          "label": "C",
          "text": "fetchLocation()"
        },
        {
          "label": "D",
          "text": "getDeviceLocation()"
        }
      ],
      "correctIndex": 0,
      "explanation": "Location.getCurrentPositionAsync() fetches a one-time GPS fix containing coords.latitude and coords.longitude after permission is granted.",
      "memoryTip": "One-time GPS = getCurrentPositionAsync; live stream = watchPositionAsync; cached = getLastKnownPositionAsync."
    },
    {
      "id": "rn-mcq-10",
      "number": 10,
      "topic": "React Native & Expo",
      "question": "Which API is used to check the current color scheme of the device?",
      "options": [
        {
          "label": "A",
          "text": "useTheme()"
        },
        {
          "label": "B",
          "text": "useColorScheme()"
        },
        {
          "label": "C",
          "text": "getDeviceTheme()"
        },
        {
          "label": "D",
          "text": "useAppearanceMode()"
        }
      ],
      "correctIndex": 1,
      "explanation": "useColorScheme() from 'react-native' reactively returns the OS theme ('light', 'dark', or null) so UI updates on system theme changes.",
      "memoryTip": "Dark mode hook in RN = useColorScheme() (not useTheme)."
    },
    {
      "id": "rn-mcq-11",
      "number": 11,
      "topic": "React Native & Expo",
      "question": "Which method is used to trigger biometric authentication?",
      "options": [
        {
          "label": "A",
          "text": "loginAsync()"
        },
        {
          "label": "B",
          "text": "authenticateAsync()"
        },
        {
          "label": "C",
          "text": "verifyUser()"
        },
        {
          "label": "D",
          "text": "biometricLogin()"
        }
      ],
      "correctIndex": 1,
      "explanation": "LocalAuthentication.authenticateAsync() launches the native fingerprint, Face ID, or passcode verification prompt.",
      "memoryTip": "Biometric 3-step chain: hasHardwareAsync → isEnrolledAsync → authenticateAsync."
    },
    {
      "id": "rn-mcq-12",
      "number": 12,
      "topic": "React Native & Expo",
      "question": "Which component is designed to render a list of items using lazy rendering?",
      "options": [
        {
          "label": "A",
          "text": "View"
        },
        {
          "label": "B",
          "text": "FlatList"
        },
        {
          "label": "C",
          "text": "Text"
        },
        {
          "label": "D",
          "text": "Image"
        }
      ],
      "correctIndex": 1,
      "explanation": "FlatList virtualizes rows and lazily renders only items near the viewport, avoiding memory spikes on large datasets.",
      "memoryTip": "FlatList = lazy/virtualized (big lists); ScrollView = renders ALL children upfront (short content)."
    },
    {
      "id": "rn-mcq-13",
      "number": 13,
      "topic": "React Native & Expo",
      "question": "Which React Native API is used to control device vibration?",
      "options": [
        {
          "label": "A",
          "text": "Device.vibrate()"
        },
        {
          "label": "B",
          "text": "Vibration.vibrate()"
        },
        {
          "label": "C",
          "text": "Phone.shake()"
        },
        {
          "label": "D",
          "text": "Haptic.vibrate()"
        }
      ],
      "correctIndex": 1,
      "explanation": "Vibration.vibrate(pattern) from 'react-native' triggers the device's vibration motor (for nuanced tactile pulses, use expo-haptics).",
      "memoryTip": "Built-in RN buzz = Vibration.vibrate(); Expo subtle tap feedback = expo-haptics."
    },
    {
      "id": "rn-mcq-14",
      "number": 14,
      "topic": "React Native & Expo",
      "question": "What does isAirplaneModeEnabledAsync() return?",
      "options": [
        {
          "label": "A",
          "text": "Device battery percentage"
        },
        {
          "label": "B",
          "text": "Whether airplane mode is enabled"
        },
        {
          "label": "C",
          "text": "Current GPS coordinates"
        },
        {
          "label": "D",
          "text": "Wi-Fi password"
        }
      ],
      "correctIndex": 1,
      "explanation": "Network.isAirplaneModeEnabledAsync() (Android-only in expo-network) returns a Promise resolving to a boolean indicating airplane mode status.",
      "memoryTip": "is...Async() methods in Expo always return Promise<boolean>."
    },
    {
      "id": "rn-mcq-15",
      "number": 15,
      "topic": "React Native & Expo",
      "question": "Which package is commonly used for navigation in React Native?",
      "options": [
        {
          "label": "A",
          "text": "Axios"
        },
        {
          "label": "B",
          "text": "React Navigation"
        },
        {
          "label": "C",
          "text": "Redux"
        },
        {
          "label": "D",
          "text": "Express"
        }
      ],
      "correctIndex": 1,
      "explanation": "React Navigation is the standard navigation library for React Native, and Expo Router is built directly on top of it.",
      "memoryTip": "React Navigation = core routing engine; Expo Router = file-based layer on top of it."
    },
    {
      "id": "rn-mcq-16",
      "number": 16,
      "topic": "React Native & Expo",
      "question": "What does the following route represent?\n`app/users/[userId].js`",
      "options": [
        {
          "label": "A",
          "text": "A static users screen"
        },
        {
          "label": "B",
          "text": "A dynamic user details screen"
        },
        {
          "label": "C",
          "text": "A drawer screen"
        },
        {
          "label": "D",
          "text": "A tab layout"
        }
      ],
      "correctIndex": 1,
      "explanation": "Square brackets [userId] define a dynamic URL segment so /users/42 renders that file with userId = '42' via useLocalSearchParams().",
      "memoryTip": "Brackets [x] = dynamic parameter; parentheses (x) = URL-invisible route group."
    },
    {
      "id": "rn-mcq-17",
      "number": 17,
      "topic": "React Native & Expo",
      "question": "Which Expo package is used to check the device's network connection state?",
      "options": [
        {
          "label": "A",
          "text": "expo-device"
        },
        {
          "label": "B",
          "text": "expo-network"
        },
        {
          "label": "C",
          "text": "expo-location"
        },
        {
          "label": "D",
          "text": "expo-internet"
        }
      ],
      "correctIndex": 1,
      "explanation": "expo-network inspects device connectivity (isConnected, isInternetReachable, type), local IP address, and airplane mode.",
      "memoryTip": "Network checks in Expo = expo-network (getNetworkStateAsync, getIpAddressAsync, useNetworkState)."
    },
    {
      "id": "rn-mcq-18",
      "number": 18,
      "topic": "React Native & Expo",
      "question": "Which Expo package is commonly used to access device sensors such as accelerometer?",
      "options": [
        {
          "label": "A",
          "text": "expo-sensors"
        },
        {
          "label": "B",
          "text": "expo-location"
        },
        {
          "label": "C",
          "text": "expo-camera"
        },
        {
          "label": "D",
          "text": "expo-contacts"
        }
      ],
      "correctIndex": 0,
      "explanation": "expo-sensors provides hardware sensor APIs including Accelerometer, Gyroscope, Magnetometer, Barometer, and Pedometer.",
      "memoryTip": "Motion/tilt hardware (Accelerometer, Gyroscope) = expo-sensors."
    },
    {
      "id": "rn-mcq-19",
      "number": 19,
      "topic": "React Native & Expo",
      "question": "Which file is used to define the root layout in Expo Router?",
      "options": [
        {
          "label": "A",
          "text": "index.js"
        },
        {
          "label": "B",
          "text": "_layout.js"
        },
        {
          "label": "C",
          "text": "root.js"
        },
        {
          "label": "D",
          "text": "app.js"
        }
      ],
      "correctIndex": 1,
      "explanation": "app/_layout.js (or _layout.tsx) defines the root layout navigator (Stack, Tabs, Drawer, or Slot) wrapping all child routes in Expo Router.",
      "memoryTip": "_layout = navigator/wrapper; index = default screen of a folder."
    },
    {
      "id": "rn-mcq-20",
      "number": 20,
      "topic": "React Native & Expo",
      "question": "Which TextInput prop controls the keyboard type?",
      "options": [
        {
          "label": "A",
          "text": "keyboard"
        },
        {
          "label": "B",
          "text": "keyboardType"
        },
        {
          "label": "C",
          "text": "inputKeyboard"
        },
        {
          "label": "D",
          "text": "typeKeyboard"
        }
      ],
      "correctIndex": 1,
      "explanation": "keyboardType controls which soft keyboard appears on TextInput (e.g., 'default', 'numeric', 'email-address', 'phone-pad').",
      "memoryTip": "Numeric/email keypad on TextInput = keyboardType (camelCase, ends with 'Type')."
    },
    {
      "id": "rn-mcq-21",
      "number": 21,
      "topic": "React Native & Expo",
      "question": "What does a folder name enclosed in parentheses represent in Expo Router?",
      "options": [
        {
          "label": "A",
          "text": "A dynamic route"
        },
        {
          "label": "B",
          "text": "A route group"
        },
        {
          "label": "C",
          "text": "A hidden JavaScript file"
        },
        {
          "label": "D",
          "text": "A navigation error"
        }
      ],
      "correctIndex": 1,
      "explanation": "A folder name wrapped in parentheses like (tabs) or (auth) defines an Expo Router route group omitted from the route URL.",
      "memoryTip": "(group) = organize screens & share _layout without changing the URL."
    },
    {
      "id": "rn-mcq-22",
      "number": 22,
      "topic": "React Native & Expo",
      "question": "Which Expo package is used to access the device camera?",
      "options": [
        {
          "label": "A",
          "text": "expo-location"
        },
        {
          "label": "B",
          "text": "expo-camera"
        },
        {
          "label": "C",
          "text": "expo-contacts"
        },
        {
          "label": "D",
          "text": "expo-network"
        }
      ],
      "correctIndex": 1,
      "explanation": "expo-camera provides <CameraView>, useCameraPermissions(), photo capture, video recording, and barcode scanning.",
      "memoryTip": "Live camera preview & capture = expo-camera; picking existing photos = expo-image-picker."
    },
    {
      "id": "rn-mcq-23",
      "number": 23,
      "topic": "React Native & Expo",
      "question": "Which component is used to display content over the current screen?",
      "options": [
        {
          "label": "A",
          "text": "View"
        },
        {
          "label": "B",
          "text": "Modal"
        },
        {
          "label": "C",
          "text": "FlatList"
        },
        {
          "label": "D",
          "text": "SafeAreaView"
        }
      ],
      "correctIndex": 1,
      "explanation": "Modal renders an overlay presentation above the active screen, controlled via the visible boolean prop and onRequestClose callback.",
      "memoryTip": "Overlay popup view = Modal (key props: visible, transparent, animationType)."
    },
    {
      "id": "rn-mcq-24",
      "number": 24,
      "topic": "React Native & Expo",
      "question": "What is the purpose of `router.replace()` after a successful login?",
      "options": [
        {
          "label": "A",
          "text": "To create another login screen"
        },
        {
          "label": "B",
          "text": "To replace the current login route with the home route"
        },
        {
          "label": "C",
          "text": "To close the application"
        },
        {
          "label": "D",
          "text": "To restart the navigation stack"
        }
      ],
      "correctIndex": 1,
      "explanation": "router.replace() swaps the login screen with the home screen so pressing Back cannot navigate back into the login form.",
      "memoryTip": "Login → Home = router.replace() (no Back); List → Details = router.push() (keeps Back)."
    },
    {
      "id": "rn-mcq-25",
      "number": 25,
      "topic": "React Native & Expo",
      "question": "Which component is used to display multiline text input?",
      "options": [
        {
          "label": "A",
          "text": "Text"
        },
        {
          "label": "B",
          "text": "Button"
        },
        {
          "label": "C",
          "text": "TextInput"
        },
        {
          "label": "D",
          "text": "Image"
        }
      ],
      "correctIndex": 2,
      "explanation": "TextInput accepts single-line input by default and switches to a multi-line text area when multiline={true} is set.",
      "memoryTip": "RN has no <textarea> — use <TextInput multiline /> for multi-line text."
    },
    {
      "id": "rn-mcq-26",
      "number": 26,
      "topic": "React Native & Expo",
      "question": "Which method returns the types of biometric authentication supported by the device?",
      "options": [
        {
          "label": "A",
          "text": "getSupportedTypes()"
        },
        {
          "label": "B",
          "text": "supportedAuthenticationTypesAsync()"
        },
        {
          "label": "C",
          "text": "getAuthenticationMethods()"
        },
        {
          "label": "D",
          "text": "checkBiometrics()"
        }
      ],
      "correctIndex": 1,
      "explanation": "LocalAuthentication.supportedAuthenticationTypesAsync() returns an array of AuthenticationType enums (FINGERPRINT, FACIAL_RECOGNITION, IRIS).",
      "memoryTip": "Hardware exists = hasHardwareAsync; which kinds = supportedAuthenticationTypesAsync; user set up = isEnrolledAsync."
    },
    {
      "id": "rn-mcq-27",
      "number": 27,
      "topic": "React Native & Expo",
      "question": "Which Expo package is used to control the device screen orientation?",
      "options": [
        {
          "label": "A",
          "text": "expo-screen-orientation"
        },
        {
          "label": "B",
          "text": "expo-device"
        },
        {
          "label": "C",
          "text": "expo-display"
        },
        {
          "label": "D",
          "text": "expo-screen"
        }
      ],
      "correctIndex": 0,
      "explanation": "expo-screen-orientation reads, listens to, and locks the screen orientation (portrait or landscape).",
      "memoryTip": "Lock portrait/landscape = expo-screen-orientation (lockAsync / OrientationLock)."
    },
    {
      "id": "rn-mcq-28",
      "number": 28,
      "topic": "React Native & Expo",
      "question": "Which React Native API is used to detect the hardware back button press on Android?",
      "options": [
        {
          "label": "A",
          "text": "BackButton"
        },
        {
          "label": "B",
          "text": "BackHandler"
        },
        {
          "label": "C",
          "text": "NavigationHandler"
        },
        {
          "label": "D",
          "text": "AndroidBack"
        }
      ],
      "correctIndex": 1,
      "explanation": "BackHandler from 'react-native' subscribes to Android's physical/system hardware Back button via addEventListener('hardwareBackPress', cb).",
      "memoryTip": "Android hardware Back = BackHandler (return true from handler to prevent default exit)."
    },
    {
      "id": "rn-mcq-29",
      "number": 29,
      "topic": "React Native & Expo",
      "question": "Which component is used to detect a long press interaction?",
      "options": [
        {
          "label": "A",
          "text": "Image"
        },
        {
          "label": "B",
          "text": "TextInput"
        },
        {
          "label": "C",
          "text": "Pressable"
        },
        {
          "label": "D",
          "text": "ScrollView"
        }
      ],
      "correctIndex": 2,
      "explanation": "Pressable is the modern touch component supporting onPress, onLongPress, onPressIn, onPressOut, and press-state styling.",
      "memoryTip": "Pressable = modern all-in-one touch wrapper (replaces legacy Touchable* components)."
    },
    {
      "id": "rn-mcq-30",
      "number": 30,
      "topic": "React Native & Expo",
      "question": "In which file is the Tabs layout generally defined?",
      "options": [
        {
          "label": "A",
          "text": "app/index.js"
        },
        {
          "label": "B",
          "text": "app/_layout.js"
        },
        {
          "label": "C",
          "text": "app/(tabs)/_layout.js"
        },
        {
          "label": "D",
          "text": "package.json"
        }
      ],
      "correctIndex": 2,
      "explanation": "Bottom tab navigators are conventionally placed inside a (tabs) route group at app/(tabs)/_layout.js (or _layout.tsx).",
      "memoryTip": "Tabs layout path = app/(tabs)/_layout.tsx (keeps '/tabs' out of the URL)."
    },
    {
      "id": "rn-mcq-31",
      "number": 31,
      "topic": "React Native & Expo",
      "question": "Which component is used to configure individual screens inside a Stack layout?",
      "options": [
        {
          "label": "A",
          "text": "Stack.Item"
        },
        {
          "label": "B",
          "text": "Stack.Screen"
        },
        {
          "label": "C",
          "text": "Stack.Route"
        },
        {
          "label": "D",
          "text": "Stack.Page"
        }
      ],
      "correctIndex": 1,
      "explanation": "<Stack.Screen name=\"...\" options={{ ... }} /> configures per-screen header titles, visibility, animations, and modal presentation.",
      "memoryTip": "Pattern in Expo Router: <Stack> → <Stack.Screen>, <Tabs> → <Tabs.Screen>, <Drawer> → <Drawer.Screen>."
    },
    {
      "id": "rn-mcq-32",
      "number": 32,
      "topic": "React Native & Expo",
      "question": "Which Hook is used to monitor network state in Expo Network?",
      "options": [
        {
          "label": "A",
          "text": "useInternet()"
        },
        {
          "label": "B",
          "text": "useNetworkState()"
        },
        {
          "label": "C",
          "text": "useConnection()"
        },
        {
          "label": "D",
          "text": "useDeviceNetwork()"
        }
      ],
      "correctIndex": 1,
      "explanation": "useNetworkState() is the reactive hook from expo-network that returns live connectivity details (isConnected, isInternetReachable, type).",
      "memoryTip": "One-off check = getNetworkStateAsync(); reactive hook = useNetworkState()."
    },
    {
      "id": "rn-mcq-33",
      "number": 33,
      "topic": "React Native & Expo",
      "question": "Which API is commonly used to create styles in React Native?",
      "options": [
        {
          "label": "A",
          "text": "CSS.create()"
        },
        {
          "label": "B",
          "text": "StyleSheet.create()"
        },
        {
          "label": "C",
          "text": "React.createStyle()"
        },
        {
          "label": "D",
          "text": "Component.create()"
        }
      ],
      "correctIndex": 1,
      "explanation": "StyleSheet.create() validates and creates optimized style objects using camelCase JavaScript properties instead of CSS files.",
      "memoryTip": "RN styles = StyleSheet.create({ ... }) with camelCase keys and unitless numbers (dp)."
    },
    {
      "id": "rn-mcq-34",
      "number": 34,
      "topic": "React Native & Expo",
      "question": "Which Hook is used to access the router object programmatically?",
      "options": [
        {
          "label": "A",
          "text": "useNavigation()"
        },
        {
          "label": "B",
          "text": "useRouter()"
        },
        {
          "label": "C",
          "text": "useRoute()"
        },
        {
          "label": "D",
          "text": "useScreen()"
        }
      ],
      "correctIndex": 1,
      "explanation": "useRouter() from 'expo-router' returns the router object for imperative navigation via push(), replace(), back(), and dismiss().",
      "memoryTip": "Declarative link = <Link>; imperative JS navigation = useRouter()."
    },
    {
      "id": "rn-mcq-35",
      "number": 35,
      "topic": "React Native & Expo",
      "question": "Which React Native API is used to detect the current operating system?",
      "options": [
        {
          "label": "A",
          "text": "Device.OS"
        },
        {
          "label": "B",
          "text": "Platform.OS"
        },
        {
          "label": "C",
          "text": "System.OS"
        },
        {
          "label": "D",
          "text": "Native.OS"
        }
      ],
      "correctIndex": 1,
      "explanation": "Platform.OS from 'react-native' returns the current platform string ('ios', 'android', or 'web') for OS-specific logic.",
      "memoryTip": "Check OS = Platform.OS; map values per OS = Platform.select({ ios, android })."
    },
    {
      "id": "rn-mcq-36",
      "number": 36,
      "topic": "React Native & Expo",
      "question": "Which method is used to listen for network state changes?",
      "options": [
        {
          "label": "A",
          "text": "addNetworkStateListener()"
        },
        {
          "label": "B",
          "text": "watchInternet()"
        },
        {
          "label": "C",
          "text": "trackConnection()"
        },
        {
          "label": "D",
          "text": "listenNetwork()"
        }
      ],
      "correctIndex": 0,
      "explanation": "Network.addNetworkStateListener(callback) subscribes to real-time connectivity transitions and returns a subscription with .remove().",
      "memoryTip": "Expo event listeners follow add<Event>Listener() and always clean up with sub.remove()."
    },
    {
      "id": "rn-mcq-37",
      "number": 37,
      "topic": "React Native & Expo",
      "question": "Which Expo package is used for biometric authentication, such as fingerprint and Face ID?",
      "options": [
        {
          "label": "A",
          "text": "expo-secure-store"
        },
        {
          "label": "B",
          "text": "expo-local-authentication"
        },
        {
          "label": "C",
          "text": "expo-file-system"
        },
        {
          "label": "D",
          "text": "expo-device"
        }
      ],
      "correctIndex": 1,
      "explanation": "expo-local-authentication provides native fingerprint, Face ID, and device-passcode authentication APIs.",
      "memoryTip": "Biometrics = expo-local-authentication (don't confuse with expo-secure-store for encrypted key-value storage)."
    },
    {
      "id": "rn-mcq-38",
      "number": 38,
      "topic": "React Native & Expo",
      "question": "Which Stack option is used to hide the navigation header?",
      "options": [
        {
          "label": "A",
          "text": "headerHidden"
        },
        {
          "label": "B",
          "text": "showHeader"
        },
        {
          "label": "C",
          "text": "headerShown"
        },
        {
          "label": "D",
          "text": "hideNavigation"
        }
      ],
      "correctIndex": 2,
      "explanation": "Setting headerShown: false inside Stack screenOptions or a Screen's options hides the top navigation header bar.",
      "memoryTip": "Hide Stack/Tab header = headerShown: false (positive boolean name, not headerHidden)."
    },
    {
      "id": "rn-mcq-39",
      "number": 39,
      "topic": "React Native & Expo",
      "question": "Which prop of Pressable is used to handle a long press?",
      "options": [
        {
          "label": "A",
          "text": "onHold"
        },
        {
          "label": "B",
          "text": "onLongPress"
        },
        {
          "label": "C",
          "text": "onDelay"
        },
        {
          "label": "D",
          "text": "onPressLong"
        }
      ],
      "correctIndex": 1,
      "explanation": "onLongPress fires when the user holds down a Pressable beyond delayLongPress (default 500 ms).",
      "memoryTip": "Tap = onPress; hold = onLongPress; finger down/up = onPressIn / onPressOut."
    },
    {
      "id": "rn-mcq-40",
      "number": 40,
      "topic": "React Native & Expo",
      "question": "Which Tabs option is used to change the label displayed below a tab icon?",
      "options": [
        {
          "label": "A",
          "text": "tabBarLabel"
        },
        {
          "label": "B",
          "text": "headerTitle"
        },
        {
          "label": "C",
          "text": "screenTitle"
        },
        {
          "label": "D",
          "text": "tabName"
        }
      ],
      "correctIndex": 0,
      "explanation": "tabBarLabel customizes the text label displayed beneath (or beside) a tab icon in <Tabs.Screen options>.",
      "memoryTip": "tabBarLabel sets the bottom tab text; title sets both header and fallback tab text."
    },
    {
      "id": "rn-mcq-41",
      "number": 41,
      "topic": "React Native & Expo",
      "question": "Which React Native API is used to listen for keyboard events?",
      "options": [
        {
          "label": "A",
          "text": "Keyboard"
        },
        {
          "label": "B",
          "text": "TextInput"
        },
        {
          "label": "C",
          "text": "KeyboardView"
        },
        {
          "label": "D",
          "text": "InputManager"
        }
      ],
      "correctIndex": 0,
      "explanation": "The Keyboard API from 'react-native' listens to keyboardDidShow/keyboardDidHide events and dismisses the keyboard via Keyboard.dismiss().",
      "memoryTip": "Avoid overlap = KeyboardAvoidingView (component); listen/dismiss = Keyboard (API)."
    },
    {
      "id": "rn-mcq-42",
      "number": 42,
      "topic": "React Native & Expo",
      "question": "Which component provides touch feedback with a highlight effect?",
      "options": [
        {
          "label": "A",
          "text": "TouchableHighlight"
        },
        {
          "label": "B",
          "text": "TouchableOpacity"
        },
        {
          "label": "C",
          "text": "ActivityIndicator"
        },
        {
          "label": "D",
          "text": "SafeAreaView"
        }
      ],
      "correctIndex": 0,
      "explanation": "TouchableHighlight darkens or highlights its single child's background using underlayColor while pressed.",
      "memoryTip": "Highlight/darken = TouchableHighlight (underlayColor); fade = TouchableOpacity (activeOpacity)."
    },
    {
      "id": "rn-mcq-43",
      "number": 43,
      "topic": "React Native & Expo",
      "question": "Which API is used to check the current operating system in React Native?",
      "options": [
        {
          "label": "A",
          "text": "Device.OS"
        },
        {
          "label": "B",
          "text": "Platform.OS"
        },
        {
          "label": "C",
          "text": "System.OS"
        },
        {
          "label": "D",
          "text": "Native.OS"
        }
      ],
      "correctIndex": 1,
      "explanation": "Platform.OS from 'react-native' identifies the running operating system ('ios', 'android', or 'web').",
      "memoryTip": "Platform.OS === 'ios' / 'android' (module is Platform, never Device.OS or System.OS)."
    },
    {
      "id": "rn-mcq-44",
      "number": 44,
      "topic": "React Native & Expo",
      "question": "Which method is used to retrieve contacts from a device?",
      "options": [
        {
          "label": "A",
          "text": "getContactsAsync()"
        },
        {
          "label": "B",
          "text": "fetchContacts()"
        },
        {
          "label": "C",
          "text": "getAllContacts()"
        },
        {
          "label": "D",
          "text": "readContacts()"
        }
      ],
      "correctIndex": 0,
      "explanation": "Contacts.getContactsAsync({ fields }) fetches the device's address book entries after Contacts.requestPermissionsAsync() is granted.",
      "memoryTip": "Contacts pattern: requestPermissionsAsync() → getContactsAsync({ fields })."
    },
    {
      "id": "rn-mcq-45",
      "number": 45,
      "topic": "React Native & Expo",
      "question": "Which event handler is commonly used to handle a button press in Pressable?",
      "options": [
        {
          "label": "A",
          "text": "onClick"
        },
        {
          "label": "B",
          "text": "onPress"
        },
        {
          "label": "C",
          "text": "onChange"
        },
        {
          "label": "D",
          "text": "onSubmit"
        }
      ],
      "correctIndex": 1,
      "explanation": "React Native touch components (Button, Pressable, TouchableOpacity) use onPress instead of the web DOM's onClick.",
      "memoryTip": "Web uses onClick; React Native ALWAYS uses onPress."
    },
    {
      "id": "rn-mcq-46",
      "number": 46,
      "topic": "React Native & Expo",
      "question": "What is the purpose of requesting runtime permissions in a mobile application?",
      "options": [
        {
          "label": "A",
          "text": "To increase application speed"
        },
        {
          "label": "B",
          "text": "To allow access to protected device features"
        },
        {
          "label": "C",
          "text": "To change the application theme"
        },
        {
          "label": "D",
          "text": "To install new packages"
        }
      ],
      "correctIndex": 1,
      "explanation": "Runtime permissions request explicit user consent before accessing sensitive hardware or personal data like camera, GPS, or contacts.",
      "memoryTip": "No permission = OS blocks access; always check status === 'granted' before calling native APIs."
    },
    {
      "id": "rn-mcq-47",
      "number": 47,
      "topic": "React Native & Expo",
      "question": "Which method checks whether biometric hardware is available on a device?",
      "options": [
        {
          "label": "A",
          "text": "isEnrolledAsync()"
        },
        {
          "label": "B",
          "text": "authenticateAsync()"
        },
        {
          "label": "C",
          "text": "hasHardwareAsync()"
        },
        {
          "label": "D",
          "text": "getBiometricAsync()"
        }
      ],
      "correctIndex": 2,
      "explanation": "LocalAuthentication.hasHardwareAsync() checks whether the physical device includes a biometric scanner (fingerprint/Face ID/iris).",
      "memoryTip": "Hardware check = hasHardwareAsync; user setup check = isEnrolledAsync."
    },
    {
      "id": "rn-mcq-48",
      "number": 48,
      "topic": "React Native & Expo",
      "question": "Which method is used to retrieve data from AsyncStorage?",
      "options": [
        {
          "label": "A",
          "text": "fetchItem()"
        },
        {
          "label": "B",
          "text": "getItem()"
        },
        {
          "label": "C",
          "text": "readData()"
        },
        {
          "label": "D",
          "text": "findItem()"
        }
      ],
      "correctIndex": 1,
      "explanation": "AsyncStorage.getItem(key) asynchronously returns the stored string for that key, or null if the key does not exist.",
      "memoryTip": "AsyncStorage CRUD mirrors Web localStorage (but async!): setItem, getItem, removeItem, clear."
    },
    {
      "id": "rn-mcq-49",
      "number": 49,
      "topic": "React Native & Expo",
      "question": "Which component is more suitable for a very large list of data?",
      "options": [
        {
          "label": "A",
          "text": "ScrollView"
        },
        {
          "label": "B",
          "text": "FlatList"
        },
        {
          "label": "C",
          "text": "View"
        },
        {
          "label": "D",
          "text": "Text"
        }
      ],
      "correctIndex": 1,
      "explanation": "FlatList virtualizes rows and recycles off-screen views, keeping memory and FPS stable even with thousands of records.",
      "memoryTip": "Large/dynamic list → FlatList; grouped sections → SectionList; short static screen → ScrollView."
    },
    {
      "id": "rn-mcq-50",
      "number": 50,
      "topic": "React Native & Expo",
      "question": "Which method is used to get the device's IP address?",
      "options": [
        {
          "label": "A",
          "text": "getIpAddressAsync()"
        },
        {
          "label": "B",
          "text": "getNetworkIP()"
        },
        {
          "label": "C",
          "text": "fetchIPAddress()"
        },
        {
          "label": "D",
          "text": "getDeviceIP()"
        }
      ],
      "correctIndex": 0,
      "explanation": "Network.getIpAddressAsync() from expo-network returns the device's current local IPv4 address as a Promise<string>.",
      "memoryTip": "Expo Network methods follow get<Thing>Async(): getIpAddressAsync() & getNetworkStateAsync()."
    },
    {
      "id": "rn-mcq-51",
      "number": 51,
      "topic": "React Native & Expo",
      "question": "Which prop is used to automatically focus a TextInput when it is mounted?",
      "options": [
        {
          "label": "A",
          "text": "focus"
        },
        {
          "label": "B",
          "text": "autoFocus"
        },
        {
          "label": "C",
          "text": "autoSelect"
        },
        {
          "label": "D",
          "text": "selected"
        }
      ],
      "correctIndex": 1,
      "explanation": "Setting autoFocus={true} on a TextInput focuses the field and opens the keyboard automatically once mounted.",
      "memoryTip": "TextInput auto-* props: autoFocus, autoCorrect, autoCapitalize."
    },
    {
      "id": "rn-mcq-52",
      "number": 52,
      "topic": "React Native & Expo",
      "question": "Which component is used to display a horizontal or vertical scrollable container?",
      "options": [
        {
          "label": "A",
          "text": "View"
        },
        {
          "label": "B",
          "text": "ScrollView"
        },
        {
          "label": "C",
          "text": "FlatList"
        },
        {
          "label": "D",
          "text": "Pressable"
        }
      ],
      "correctIndex": 1,
      "explanation": "ScrollView wraps arbitrary child components in a vertically (default) or horizontally (horizontal={true}) scrollable container.",
      "memoryTip": "ScrollView = general scrollable box (all children mounted immediately)."
    },
    {
      "id": "rn-mcq-53",
      "number": 53,
      "topic": "React Native & Expo",
      "question": "Which FlatList prop is used to display a component at the beginning of the list?",
      "options": [
        {
          "label": "A",
          "text": "ListFooterComponent"
        },
        {
          "label": "B",
          "text": "ListHeaderComponent"
        },
        {
          "label": "C",
          "text": "HeaderView"
        },
        {
          "label": "D",
          "text": "StartComponent"
        }
      ],
      "correctIndex": 1,
      "explanation": "ListHeaderComponent renders a component above all list items and scrolls along with the FlatList.",
      "memoryTip": "Top = ListHeaderComponent; bottom = ListFooterComponent; empty = ListEmptyComponent."
    },
    {
      "id": "rn-mcq-54",
      "number": 54,
      "topic": "React Native & Expo",
      "question": "Which company developed React Native?",
      "options": [
        {
          "label": "A",
          "text": "Google"
        },
        {
          "label": "B",
          "text": "Microsoft"
        },
        {
          "label": "C",
          "text": "Meta (Facebook)"
        },
        {
          "label": "D",
          "text": "Amazon"
        }
      ],
      "correctIndex": 2,
      "explanation": "React Native was developed and open-sourced by Meta (formerly Facebook) in 2015.",
      "memoryTip": "React + React Native = Meta (Facebook); Flutter = Google."
    },
    {
      "id": "rn-mcq-55",
      "number": 55,
      "topic": "React Native & Expo",
      "question": "Which React Native API is used to show an alert dialog with buttons?",
      "options": [
        {
          "label": "A",
          "text": "Alert.alert()"
        },
        {
          "label": "B",
          "text": "Dialog.show()"
        },
        {
          "label": "C",
          "text": "Notification.show()"
        },
        {
          "label": "D",
          "text": "Message.alert()"
        }
      ],
      "correctIndex": 0,
      "explanation": "Alert.alert(title, message, buttons) from 'react-native' launches a native OS alert popup with customizable action buttons.",
      "memoryTip": "Native popup dialog = Alert.alert(title, message, [{ text, onPress }])."
    },
    {
      "id": "rn-mcq-56",
      "number": 56,
      "topic": "React Native & Expo",
      "question": "Which Expo package is used to access the device's current location?",
      "options": [
        {
          "label": "A",
          "text": "expo-camera"
        },
        {
          "label": "B",
          "text": "expo-location"
        },
        {
          "label": "C",
          "text": "expo-device"
        },
        {
          "label": "D",
          "text": "expo-network"
        }
      ],
      "correctIndex": 1,
      "explanation": "expo-location provides GPS coordinate lookup, live location tracking, geofencing, and geocoding/reverse geocoding.",
      "memoryTip": "GPS + geocoding = expo-location (first call requestForegroundPermissionsAsync())."
    },
    {
      "id": "rn-mcq-57",
      "number": 57,
      "topic": "React Native & Expo",
      "question": "What is the purpose of the AbortController API during a file download?",
      "options": [
        {
          "label": "A",
          "text": "To restart the application"
        },
        {
          "label": "B",
          "text": "To cancel an ongoing download request"
        },
        {
          "label": "C",
          "text": "To delete all downloaded files"
        },
        {
          "label": "D",
          "text": "To increase download speed"
        }
      ],
      "correctIndex": 1,
      "explanation": "Passing an AbortController's signal lets you call controller.abort() to cancel an in-flight download or fetch request cleanly.",
      "memoryTip": "AbortController = cancel button for async network/download operations."
    },
    {
      "id": "rn-mcq-58",
      "number": 58,
      "topic": "React Native & Expo",
      "question": "What type of data does AsyncStorage store?",
      "options": [
        {
          "label": "A",
          "text": "Only images"
        },
        {
          "label": "B",
          "text": "Only videos"
        },
        {
          "label": "C",
          "text": "Key-value data as strings"
        },
        {
          "label": "D",
          "text": "Only database records"
        }
      ],
      "correctIndex": 2,
      "explanation": "AsyncStorage is an unencrypted asynchronous key-value store that only persists string values (objects require JSON.stringify/JSON.parse).",
      "memoryTip": "AsyncStorage = strings ONLY (always JSON.stringify to save objects, JSON.parse to read)."
    },
    {
      "id": "rn-mcq-59",
      "number": 59,
      "topic": "React Native & Expo",
      "question": "Which TextInput prop is used to make an input field accept multiple lines?",
      "options": [
        {
          "label": "A",
          "text": "multiple"
        },
        {
          "label": "B",
          "text": "multiline"
        },
        {
          "label": "C",
          "text": "numberOfLines"
        },
        {
          "label": "D",
          "text": "textLines"
        }
      ],
      "correctIndex": 1,
      "explanation": "multiline={true} enables multi-line input and line wrapping inside TextInput (combine with numberOfLines for visible height).",
      "memoryTip": "Enable multi-line = multiline; set visible row count = numberOfLines."
    },
    {
      "id": "rn-mcq-60",
      "number": 60,
      "topic": "React Native & Expo",
      "question": "Which Hook provides updated window dimensions when the screen size changes?",
      "options": [
        {
          "label": "A",
          "text": "useScreenSize()"
        },
        {
          "label": "B",
          "text": "useDimensions()"
        },
        {
          "label": "C",
          "text": "useWindowDimensions()"
        },
        {
          "label": "D",
          "text": "useDeviceSize()"
        }
      ],
      "correctIndex": 2,
      "explanation": "useWindowDimensions() from 'react-native' returns { width, height, scale, fontScale } and automatically re-renders on rotation/resize.",
      "memoryTip": "Reactive size hook = useWindowDimensions(); one-time snapshot = Dimensions.get('window')."
    },
    {
      "id": "rn-mcq-61",
      "number": 61,
      "topic": "React Native & Expo",
      "question": "Which method is used to navigate to a new screen while keeping the current screen in the navigation history?",
      "options": [
        {
          "label": "A",
          "text": "router.replace()"
        },
        {
          "label": "B",
          "text": "router.push()"
        },
        {
          "label": "C",
          "text": "router.back()"
        },
        {
          "label": "D",
          "text": "router.dismiss()"
        }
      ],
      "correctIndex": 1,
      "explanation": "router.push(href) appends a new screen onto the navigation stack while preserving the previous screen in Back history.",
      "memoryTip": "push = add to stack (can go back); replace = overwrite current screen (no going back)."
    },
    {
      "id": "rn-mcq-62",
      "number": 62,
      "topic": "React Native & Expo",
      "question": "Which method is used to get the device's current geographical location?",
      "options": [
        {
          "label": "A",
          "text": "getCurrentPositionAsync()"
        },
        {
          "label": "B",
          "text": "getLocationAsync()"
        },
        {
          "label": "C",
          "text": "fetchLocation()"
        },
        {
          "label": "D",
          "text": "getDeviceLocation()"
        }
      ],
      "correctIndex": 0,
      "explanation": "Location.getCurrentPositionAsync() asynchronously fetches the device's current GPS latitude, longitude, altitude, and accuracy.",
      "memoryTip": "Single fresh GPS fix = getCurrentPositionAsync()."
    },
    {
      "id": "rn-mcq-63",
      "number": 63,
      "topic": "React Native & Expo",
      "question": "Which property is used to control the zoom level of the camera?",
      "options": [
        {
          "label": "A",
          "text": "scale"
        },
        {
          "label": "B",
          "text": "zoom"
        },
        {
          "label": "C",
          "text": "cameraZoom"
        },
        {
          "label": "D",
          "text": "magnification"
        }
      ],
      "correctIndex": 1,
      "explanation": "The zoom prop on <CameraView> accepts a number from 0 (no zoom) to 1 (maximum digital zoom).",
      "memoryTip": "CameraView zoom range is normalized 0 to 1 (not 1x–10x)."
    },
    {
      "id": "rn-mcq-64",
      "number": 64,
      "topic": "React Native & Expo",
      "question": "Which route will be represented by the following file?\n`app/about.js`",
      "options": [
        {
          "label": "A",
          "text": "/home"
        },
        {
          "label": "B",
          "text": "/about"
        },
        {
          "label": "C",
          "text": "/about/index"
        },
        {
          "label": "D",
          "text": "/app/about"
        }
      ],
      "correctIndex": 1,
      "explanation": "In Expo Router's file-based routing, app/about.js (or about.tsx) maps directly to the /about route path.",
      "memoryTip": "Drop 'app/' and file extension: app/about.js → /about; app/index.js → /."
    },
    {
      "id": "rn-mcq-65",
      "number": 65,
      "topic": "React Native & Expo",
      "question": "Which component helps prevent the keyboard from covering input fields?",
      "options": [
        {
          "label": "A",
          "text": "KeyboardAvoidingView"
        },
        {
          "label": "B",
          "text": "ScrollView"
        },
        {
          "label": "C",
          "text": "ImageBackground"
        },
        {
          "label": "D",
          "text": "FlatList"
        }
      ],
      "correctIndex": 0,
      "explanation": "KeyboardAvoidingView dynamically adjusts its padding, height, or position so the soft keyboard does not cover input fields.",
      "memoryTip": "Pair KeyboardAvoidingView with behavior={Platform.OS === 'ios' ? 'padding' : 'height'}."
    },
    {
      "id": "rn-mcq-66",
      "number": 66,
      "topic": "React Native & Expo",
      "question": "What is the purpose of a native module in React Native?",
      "options": [
        {
          "label": "A",
          "text": "To write CSS styles"
        },
        {
          "label": "B",
          "text": "To access platform-specific native functionality"
        },
        {
          "label": "C",
          "text": "To create HTML pages"
        },
        {
          "label": "D",
          "text": "To manage JavaScript variables"
        }
      ],
      "correctIndex": 1,
      "explanation": "Native modules expose platform-specific Android (Kotlin/Java) and iOS (Swift/Objective-C) APIs to JavaScript via the RN bridge/JSI.",
      "memoryTip": "Need OS/hardware power beyond JS? Write or install a Native Module (TurboModule/Expo Module)."
    },
    {
      "id": "rn-mcq-67",
      "number": 67,
      "topic": "React Native & Expo",
      "question": "Which TextInput event is triggered when the text value changes?",
      "options": [
        {
          "label": "A",
          "text": "onPress"
        },
        {
          "label": "B",
          "text": "onChangeText"
        },
        {
          "label": "C",
          "text": "onSubmitEditing"
        },
        {
          "label": "D",
          "text": "onFocus"
        }
      ],
      "correctIndex": 1,
      "explanation": "onChangeText receives the updated text string directly on every keystroke, making controlled TextInput state simple.",
      "memoryTip": "RN TextInput uses onChangeText={setText} (passes string directly — no e.target.value!)."
    },
    {
      "id": "rn-mcq-68",
      "number": 68,
      "topic": "React Native & Expo",
      "question": "Which language is primarily used in React Native development?",
      "options": [
        {
          "label": "A",
          "text": "Python"
        },
        {
          "label": "B",
          "text": "Java"
        },
        {
          "label": "C",
          "text": "JavaScript"
        },
        {
          "label": "D",
          "text": "PHP"
        }
      ],
      "correctIndex": 2,
      "explanation": "React Native applications are authored primarily in JavaScript (and TypeScript) using React components and JSX.",
      "memoryTip": "RN logic/UI = JS/TS + React; compiled views = real native UIView (iOS) & android.view.View."
    },
    {
      "id": "rn-mcq-69",
      "number": 69,
      "topic": "React Native & Expo",
      "question": "Which FlatList prop is used to display content when the list is empty?",
      "options": [
        {
          "label": "A",
          "text": "EmptyComponent"
        },
        {
          "label": "B",
          "text": "ListEmptyComponent"
        },
        {
          "label": "C",
          "text": "EmptyList"
        },
        {
          "label": "D",
          "text": "NoDataComponent"
        }
      ],
      "correctIndex": 1,
      "explanation": "ListEmptyComponent renders fallback UI (e.g., 'No items found') whenever FlatList's data array has length 0.",
      "memoryTip": "Empty state in FlatList = ListEmptyComponent (starts with 'List', ends with 'Component')."
    },
    {
      "id": "rn-mcq-70",
      "number": 70,
      "topic": "React Native & Expo",
      "question": "Which method replaces the current screen with another screen?",
      "options": [
        {
          "label": "A",
          "text": "router.push()"
        },
        {
          "label": "B",
          "text": "router.back()"
        },
        {
          "label": "C",
          "text": "router.replace()"
        },
        {
          "label": "D",
          "text": "router.navigateBack()"
        }
      ],
      "correctIndex": 2,
      "explanation": "router.replace() swaps the current active route with a new one without keeping the previous screen in stack history.",
      "memoryTip": "replace = swap in place (prevents Back button returning to splash/login)."
    },
    {
      "id": "rn-mcq-71",
      "number": 71,
      "topic": "React Native & Expo",
      "question": "Which TextInput prop controls whether autocorrect is enabled?",
      "options": [
        {
          "label": "A",
          "text": "autoCorrect"
        },
        {
          "label": "B",
          "text": "autoComplete"
        },
        {
          "label": "C",
          "text": "autoFix"
        },
        {
          "label": "D",
          "text": "correctText"
        }
      ],
      "correctIndex": 0,
      "explanation": "autoCorrect (boolean, default true) enables or disables OS spelling auto-correction on a TextInput (set false for emails/usernames).",
      "memoryTip": "Turn off spell-fix on login inputs with autoCorrect={false} autoCapitalize=\"none\"."
    },
    {
      "id": "rn-mcq-72",
      "number": 72,
      "topic": "React Native & Expo",
      "question": "Which package is commonly used to store small amounts of data locally in React Native?",
      "options": [
        {
          "label": "A",
          "text": "Express"
        },
        {
          "label": "B",
          "text": "AsyncStorage"
        },
        {
          "label": "C",
          "text": "Mongoose"
        },
        {
          "label": "D",
          "text": "Axios"
        }
      ],
      "correctIndex": 1,
      "explanation": "@react-native-async-storage/async-storage persists small local key-value strings like settings, flags, and cached JSON.",
      "memoryTip": "Non-sensitive local key-value = AsyncStorage; sensitive secrets/tokens = expo-secure-store."
    },
    {
      "id": "rn-mcq-73",
      "number": 73,
      "topic": "React Native & Expo",
      "question": "Which component is used to create bottom tab navigation in Expo Router?",
      "options": [
        {
          "label": "A",
          "text": "BottomNavigation"
        },
        {
          "label": "B",
          "text": "Tabs"
        },
        {
          "label": "C",
          "text": "TabBar"
        },
        {
          "label": "D",
          "text": "NavigationTabs"
        }
      ],
      "correctIndex": 1,
      "explanation": "<Tabs> from 'expo-router' renders a bottom tab bar navigator with child <Tabs.Screen> definitions.",
      "memoryTip": "Three Expo Router navigators: Stack ('expo-router'), Tabs ('expo-router'), Drawer ('expo-router/drawer')."
    },
    {
      "id": "rn-mcq-74",
      "number": 74,
      "topic": "React Native & Expo",
      "question": "Which method is used to cancel a scheduled notification using its identifier?",
      "options": [
        {
          "label": "A",
          "text": "removeNotificationAsync()"
        },
        {
          "label": "B",
          "text": "cancelScheduledNotificationAsync()"
        },
        {
          "label": "C",
          "text": "deleteNotification()"
        },
        {
          "label": "D",
          "text": "stopNotification()"
        }
      ],
      "correctIndex": 1,
      "explanation": "Notifications.cancelScheduledNotificationAsync(identifier) cancels a specific pending local notification by its returned ID.",
      "memoryTip": "Cancel one = cancelScheduledNotificationAsync(id); cancel all = cancelAllScheduledNotificationsAsync()."
    },
    {
      "id": "rn-mcq-75",
      "number": 75,
      "topic": "React Native & Expo",
      "question": "Which value is used to activate flash in CameraView?",
      "options": [
        {
          "label": "A",
          "text": "flash=\"on\""
        },
        {
          "label": "B",
          "text": "flash=\"true\""
        },
        {
          "label": "C",
          "text": "flash={1}"
        },
        {
          "label": "D",
          "text": "flash=\"active\""
        }
      ],
      "correctIndex": 0,
      "explanation": "CameraView accepts flash=\"on\" | \"off\" | \"auto\" to control photo capture flash (use enableTorch for a steady flashlight).",
      "memoryTip": "Photo flash = flash=\"on\"|\"off\"|\"auto\" (string, not boolean); steady light = enableTorch={true}."
    },
    {
      "id": "rn-mcq-76",
      "number": 76,
      "topic": "React Native & Expo",
      "question": "Which FlatList prop is used to provide the array of items?",
      "options": [
        {
          "label": "A",
          "text": "items"
        },
        {
          "label": "B",
          "text": "listData"
        },
        {
          "label": "C",
          "text": "data"
        },
        {
          "label": "D",
          "text": "source"
        }
      ],
      "correctIndex": 2,
      "explanation": "The data prop supplies the array of items that FlatList iterates over and passes into renderItem.",
      "memoryTip": "FlatList big 3 props: data (array) + keyExtractor (unique string) + renderItem ({ item })."
    },
    {
      "id": "rn-mcq-77",
      "number": 77,
      "topic": "React Native & Expo",
      "question": "Which component provides touch feedback with an opacity change when pressed?",
      "options": [
        {
          "label": "A",
          "text": "ScrollView"
        },
        {
          "label": "B",
          "text": "TouchableOpacity"
        },
        {
          "label": "C",
          "text": "FlatList"
        },
        {
          "label": "D",
          "text": "KeyboardAvoidingView"
        }
      ],
      "correctIndex": 1,
      "explanation": "TouchableOpacity briefly lowers the wrapped view's opacity (controlled by activeOpacity) to give visual press feedback.",
      "memoryTip": "Opacity fade on press = TouchableOpacity; color underlay = TouchableHighlight."
    },
    {
      "id": "rn-mcq-78",
      "number": 78,
      "topic": "React Native & Expo",
      "question": "Which component is used to display an image in React Native?",
      "options": [
        {
          "label": "A",
          "text": "Picture"
        },
        {
          "label": "B",
          "text": "Image"
        },
        {
          "label": "C",
          "text": "Img"
        },
        {
          "label": "D",
          "text": "ImageView"
        }
      ],
      "correctIndex": 1,
      "explanation": "Image renders local assets via require('./img.png') or remote images via source={{ uri: 'https://...' }} (with explicit width/height).",
      "memoryTip": "Remote <Image source={{ uri }} /> won't appear unless you set width & height in style!"
    },
    {
      "id": "rn-mcq-79",
      "number": 79,
      "topic": "React Native & Expo",
      "question": "What is the main purpose of Drawer Navigation?",
      "options": [
        {
          "label": "A",
          "text": "To display a side navigation menu"
        },
        {
          "label": "B",
          "text": "To display a loading indicator"
        },
        {
          "label": "C",
          "text": "To create a database"
        },
        {
          "label": "D",
          "text": "To display an image gallery"
        }
      ],
      "correctIndex": 0,
      "explanation": "Drawer Navigation provides a slide-out side panel (opened via swipe or menu button) for top-level app categories and settings.",
      "memoryTip": "Stack = cards/back; Tabs = bottom bar; Drawer = slide-out side menu."
    },
    {
      "id": "rn-mcq-80",
      "number": 80,
      "topic": "React Native & Expo",
      "question": "Which class is used to work with directories in the modern Expo File System API?",
      "options": [
        {
          "label": "A",
          "text": "Folder"
        },
        {
          "label": "B",
          "text": "File"
        },
        {
          "label": "C",
          "text": "Directory"
        },
        {
          "label": "D",
          "text": "Storage"
        }
      ],
      "correctIndex": 2,
      "explanation": "The modern class-based expo-file-system API exposes Directory (folders), File (files), and Paths (document/cache roots).",
      "memoryTip": "Modern expo-file-system trio: Paths (roots) + Directory (folders) + File (files)."
    },
    {
      "id": "rn-mcq-81",
      "number": 81,
      "topic": "React Native & Expo",
      "question": "Which method can be used to check whether the navigation stack has a previous screen?",
      "options": [
        {
          "label": "A",
          "text": "router.hasPrevious()"
        },
        {
          "label": "B",
          "text": "router.canGoBack()"
        },
        {
          "label": "C",
          "text": "router.isPrevious()"
        },
        {
          "label": "D",
          "text": "router.checkBack()"
        }
      ],
      "correctIndex": 1,
      "explanation": "router.canGoBack() returns true when the navigation stack contains a previous screen that router.back() can return to.",
      "memoryTip": "Guard router.back() with if (router.canGoBack()) to avoid dead back actions on deep links."
    },
    {
      "id": "rn-mcq-82",
      "number": 82,
      "topic": "React Native & Expo",
      "question": "Which method is used to schedule a notification?",
      "options": [
        {
          "label": "A",
          "text": "sendNotification()"
        },
        {
          "label": "B",
          "text": "createNotification()"
        },
        {
          "label": "C",
          "text": "scheduleNotificationAsync()"
        },
        {
          "label": "D",
          "text": "showNotification()"
        }
      ],
      "correctIndex": 2,
      "explanation": "Notifications.scheduleNotificationAsync({ content, trigger }) schedules a local notification immediately or at a future trigger.",
      "memoryTip": "Schedule local alert = scheduleNotificationAsync({ content: { title, body }, trigger })."
    },
    {
      "id": "rn-mcq-83",
      "number": 83,
      "topic": "React Native & Expo",
      "question": "Which Hook returns the current pathname in Expo Router?",
      "options": [
        {
          "label": "A",
          "text": "useRouter()"
        },
        {
          "label": "B",
          "text": "usePathname()"
        },
        {
          "label": "C",
          "text": "useLocalSearchParams()"
        },
        {
          "label": "D",
          "text": "useSegments()"
        }
      ],
      "correctIndex": 1,
      "explanation": "usePathname() from 'expo-router' returns the currently active URL pathname string (e.g., '/users/42') without query parameters.",
      "memoryTip": "Current path string = usePathname(); route params = useLocalSearchParams(); path array = useSegments()."
    },
    {
      "id": "rn-mcq-84",
      "number": 84,
      "topic": "React Native & Expo",
      "question": "Which Hook is useful for performing an effect when a screen gains focus?",
      "options": [
        {
          "label": "A",
          "text": "useFocusEffect()"
        },
        {
          "label": "B",
          "text": "useScreenEffect()"
        },
        {
          "label": "C",
          "text": "useActiveEffect()"
        },
        {
          "label": "D",
          "text": "useRouteEffect()"
        }
      ],
      "correctIndex": 0,
      "explanation": "useFocusEffect() runs a side effect every time a screen becomes focused (wrap the callback in useCallback to avoid infinite loops).",
      "memoryTip": "Mount only = useEffect; every time screen gains focus = useFocusEffect(useCallback(...))."
    },
    {
      "id": "rn-mcq-85",
      "number": 85,
      "topic": "React Native & Expo",
      "question": "Which Tabs option is used to display a notification badge on a tab?",
      "options": [
        {
          "label": "A",
          "text": "badge"
        },
        {
          "label": "B",
          "text": "tabBarBadge"
        },
        {
          "label": "C",
          "text": "notification"
        },
        {
          "label": "D",
          "text": "tabNotification"
        }
      ],
      "correctIndex": 1,
      "explanation": "tabBarBadge displays a small counter or string badge (e.g., unread count 3) over a tab icon in <Tabs.Screen options>.",
      "memoryTip": "Unread count bubble on a tab = tabBarBadge (part of the tabBar* option family)."
    },
    {
      "id": "rn-mcq-86",
      "number": 86,
      "topic": "React Native & Expo",
      "question": "Which Expo package is used to implement local notifications?",
      "options": [
        {
          "label": "A",
          "text": "expo-alert"
        },
        {
          "label": "B",
          "text": "expo-notifications"
        },
        {
          "label": "C",
          "text": "expo-messages"
        },
        {
          "label": "D",
          "text": "expo-device"
        }
      ],
      "correctIndex": 1,
      "explanation": "expo-notifications handles scheduling local notifications, displaying foreground alerts, and receiving remote push notifications.",
      "memoryTip": "Both local AND push notifications live in one package: expo-notifications."
    },
    {
      "id": "rn-mcq-87",
      "number": 87,
      "topic": "React Native & Expo",
      "question": "What is the purpose of the index.js file inside an Expo Router directory?",
      "options": [
        {
          "label": "A",
          "text": "To define the application theme"
        },
        {
          "label": "B",
          "text": "To represent the default route of that directory"
        },
        {
          "label": "C",
          "text": "To configure API requests"
        },
        {
          "label": "D",
          "text": "To define global styles"
        }
      ],
      "correctIndex": 1,
      "explanation": "index.js (or index.tsx) represents the default/root route of its enclosing directory (e.g., app/profile/index.js → /profile).",
      "memoryTip": "index = default route of a folder; _layout = shared navigator wrapper."
    },
    {
      "id": "rn-mcq-88",
      "number": 88,
      "topic": "React Native & Expo",
      "question": "Which component is used as a basic container in React Native?",
      "options": [
        {
          "label": "A",
          "text": "`<div>`"
        },
        {
          "label": "B",
          "text": "`<View>`"
        },
        {
          "label": "C",
          "text": "`<section>`"
        },
        {
          "label": "D",
          "text": "`<container>`"
        }
      ],
      "correctIndex": 1,
      "explanation": "<View> is React Native's core layout container (equivalent to web <div>), using Flexbox with flexDirection: 'column' by default.",
      "memoryTip": "<View> = native <div>, but Flexbox defaults to COLUMN (vertical) instead of row!"
    },
    {
      "id": "rn-mcq-89",
      "number": 89,
      "topic": "React Native & Expo",
      "question": "What is the purpose of the `initialRouteName` option in a navigator?",
      "options": [
        {
          "label": "A",
          "text": "To define the initial route of the navigator"
        },
        {
          "label": "B",
          "text": "To delete the first screen"
        },
        {
          "label": "C",
          "text": "To change the application name"
        },
        {
          "label": "D",
          "text": "To disable navigation"
        }
      ],
      "correctIndex": 0,
      "explanation": "initialRouteName specifies which screen inside a Stack, Tabs, or Drawer navigator renders first by default.",
      "memoryTip": "Start screen override in a navigator = initialRouteName."
    },
    {
      "id": "rn-mcq-90",
      "number": 90,
      "topic": "React Native & Expo",
      "question": "Which Expo package is used to access device contacts?",
      "options": [
        {
          "label": "A",
          "text": "expo-sharing"
        },
        {
          "label": "B",
          "text": "expo-contacts"
        },
        {
          "label": "C",
          "text": "expo-clipboard"
        },
        {
          "label": "D",
          "text": "expo-device"
        }
      ],
      "correctIndex": 1,
      "explanation": "expo-contacts reads, searches, creates, and opens native forms for the user's device address book.",
      "memoryTip": "Phonebook access = expo-contacts (permission: requestPermissionsAsync)."
    },
    {
      "id": "rn-mcq-91",
      "number": 91,
      "topic": "React Native & Expo",
      "question": "Which component provides a way to handle different touch interactions with a customizable press state?",
      "options": [
        {
          "label": "A",
          "text": "Pressable"
        },
        {
          "label": "B",
          "text": "Text"
        },
        {
          "label": "C",
          "text": "Image"
        },
        {
          "label": "D",
          "text": "View"
        }
      ],
      "correctIndex": 0,
      "explanation": "Pressable accepts a function for style/children receiving ({ pressed }) so you can fully customize pressed visual states.",
      "memoryTip": "style={({ pressed }) => [styles.btn, pressed && styles.pressed]} is Pressable's superpower."
    },
    {
      "id": "rn-mcq-92",
      "number": 92,
      "topic": "React Native & Expo",
      "question": "Which Expo package is used to provide haptic feedback?",
      "options": [
        {
          "label": "A",
          "text": "expo-vibration"
        },
        {
          "label": "B",
          "text": "expo-haptics"
        },
        {
          "label": "C",
          "text": "expo-touch"
        },
        {
          "label": "D",
          "text": "expo-feedback"
        }
      ],
      "correctIndex": 1,
      "explanation": "expo-haptics triggers crisp native tactile feedback via impactAsync(), notificationAsync(), and selectionAsync().",
      "memoryTip": "Subtle native tap/success pulse = expo-haptics; raw vibration motor = RN Vibration."
    },
    {
      "id": "rn-mcq-93",
      "number": 93,
      "topic": "React Native & Expo",
      "question": "Which Expo package is used to access device battery information?",
      "options": [
        {
          "label": "A",
          "text": "expo-battery"
        },
        {
          "label": "B",
          "text": "expo-device"
        },
        {
          "label": "C",
          "text": "expo-power"
        },
        {
          "label": "D",
          "text": "expo-storage"
        }
      ],
      "correctIndex": 0,
      "explanation": "expo-battery reads battery level (0–1), charging state, and low-power mode, plus listens for battery changes.",
      "memoryTip": "Battery level/charging = expo-battery; phone model/OS version = expo-device."
    },
    {
      "id": "rn-mcq-94",
      "number": 94,
      "topic": "React Native & Expo",
      "question": "Which component is used to display a native alert dialog?",
      "options": [
        {
          "label": "A",
          "text": "Dialog"
        },
        {
          "label": "B",
          "text": "Alert"
        },
        {
          "label": "C",
          "text": "Modal"
        },
        {
          "label": "D",
          "text": "Notification"
        }
      ],
      "correctIndex": 1,
      "explanation": "Alert is a React Native API module (not a JSX component) whose Alert.alert() method shows a native OS popup dialog.",
      "memoryTip": "System dialog = Alert.alert() (imperative JS API, not <Alert /> JSX!)."
    },
    {
      "id": "rn-mcq-95",
      "number": 95,
      "topic": "React Native & Expo",
      "question": "What is the purpose of `useNavigation()`?",
      "options": [
        {
          "label": "A",
          "text": "To access navigation-related functionality"
        },
        {
          "label": "B",
          "text": "To create a database"
        },
        {
          "label": "C",
          "text": "To request permissions"
        },
        {
          "label": "D",
          "text": "To manage device storage"
        }
      ],
      "correctIndex": 0,
      "explanation": "useNavigation() returns the underlying React Navigation object for actions like setOptions(), addListener(), or openDrawer().",
      "memoryTip": "URL routing = useRouter(); low-level React Navigation control (e.g., setOptions) = useNavigation()."
    },
    {
      "id": "rn-mcq-96",
      "number": 96,
      "topic": "React Native & Expo",
      "question": "Why is setNotificationChannelAsync() used on Android?",
      "options": [
        {
          "label": "A",
          "text": "To access device contacts"
        },
        {
          "label": "B",
          "text": "To configure notification channels"
        },
        {
          "label": "C",
          "text": "To capture images"
        },
        {
          "label": "D",
          "text": "To access device storage"
        }
      ],
      "correctIndex": 1,
      "explanation": "Android 8+ (API 26+) requires notification channels via setNotificationChannelAsync() to configure importance, sound, and vibration.",
      "memoryTip": "Android 8+ silent notifications trap → ALWAYS create a channel with setNotificationChannelAsync()."
    },
    {
      "id": "rn-mcq-97",
      "number": 97,
      "topic": "React Native & Expo",
      "question": "Which method is used to open the native contact form?",
      "options": [
        {
          "label": "A",
          "text": "addContactAsync()"
        },
        {
          "label": "B",
          "text": "createContact()"
        },
        {
          "label": "C",
          "text": "presentFormAsync()"
        },
        {
          "label": "D",
          "text": "openContactForm()"
        }
      ],
      "correctIndex": 2,
      "explanation": "Contacts.presentFormAsync(contactId, contactData) opens the OS's native contact creation or editing UI.",
      "memoryTip": "Read contacts = getContactsAsync(); open native add/edit UI = presentFormAsync()."
    },
    {
      "id": "rn-mcq-98",
      "number": 98,
      "topic": "React Native & Expo",
      "question": "Which component is used to render different UI content depending on the operating system?",
      "options": [
        {
          "label": "A",
          "text": "Platform"
        },
        {
          "label": "B",
          "text": "PlatformView"
        },
        {
          "label": "C",
          "text": "NativeView"
        },
        {
          "label": "D",
          "text": "DeviceView"
        }
      ],
      "correctIndex": 0,
      "explanation": "Platform is a React Native API module (not a JSX component) providing Platform.OS and Platform.select() for OS-specific UI and styles.",
      "memoryTip": "OS branching = Platform.OS or Platform.select({ ios, android, default })."
    },
    {
      "id": "rn-mcq-99",
      "number": 99,
      "topic": "React Native & Expo",
      "question": "Which method is used to copy text into the clipboard?",
      "options": [
        {
          "label": "A",
          "text": "getStringAsync()"
        },
        {
          "label": "B",
          "text": "copyTextAsync()"
        },
        {
          "label": "C",
          "text": "setStringAsync()"
        },
        {
          "label": "D",
          "text": "writeClipboard()"
        }
      ],
      "correctIndex": 2,
      "explanation": "Clipboard.setStringAsync(text) from expo-clipboard writes a plain-text string to the system clipboard.",
      "memoryTip": "Copy = setStringAsync(text); Paste = getStringAsync(); Check = hasStringAsync()."
    },
    {
      "id": "rn-mcq-100",
      "number": 100,
      "topic": "React Native & Expo",
      "question": "Which component acts as a placeholder for the current child route inside a layout?",
      "options": [
        {
          "label": "A",
          "text": "Slot"
        },
        {
          "label": "B",
          "text": "View"
        },
        {
          "label": "C",
          "text": "Screen"
        },
        {
          "label": "D",
          "text": "Link"
        }
      ],
      "correctIndex": 0,
      "explanation": "<Slot /> renders the currently matched child route inside an Expo Router _layout file without adding Stack/Tabs UI chrome.",
      "memoryTip": "<Slot /> in Expo Router ≈ {children} in Next.js layout (bare placeholder, no header/tabs)."
    },
    {
      "id": "rn-mcq-101",
      "number": 101,
      "topic": "React Native & Expo",
      "question": "Which Expo package is used to schedule local notifications?",
      "options": [
        {
          "label": "A",
          "text": "expo-camera"
        },
        {
          "label": "B",
          "text": "expo-notifications"
        },
        {
          "label": "C",
          "text": "expo-location"
        },
        {
          "label": "D",
          "text": "expo-media-library"
        }
      ],
      "correctIndex": 1,
      "explanation": "expo-notifications provides scheduleNotificationAsync() to trigger time-interval, calendar, or daily local notifications.",
      "memoryTip": "All Expo notification tasks (local + push) → expo-notifications."
    },
    {
      "id": "rn-mcq-102",
      "number": 102,
      "topic": "React Native & Expo",
      "question": "Which Expo package is used to select images or videos from the device's media library?",
      "options": [
        {
          "label": "A",
          "text": "expo-image-picker"
        },
        {
          "label": "B",
          "text": "expo-camera"
        },
        {
          "label": "C",
          "text": "expo-media"
        },
        {
          "label": "D",
          "text": "expo-gallery"
        }
      ],
      "correctIndex": 0,
      "explanation": "expo-image-picker launches the native photo/video gallery (launchImageLibraryAsync) or camera (launchCameraAsync) to pick media.",
      "memoryTip": "Pick from gallery = expo-image-picker; save/query whole album = expo-media-library."
    },
    {
      "id": "rn-mcq-103",
      "number": 103,
      "topic": "React Native & Expo",
      "question": "Which Expo package is used for fingerprint and Face ID authentication?",
      "options": [
        {
          "label": "A",
          "text": "expo-authentication"
        },
        {
          "label": "B",
          "text": "expo-local-authentication"
        },
        {
          "label": "C",
          "text": "expo-security"
        },
        {
          "label": "D",
          "text": "expo-biometric"
        }
      ],
      "correctIndex": 1,
      "explanation": "expo-local-authentication interfaces with iOS Face ID/Touch ID and Android BiometricPrompt for local identity verification.",
      "memoryTip": "Fingerprint / Face ID = expo-local-authentication (local device unlock, not server OAuth)."
    },
    {
      "id": "rn-mcq-104",
      "number": 104,
      "topic": "React Native & Expo",
      "question": "What is Expo Router based on?",
      "options": [
        {
          "label": "A",
          "text": "Component-based routing"
        },
        {
          "label": "B",
          "text": "File-based routing"
        },
        {
          "label": "C",
          "text": "Database-based routing"
        },
        {
          "label": "D",
          "text": "API-based routing"
        }
      ],
      "correctIndex": 1,
      "explanation": "Expo Router implements file-based routing where files and folders inside app/ automatically define screens and deep links.",
      "memoryTip": "Expo Router = Next.js-style file-based routing for React Native."
    },
    {
      "id": "rn-mcq-105",
      "number": 105,
      "topic": "React Native & Expo",
      "question": "Which component is used to create a scrollable list of items?",
      "options": [
        {
          "label": "A",
          "text": "View"
        },
        {
          "label": "B",
          "text": "FlatList"
        },
        {
          "label": "C",
          "text": "TextInput"
        },
        {
          "label": "D",
          "text": "Image"
        }
      ],
      "correctIndex": 1,
      "explanation": "FlatList renders a high-performance virtualized scrollable list from a data array and renderItem callback.",
      "memoryTip": "Standard RN list component = FlatList (add SectionList when items need section headers)."
    },
    {
      "id": "rn-mcq-106",
      "number": 106,
      "topic": "React Native & Expo",
      "question": "Which component helps content avoid overlapping with system interface areas?",
      "options": [
        {
          "label": "A",
          "text": "SafeAreaView"
        },
        {
          "label": "B",
          "text": "Modal"
        },
        {
          "label": "C",
          "text": "FlatList"
        },
        {
          "label": "D",
          "text": "Pressable"
        }
      ],
      "correctIndex": 0,
      "explanation": "SafeAreaView insets content so it avoids notches, Dynamic Island, status bars, and home indicators (use react-native-safe-area-context for both iOS & Android).",
      "memoryTip": "Avoid notch/status-bar overlap = SafeAreaView (prefer react-native-safe-area-context over RN's iOS-only built-in)."
    },
    {
      "id": "rn-mcq-107",
      "number": 107,
      "topic": "React Native & Expo",
      "question": "Which Expo package is used to access the device clipboard?",
      "options": [
        {
          "label": "A",
          "text": "expo-sharing"
        },
        {
          "label": "B",
          "text": "expo-clipboard"
        },
        {
          "label": "C",
          "text": "expo-storage"
        },
        {
          "label": "D",
          "text": "expo-copy"
        }
      ],
      "correctIndex": 1,
      "explanation": "expo-clipboard lets React Native apps copy (setStringAsync) and paste (getStringAsync) text or images via the OS clipboard.",
      "memoryTip": "Copy/paste package = expo-clipboard; share files to other apps = expo-sharing."
    },
    {
      "id": "rn-mcq-108",
      "number": 108,
      "topic": "React Native & Expo",
      "question": "Which package is commonly used to display maps in React Native?",
      "options": [
        {
          "label": "A",
          "text": "expo-maps"
        },
        {
          "label": "B",
          "text": "react-native-maps"
        },
        {
          "label": "C",
          "text": "expo-location-maps"
        },
        {
          "label": "D",
          "text": "react-maps-native"
        }
      ],
      "correctIndex": 1,
      "explanation": "react-native-maps is the standard cross-platform React Native library for embedding interactive Apple Maps and Google Maps (<MapView>, <Marker>).",
      "memoryTip": "GPS coordinates = expo-location; visual map UI = react-native-maps."
    },
    {
      "id": "rn-mcq-109",
      "number": 109,
      "topic": "React Native & Expo",
      "question": "Which Image prop is used to load an image from a remote URL?",
      "options": [
        {
          "label": "A",
          "text": "source"
        },
        {
          "label": "B",
          "text": "uri"
        },
        {
          "label": "C",
          "text": "imageURL"
        },
        {
          "label": "D",
          "text": "remoteSource"
        }
      ],
      "correctIndex": 0,
      "explanation": "Image uses source={{ uri: 'https://...' }} for remote images (and require('./local.png') for bundled assets).",
      "memoryTip": "HTML uses src=\"...\"; RN <Image> uses source={{ uri: '...' }} + explicit width/height."
    },
    {
      "id": "rn-mcq-110",
      "number": 110,
      "topic": "React Native & Expo",
      "question": "Which parameter can be used inside the tabBarIcon callback to determine whether a tab is selected?",
      "options": [
        {
          "label": "A",
          "text": "active"
        },
        {
          "label": "B",
          "text": "selected"
        },
        {
          "label": "C",
          "text": "focused"
        },
        {
          "label": "D",
          "text": "current"
        }
      ],
      "correctIndex": 2,
      "explanation": "The tabBarIcon callback receives ({ focused, color, size }) where focused is true when that tab is currently active.",
      "memoryTip": "tabBarIcon destructuring trio: ({ focused, color, size }) => <Icon ... />."
    },
    {
      "id": "rn-mcq-111",
      "number": 111,
      "topic": "React Native & Expo",
      "question": "Can Stack Navigation and Tab Navigation be used together in an Expo Router application?",
      "options": [
        {
          "label": "A",
          "text": "No, only one navigation type is allowed"
        },
        {
          "label": "B",
          "text": "Yes, using nested layouts"
        },
        {
          "label": "C",
          "text": "Only on Android"
        },
        {
          "label": "D",
          "text": "Only with Redux"
        }
      ],
      "correctIndex": 1,
      "explanation": "Expo Router composes Stack and Tabs seamlessly using nested _layout files (e.g., root Stack wrapping app/(tabs)/_layout.tsx).",
      "memoryTip": "Nest navigators via folders: Root _layout (<Stack>) → (tabs)/_layout (<Tabs>)."
    },
    {
      "id": "rn-mcq-112",
      "number": 112,
      "topic": "React Native & Expo",
      "question": "What does reverseGeocodeAsync() do?",
      "options": [
        {
          "label": "A",
          "text": "Converts an address into coordinates"
        },
        {
          "label": "B",
          "text": "Converts coordinates into address information"
        },
        {
          "label": "C",
          "text": "Tracks device movement"
        },
        {
          "label": "D",
          "text": "Calculates internet speed"
        }
      ],
      "correctIndex": 1,
      "explanation": "Location.reverseGeocodeAsync({ latitude, longitude }) converts GPS coordinates into an array of human-readable address objects.",
      "memoryTip": "Geocode = Address → Lat/Lng; Reverse Geocode = Lat/Lng → Address."
    },
    {
      "id": "rn-mcq-113",
      "number": 113,
      "topic": "React Native & Expo",
      "question": "Which React Native API is used to detect application state changes such as active and background?",
      "options": [
        {
          "label": "A",
          "text": "AppState"
        },
        {
          "label": "B",
          "text": "ApplicationStatus"
        },
        {
          "label": "C",
          "text": "DeviceState"
        },
        {
          "label": "D",
          "text": "ScreenState"
        }
      ],
      "correctIndex": 0,
      "explanation": "AppState from 'react-native' tracks app foreground/background transitions ('active', 'background', 'inactive') via AppState.addEventListener('change', cb).",
      "memoryTip": "Foreground vs background lifecycle = AppState (useful for pausing timers/sockets)."
    },
    {
      "id": "rn-mcq-114",
      "number": 114,
      "topic": "React Native & Expo",
      "question": "Which Expo package is used to access the device's contacts?",
      "options": [
        {
          "label": "A",
          "text": "expo-contacts"
        },
        {
          "label": "B",
          "text": "expo-sharing"
        },
        {
          "label": "C",
          "text": "expo-clipboard"
        },
        {
          "label": "D",
          "text": "expo-network"
        }
      ],
      "correctIndex": 0,
      "explanation": "expo-contacts provides runtime permission requests and CRUD methods for the user's device contacts.",
      "memoryTip": "Contacts package = expo-contacts (fields: Contacts.Fields.Name, PhoneNumbers, Emails)."
    },
    {
      "id": "rn-mcq-115",
      "number": 115,
      "topic": "React Native & Expo",
      "question": "Which component is used to display an image as the background of another component?",
      "options": [
        {
          "label": "A",
          "text": "Image"
        },
        {
          "label": "B",
          "text": "ImageBackground"
        },
        {
          "label": "C",
          "text": "BackgroundImage"
        },
        {
          "label": "D",
          "text": "ImageContainer"
        }
      ],
      "correctIndex": 1,
      "explanation": "ImageBackground renders an image behind nested child components because standard <Image> does not support children.",
      "memoryTip": "Text/overlay on top of an image → use <ImageBackground>, never children inside <Image>."
    },
    {
      "id": "rn-mcq-116",
      "number": 116,
      "topic": "React Native & Expo",
      "question": "Which Expo component is used to display a live camera preview?",
      "options": [
        {
          "label": "A",
          "text": "Camera"
        },
        {
          "label": "B",
          "text": "CameraView"
        },
        {
          "label": "C",
          "text": "CameraPreview"
        },
        {
          "label": "D",
          "text": "ImageCamera"
        }
      ],
      "correctIndex": 1,
      "explanation": "<CameraView> from expo-camera renders the live native camera preview (replacing the deprecated <Camera> component in modern Expo).",
      "memoryTip": "Modern expo-camera component = <CameraView> (not legacy <Camera>)."
    },
    {
      "id": "rn-mcq-117",
      "number": 117,
      "topic": "React Native & Expo",
      "question": "Which component is used to display the device status bar?",
      "options": [
        {
          "label": "A",
          "text": "NavigationBar"
        },
        {
          "label": "B",
          "text": "StatusBar"
        },
        {
          "label": "C",
          "text": "HeaderBar"
        },
        {
          "label": "D",
          "text": "Toolbar"
        }
      ],
      "correctIndex": 1,
      "explanation": "StatusBar (from 'react-native' or 'expo-status-bar') controls the top system status bar's text/icon style, background color, and visibility.",
      "memoryTip": "Top clock/battery bar styling = <StatusBar style=\"light\" /> (expo-status-bar) or barStyle (RN)."
    },
    {
      "id": "rn-mcq-118",
      "number": 118,
      "topic": "React Native & Expo",
      "question": "Which React Native API is used to get the device screen dimensions?",
      "options": [
        {
          "label": "A",
          "text": "ScreenSize"
        },
        {
          "label": "B",
          "text": "Dimensions"
        },
        {
          "label": "C",
          "text": "DeviceWidth"
        },
        {
          "label": "D",
          "text": "WindowSize"
        }
      ],
      "correctIndex": 1,
      "explanation": "Dimensions.get('window') returns the viewport's width and height (use useWindowDimensions() when reactive updates on rotation are needed).",
      "memoryTip": "Static size lookup = Dimensions.get('window'); reactive hook = useWindowDimensions()."
    },
    {
      "id": "rn-mcq-119",
      "number": 119,
      "topic": "React Native & Expo",
      "question": "Which method is used to save data in AsyncStorage?",
      "options": [
        {
          "label": "A",
          "text": "setItem()"
        },
        {
          "label": "B",
          "text": "saveData()"
        },
        {
          "label": "C",
          "text": "storeItem()"
        },
        {
          "label": "D",
          "text": "insertItem()"
        }
      ],
      "correctIndex": 0,
      "explanation": "AsyncStorage.setItem(key, value) asynchronously persists a string value under the given key on the device.",
      "memoryTip": "Save = setItem(k, v); Read = getItem(k); Delete = removeItem(k)."
    },
    {
      "id": "rn-mcq-120",
      "number": 120,
      "topic": "React Native & Expo",
      "question": "Which React Native API is used to open an external URL?",
      "options": [
        {
          "label": "A",
          "text": "Navigation.openURL()"
        },
        {
          "label": "B",
          "text": "Linking.openURL()"
        },
        {
          "label": "C",
          "text": "Browser.open()"
        },
        {
          "label": "D",
          "text": "URL.navigate()"
        }
      ],
      "correctIndex": 1,
      "explanation": "Linking.openURL(url) opens external websites, phone dialers (tel:), email clients (mailto:), or deep-linked apps.",
      "memoryTip": "In-app route = Expo Router <Link>; external browser/app URL = RN Linking.openURL()."
    },
    {
      "id": "rn-mcq-121",
      "number": 121,
      "topic": "React Native & Expo",
      "question": "Which directory is generally used for temporary application files?",
      "options": [
        {
          "label": "A",
          "text": "Paths.document"
        },
        {
          "label": "B",
          "text": "Paths.cache"
        },
        {
          "label": "C",
          "text": "Paths.bundle"
        },
        {
          "label": "D",
          "text": "Paths.download"
        }
      ],
      "correctIndex": 1,
      "explanation": "Paths.cache points to the app's temporary cache directory, which the OS may purge automatically when device storage runs low.",
      "memoryTip": "Temporary/re-creatable = Paths.cache; permanent user files = Paths.document."
    },
    {
      "id": "rn-mcq-122",
      "number": 122,
      "topic": "React Native & Expo",
      "question": "What happens when `href: null` is configured for a tab screen?",
      "options": [
        {
          "label": "A",
          "text": "The screen gets deleted"
        },
        {
          "label": "B",
          "text": "The screen is hidden from the tab bar"
        },
        {
          "label": "C",
          "text": "The entire tab navigation stops"
        },
        {
          "label": "D",
          "text": "The screen becomes a modal"
        }
      ],
      "correctIndex": 1,
      "explanation": "Setting href: null on <Tabs.Screen options={{ href: null }}> keeps the route navigable programmatically while hiding its button from the tab bar.",
      "memoryTip": "Hide a route from the bottom tab bar without deleting it = options={{ href: null }}."
    },
    {
      "id": "rn-mcq-123",
      "number": 123,
      "topic": "React Native & Expo",
      "question": "Which component is used to create drawer navigation in Expo Router?",
      "options": [
        {
          "label": "A",
          "text": "Drawer"
        },
        {
          "label": "B",
          "text": "SideMenu"
        },
        {
          "label": "C",
          "text": "NavigationDrawer"
        },
        {
          "label": "D",
          "text": "MenuNavigator"
        }
      ],
      "correctIndex": 0,
      "explanation": "<Drawer> imported from 'expo-router/drawer' creates a slide-out side navigation menu inside a _layout file.",
      "memoryTip": "Drawer has its own subpath import: 'expo-router/drawer' (requires react-native-gesture-handler & reanimated)."
    },
    {
      "id": "rn-mcq-124",
      "number": 124,
      "topic": "React Native & Expo",
      "question": "Which component is used to create stack-based navigation in Expo Router?",
      "options": [
        {
          "label": "A",
          "text": "Stack"
        },
        {
          "label": "B",
          "text": "NavigationStack"
        },
        {
          "label": "C",
          "text": "RouterStack"
        },
        {
          "label": "D",
          "text": "ScreenStack"
        }
      ],
      "correctIndex": 0,
      "explanation": "<Stack> from 'expo-router' manages a LIFO screen stack with automatic headers, back navigation, and transitions.",
      "memoryTip": "Push/pop card history = <Stack> from 'expo-router'."
    },
    {
      "id": "rn-mcq-125",
      "number": 125,
      "topic": "React Native & Expo",
      "question": "Which ScrollView prop controls whether horizontal scrolling is enabled?",
      "options": [
        {
          "label": "A",
          "text": "horizontal"
        },
        {
          "label": "B",
          "text": "direction"
        },
        {
          "label": "C",
          "text": "scrollDirection"
        },
        {
          "label": "D",
          "text": "isHorizontal"
        }
      ],
      "correctIndex": 0,
      "explanation": "Passing horizontal={true} (or simply horizontal) switches a ScrollView from vertical to side-by-side horizontal scrolling.",
      "memoryTip": "Sideways ScrollView/FlatList = horizontal prop (boolean, default false)."
    },
    {
      "id": "rn-mcq-126",
      "number": 126,
      "topic": "React Native & Expo",
      "question": "Which component is used to display a button that performs an action when pressed?",
      "options": [
        {
          "label": "A",
          "text": "TouchableText"
        },
        {
          "label": "B",
          "text": "PressableButton"
        },
        {
          "label": "C",
          "text": "Button"
        },
        {
          "label": "D",
          "text": "Click"
        }
      ],
      "correctIndex": 2,
      "explanation": "<Button title=\"...\" onPress={...} /> renders a basic platform-styled native button (use Pressable when custom styling is needed).",
      "memoryTip": "<Button> takes a 'title' prop (not children!) and has minimal styling; use <Pressable> for custom buttons."
    },
    {
      "id": "rn-mcq-127",
      "number": 127,
      "topic": "React Native & Expo",
      "question": "Which option is commonly used to hide the back button text in a Stack header?",
      "options": [
        {
          "label": "A",
          "text": "headerBackVisible"
        },
        {
          "label": "B",
          "text": "headerBackTitleVisible"
        },
        {
          "label": "C",
          "text": "headerBackTitle"
        },
        {
          "label": "D",
          "text": "showBackText"
        }
      ],
      "correctIndex": 1,
      "explanation": "headerBackTitleVisible: false hides the previous screen's text beside the iOS back arrow in React Navigation v6 / Expo Router Stack (headerBackVisible hides the entire button; v7 uses headerBackButtonDisplayMode: 'minimal').",
      "memoryTip": "Hide back TEXT only = headerBackTitleVisible: false; hide ENTIRE back button = headerBackVisible: false."
    },
    {
      "id": "rn-mcq-128",
      "number": 128,
      "topic": "React Native & Expo",
      "question": "Which property can be used to check whether a file exists?",
      "options": [
        {
          "label": "A",
          "text": "file.exists"
        },
        {
          "label": "B",
          "text": "file.available"
        },
        {
          "label": "C",
          "text": "file.isAvailable"
        },
        {
          "label": "D",
          "text": "file.present"
        }
      ],
      "correctIndex": 0,
      "explanation": "In the modern expo-file-system API, file.exists is a synchronous boolean property indicating whether the file exists on disk.",
      "memoryTip": "Modern File instance properties: file.exists (boolean), file.uri (path string), file.size."
    },
    {
      "id": "rn-mcq-129",
      "number": 129,
      "topic": "React Native & Expo",
      "question": "What is the purpose of File.downloadFileAsync()?",
      "options": [
        {
          "label": "A",
          "text": "To delete a file"
        },
        {
          "label": "B",
          "text": "To download a file from a URL"
        },
        {
          "label": "C",
          "text": "To rename a directory"
        },
        {
          "label": "D",
          "text": "To read a text file"
        }
      ],
      "correctIndex": 1,
      "explanation": "File.downloadFileAsync(url, destination) downloads a remote file from a URL directly into a local File or Directory destination.",
      "memoryTip": "Static class method on File: await File.downloadFileAsync(url, Paths.document)."
    },
    {
      "id": "rn-mcq-130",
      "number": 130,
      "topic": "React Native & Expo",
      "question": "What is the purpose of `presentation: \"modal\"` in Stack screen options?",
      "options": [
        {
          "label": "A",
          "text": "It disables navigation"
        },
        {
          "label": "B",
          "text": "It presents the screen as a modal"
        },
        {
          "label": "C",
          "text": "It creates a bottom tab"
        },
        {
          "label": "D",
          "text": "It removes the screen from navigation history"
        }
      ],
      "correctIndex": 1,
      "explanation": "Setting presentation: 'modal' on a Stack.Screen slides the route over the current stack like a native modal sheet.",
      "memoryTip": "Route-based modal = Stack.Screen options={{ presentation: 'modal' }} (close with router.dismiss())."
    },
    {
      "id": "rn-mcq-131",
      "number": 131,
      "topic": "React Native & Expo",
      "question": "Which method is used to capture a picture using CameraView?",
      "options": [
        {
          "label": "A",
          "text": "takePictureAsync()"
        },
        {
          "label": "B",
          "text": "captureImage()"
        },
        {
          "label": "C",
          "text": "getPicture()"
        },
        {
          "label": "D",
          "text": "savePicture()"
        }
      ],
      "correctIndex": 0,
      "explanation": "Calling cameraRef.current.takePictureAsync() captures a still photo from <CameraView> and resolves to an object with uri, width, and height.",
      "memoryTip": "Capture photo via ref on <CameraView>: const photo = await cameraRef.current?.takePictureAsync()."
    },
    {
      "id": "rn-mcq-132",
      "number": 132,
      "topic": "React Native & Expo",
      "question": "Which method checks whether biometric authentication is enrolled on the device?",
      "options": [
        {
          "label": "A",
          "text": "isEnrolledAsync()"
        },
        {
          "label": "B",
          "text": "hasHardwareAsync()"
        },
        {
          "label": "C",
          "text": "getEnrolledAsync()"
        },
        {
          "label": "D",
          "text": "checkAuthentication()"
        }
      ],
      "correctIndex": 0,
      "explanation": "LocalAuthentication.isEnrolledAsync() returns true only if the user has registered at least one fingerprint, face, or iris in OS Settings.",
      "memoryTip": "Device CAN do biometrics = hasHardwareAsync(); User DID set it up = isEnrolledAsync()."
    },
    {
      "id": "rn-mcq-133",
      "number": 133,
      "topic": "React Native & Expo",
      "question": "Which Expo package is used to access device media such as photos and videos?",
      "options": [
        {
          "label": "A",
          "text": "expo-media-library"
        },
        {
          "label": "B",
          "text": "expo-file-system"
        },
        {
          "label": "C",
          "text": "expo-sharing"
        },
        {
          "label": "D",
          "text": "expo-camera"
        }
      ],
      "correctIndex": 0,
      "explanation": "expo-media-library reads, queries, creates albums, and saves photos/videos to the device's system media gallery.",
      "memoryTip": "Manage/save gallery assets = expo-media-library; quick single pick UI = expo-image-picker."
    },
    {
      "id": "rn-mcq-134",
      "number": 134,
      "topic": "React Native & Expo",
      "question": "Which component is used to navigate to another route using a link?",
      "options": [
        {
          "label": "A",
          "text": "Navigate"
        },
        {
          "label": "B",
          "text": "RouterLink"
        },
        {
          "label": "C",
          "text": "Link"
        },
        {
          "label": "D",
          "text": "ScreenLink"
        }
      ],
      "correctIndex": 2,
      "explanation": "<Link href=\"/path\"> from 'expo-router' renders a declarative navigation link between screens (use asChild to wrap custom Pressables).",
      "memoryTip": "Declarative JSX link = <Link href=\"...\">; imperative JS call = router.push()."
    },
    {
      "id": "rn-mcq-135",
      "number": 135,
      "topic": "React Native & Expo",
      "question": "Which Expo package provides information about the physical device?",
      "options": [
        {
          "label": "A",
          "text": "expo-device"
        },
        {
          "label": "B",
          "text": "expo-camera"
        },
        {
          "label": "C",
          "text": "expo-contacts"
        },
        {
          "label": "D",
          "text": "expo-sharing"
        }
      ],
      "correctIndex": 0,
      "explanation": "expo-device exposes static hardware and OS metadata such as brand, modelName, osVersion, and isDevice (physical vs emulator).",
      "memoryTip": "Phone specs (brand, modelName, isDevice) = expo-device; battery = expo-battery."
    },
    {
      "id": "rn-mcq-136",
      "number": 136,
      "topic": "React Native & Expo",
      "question": "Which file is commonly used to define a layout for a particular route group?",
      "options": [
        {
          "label": "A",
          "text": "index.js"
        },
        {
          "label": "B",
          "text": "_layout.js"
        },
        {
          "label": "C",
          "text": "package.json"
        },
        {
          "label": "D",
          "text": "config.js"
        }
      ],
      "correctIndex": 1,
      "explanation": "_layout.js (or _layout.tsx) inside any folder or route group defines the shared navigator and UI chrome for sibling routes.",
      "memoryTip": "Every route group like (auth) or (tabs) controls its navigation via its own _layout file."
    },
    {
      "id": "rn-mcq-137",
      "number": 137,
      "topic": "React Native & Expo",
      "question": "Which Expo package is used to allow users to select documents from their device?",
      "options": [
        {
          "label": "A",
          "text": "expo-file-system"
        },
        {
          "label": "B",
          "text": "expo-document-picker"
        },
        {
          "label": "C",
          "text": "expo-sharing"
        },
        {
          "label": "D",
          "text": "expo-contacts"
        }
      ],
      "correctIndex": 1,
      "explanation": "expo-document-picker opens the native system file browser so users can pick PDFs, spreadsheets, or arbitrary documents.",
      "memoryTip": "Pick photos/videos = expo-image-picker; pick PDFs/any files = expo-document-picker."
    },
    {
      "id": "rn-mcq-138",
      "number": 138,
      "topic": "React Native & Expo",
      "question": "Which React Native API is commonly used to share text and URLs?",
      "options": [
        {
          "label": "A",
          "text": "Clipboard"
        },
        {
          "label": "B",
          "text": "Share"
        },
        {
          "label": "C",
          "text": "Linking"
        },
        {
          "label": "D",
          "text": "Alert"
        }
      ],
      "correctIndex": 1,
      "explanation": "Share.share({ message, url }) from 'react-native' opens the native OS share sheet for sharing text and links.",
      "memoryTip": "Share text/URL = RN Share API; share local files (PDF/image) = expo-sharing."
    },
    {
      "id": "rn-mcq-139",
      "number": 139,
      "topic": "React Native & Expo",
      "question": "Which prop is used to uniquely identify items in FlatList?",
      "options": [
        {
          "label": "A",
          "text": "renderItem"
        },
        {
          "label": "B",
          "text": "data"
        },
        {
          "label": "C",
          "text": "keyExtractor"
        },
        {
          "label": "D",
          "text": "ListHeaderComponent"
        }
      ],
      "correctIndex": 2,
      "explanation": "keyExtractor={(item) => item.id} tells FlatList how to derive a unique string key per item for efficient diffing and recycling.",
      "memoryTip": "keyExtractor MUST return a unique string (use String(item.id) if id is a number)."
    },
    {
      "id": "rn-mcq-140",
      "number": 140,
      "topic": "React Native & Expo",
      "question": "Which FlatList prop is used to define how each item should be rendered?",
      "options": [
        {
          "label": "A",
          "text": "renderItem"
        },
        {
          "label": "B",
          "text": "renderList"
        },
        {
          "label": "C",
          "text": "itemRenderer"
        },
        {
          "label": "D",
          "text": "displayItem"
        }
      ],
      "correctIndex": 0,
      "explanation": "renderItem={({ item, index }) => <Row ... />} defines the JSX template rendered for each entry in FlatList's data array.",
      "memoryTip": "Always destructure { item } inside renderItem={({ item }) => ...} — don't forget the braces!"
    },
    {
      "id": "rn-mcq-141",
      "number": 141,
      "topic": "React Native & Expo",
      "question": "Which Expo package is used to work with files and directories?",
      "options": [
        {
          "label": "A",
          "text": "expo-file-system"
        },
        {
          "label": "B",
          "text": "expo-storage"
        },
        {
          "label": "C",
          "text": "expo-files"
        },
        {
          "label": "D",
          "text": "expo-document"
        }
      ],
      "correctIndex": 0,
      "explanation": "expo-file-system provides local file and directory creation, reading, writing, deletion, and downloads via File, Directory, and Paths.",
      "memoryTip": "Files & folders on device = expo-file-system; small key-value pairs = AsyncStorage."
    },
    {
      "id": "rn-mcq-142",
      "number": 142,
      "topic": "React Native & Expo",
      "question": "Which Hook is used to access dynamic route parameters in Expo Router?",
      "options": [
        {
          "label": "A",
          "text": "useParams()"
        },
        {
          "label": "B",
          "text": "useLocalSearchParams()"
        },
        {
          "label": "C",
          "text": "useRouteParams()"
        },
        {
          "label": "D",
          "text": "useDynamicRoute()"
        }
      ],
      "correctIndex": 1,
      "explanation": "useLocalSearchParams() returns dynamic route segments (e.g., [id]) and URL query parameters scoped to the focused screen.",
      "memoryTip": "Read [id] in Expo Router = const { id } = useLocalSearchParams()."
    },
    {
      "id": "rn-mcq-143",
      "number": 143,
      "topic": "React Native & Expo",
      "question": "Which method is used to navigate to the previous screen?",
      "options": [
        {
          "label": "A",
          "text": "router.previous()"
        },
        {
          "label": "B",
          "text": "router.back()"
        },
        {
          "label": "C",
          "text": "router.popScreen()"
        },
        {
          "label": "D",
          "text": "router.goBackScreen()"
        }
      ],
      "correctIndex": 1,
      "explanation": "router.back() pops the active screen from the stack and navigates to the previous screen in history.",
      "memoryTip": "Back 1 screen = router.back(); close modal = router.dismiss(); check first = router.canGoBack()."
    },
    {
      "id": "rn-mcq-144",
      "number": 144,
      "topic": "React Native & Expo",
      "question": "Which method is used to define how notifications should behave when received?",
      "options": [
        {
          "label": "A",
          "text": "setNotificationHandler()"
        },
        {
          "label": "B",
          "text": "notificationHandler()"
        },
        {
          "label": "C",
          "text": "createNotificationHandler()"
        },
        {
          "label": "D",
          "text": "setHandler()"
        }
      ],
      "correctIndex": 0,
      "explanation": "Notifications.setNotificationHandler() defines how incoming notifications display while the app is open in the foreground (banner/list/alert, sound, badge).",
      "memoryTip": "Foreground notifications stay silent unless you configure setNotificationHandler()!"
    },
    {
      "id": "rn-mcq-145",
      "number": 145,
      "topic": "React Native & Expo",
      "question": "Which TextInput prop makes the input field behave like a password field?",
      "options": [
        {
          "label": "A",
          "text": "secureTextEntry"
        },
        {
          "label": "B",
          "text": "password"
        },
        {
          "label": "C",
          "text": "hideText"
        },
        {
          "label": "D",
          "text": "secretInput"
        }
      ],
      "correctIndex": 0,
      "explanation": "secureTextEntry={true} masks typed characters in TextInput as dots/bullets for password and PIN fields.",
      "memoryTip": "Password field in RN = <TextInput secureTextEntry /> (no type=\"password\"!)."
    },
    {
      "id": "rn-mcq-146",
      "number": 146,
      "topic": "React Native & Expo",
      "question": "Consider the following folder structure:\n`app/products/[id].js`\nWhat does `[id]` represent?",
      "options": [
        {
          "label": "A",
          "text": "Static route"
        },
        {
          "label": "B",
          "text": "Dynamic route parameter"
        },
        {
          "label": "C",
          "text": "Layout component"
        },
        {
          "label": "D",
          "text": "Route group"
        }
      ],
      "correctIndex": 1,
      "explanation": "Bracket notation [id] declares a dynamic route parameter matching paths like /products/101, readable via useLocalSearchParams().",
      "memoryTip": "[id].tsx = dynamic parameter; [...slug].tsx = catch-all; (group) = URL-less group."
    },
    {
      "id": "rn-mcq-147",
      "number": 147,
      "topic": "React Native & Expo",
      "question": "Which prop is used to prevent a Pressable component from responding to user interactions?",
      "options": [
        {
          "label": "A",
          "text": "hidden"
        },
        {
          "label": "B",
          "text": "inactive"
        },
        {
          "label": "C",
          "text": "disabled"
        },
        {
          "label": "D",
          "text": "readonly"
        }
      ],
      "correctIndex": 2,
      "explanation": "Passing disabled={true} prevents Pressable from firing press events and updates its accessibility state.",
      "memoryTip": "Block taps on Pressable/Button = disabled={true}."
    },
    {
      "id": "rn-mcq-148",
      "number": 148,
      "topic": "React Native & Expo",
      "question": "Which Tabs option is used to display an icon in the tab bar?",
      "options": [
        {
          "label": "A",
          "text": "icon"
        },
        {
          "label": "B",
          "text": "tabBarIcon"
        },
        {
          "label": "C",
          "text": "screenIcon"
        },
        {
          "label": "D",
          "text": "tabIcon"
        }
      ],
      "correctIndex": 1,
      "explanation": "tabBarIcon={({ color, size, focused }) => ...} renders the icon displayed inside each bottom tab button.",
      "memoryTip": "Bottom tab icon option = tabBarIcon (pass color & size straight to Ionicons/vector icons)."
    },
    {
      "id": "rn-mcq-149",
      "number": 149,
      "topic": "React Native & Expo",
      "question": "Which Stack option controls the animation when navigating between screens?",
      "options": [
        {
          "label": "A",
          "text": "animation"
        },
        {
          "label": "B",
          "text": "transitionType"
        },
        {
          "label": "C",
          "text": "screenEffect"
        },
        {
          "label": "D",
          "text": "navigationStyle"
        }
      ],
      "correctIndex": 0,
      "explanation": "The animation Stack option selects the screen transition effect (such as 'slide_from_right', 'fade', 'slide_from_bottom', or 'none').",
      "memoryTip": "Stack transition option = animation (simple single word, not transitionType)."
    },
    {
      "id": "rn-mcq-150",
      "number": 150,
      "topic": "React Native & Expo",
      "question": "Which property is used to switch between front and back cameras in CameraView?",
      "options": [
        {
          "label": "A",
          "text": "cameraType"
        },
        {
          "label": "B",
          "text": "facing"
        },
        {
          "label": "C",
          "text": "cameraMode"
        },
        {
          "label": "D",
          "text": "position"
        }
      ],
      "correctIndex": 1,
      "explanation": "The facing prop on <CameraView> accepts 'front' or 'back' to toggle between selfie and rear cameras.",
      "memoryTip": "Modern <CameraView> uses facing=\"front\"|\"back\" (replaced old CameraType/type prop)."
    },
    {
      "id": "rn-mcq-151",
      "number": 151,
      "topic": "React Native & Expo",
      "question": "Which method continuously watches the device's location?",
      "options": [
        {
          "label": "A",
          "text": "watchLocationAsync()"
        },
        {
          "label": "B",
          "text": "getCurrentPositionAsync()"
        },
        {
          "label": "C",
          "text": "watchPositionAsync()"
        },
        {
          "label": "D",
          "text": "trackLocation()"
        }
      ],
      "correctIndex": 2,
      "explanation": "Location.watchPositionAsync(options, callback) streams continuous GPS updates based on timeInterval/distanceInterval and returns a removable subscription.",
      "memoryTip": "Once = getCurrentPositionAsync; Continuous stream = watchPositionAsync (always call sub.remove()!)."
    },
    {
      "id": "rn-mcq-152",
      "number": 152,
      "topic": "React Native & Expo",
      "question": "What is React Native?",
      "options": [
        {
          "label": "A",
          "text": "A programming language"
        },
        {
          "label": "B",
          "text": "A framework for building native mobile applications"
        },
        {
          "label": "C",
          "text": "A database management system"
        },
        {
          "label": "D",
          "text": "A web browser"
        }
      ],
      "correctIndex": 1,
      "explanation": "React Native is a cross-platform framework by Meta for building truly native Android and iOS mobile apps using React and JS/TS.",
      "memoryTip": "React Native renders REAL native views (not a WebView wrapper like Cordova/Ionic)."
    },
    {
      "id": "rn-mcq-153",
      "number": 153,
      "topic": "React Native & Expo",
      "question": "Which directory is generally used to store application documents?",
      "options": [
        {
          "label": "A",
          "text": "Paths.cache"
        },
        {
          "label": "B",
          "text": "Paths.bundle"
        },
        {
          "label": "C",
          "text": "Paths.document"
        },
        {
          "label": "D",
          "text": "Paths.temporary"
        }
      ],
      "correctIndex": 2,
      "explanation": "Paths.document points to the persistent app documents directory for user files that the OS does not auto-clear.",
      "memoryTip": "Permanent files = Paths.document; temporary files = Paths.cache."
    },
    {
      "id": "rn-mcq-154",
      "number": 154,
      "topic": "React Native & Expo",
      "question": "Which method is used to dismiss the current modal screen in Expo Router?",
      "options": [
        {
          "label": "A",
          "text": "router.remove()"
        },
        {
          "label": "B",
          "text": "router.dismiss()"
        },
        {
          "label": "C",
          "text": "router.close()"
        },
        {
          "label": "D",
          "text": "router.hide()"
        }
      ],
      "correctIndex": 1,
      "explanation": "router.dismiss(count?) closes the currently presented modal screen (or pops up to count screens) in Expo Router.",
      "memoryTip": "Close modal route = router.dismiss() (or router.dismissAll() to close stacked modals)."
    },
    {
      "id": "rn-mcq-155",
      "number": 155,
      "topic": "React Native & Expo",
      "question": "Which component is used to configure an individual tab screen?",
      "options": [
        {
          "label": "A",
          "text": "Tabs.Screen"
        },
        {
          "label": "B",
          "text": "Tabs.Item"
        },
        {
          "label": "C",
          "text": "Tab.Screen"
        },
        {
          "label": "D",
          "text": "Tab.Route"
        }
      ],
      "correctIndex": 0,
      "explanation": "<Tabs.Screen name=\"...\" options={{ title, tabBarIcon, tabBarBadge }} /> configures each tab inside a <Tabs> layout.",
      "memoryTip": "Plural parent → plural child: <Tabs> uses <Tabs.Screen> (NOT Tab.Screen!)."
    },
    {
      "id": "rn-mcq-156",
      "number": 156,
      "topic": "React Native & Expo",
      "question": "Which package path is commonly used to import the Drawer component in Expo Router?",
      "options": [
        {
          "label": "A",
          "text": "expo-router/tabs"
        },
        {
          "label": "B",
          "text": "expo-router/stack"
        },
        {
          "label": "C",
          "text": "expo-router/drawer"
        },
        {
          "label": "D",
          "text": "expo-router/menu"
        }
      ],
      "correctIndex": 2,
      "explanation": "Drawer is imported from 'expo-router/drawer' because it depends on optional gesture-handler and reanimated libraries.",
      "memoryTip": "Stack & Tabs come from 'expo-router'; Drawer uniquely comes from 'expo-router/drawer'."
    },
    {
      "id": "rn-mcq-157",
      "number": 157,
      "topic": "React Native & Expo",
      "question": "Which property is commonly used to pass parameters through a Link component?",
      "options": [
        {
          "label": "A",
          "text": "params"
        },
        {
          "label": "B",
          "text": "data"
        },
        {
          "label": "C",
          "text": "values"
        },
        {
          "label": "D",
          "text": "payload"
        }
      ],
      "correctIndex": 0,
      "explanation": "Inside <Link href={{ pathname: '/user/[id]', params: { id: '5' } }}>, the params property supplies dynamic route and query parameters.",
      "memoryTip": "Pass dynamic values in <Link> via href={{ pathname, params }}."
    },
    {
      "id": "rn-mcq-158",
      "number": 158,
      "topic": "React Native & Expo",
      "question": "Which Expo package is used to share local files with other applications?",
      "options": [
        {
          "label": "A",
          "text": "expo-sharing"
        },
        {
          "label": "B",
          "text": "expo-contacts"
        },
        {
          "label": "C",
          "text": "expo-network"
        },
        {
          "label": "D",
          "text": "expo-location"
        }
      ],
      "correctIndex": 0,
      "explanation": "expo-sharing shares local files (PDFs, saved photos, CSVs) via the native OS share sheet using Sharing.shareAsync(fileUri).",
      "memoryTip": "Share local FILE URI = expo-sharing; share plain TEXT/URL = RN Share API."
    },
    {
      "id": "rn-mcq-159",
      "number": 159,
      "topic": "React Native & Expo",
      "question": "Which component is used to redirect a user to another route automatically?",
      "options": [
        {
          "label": "A",
          "text": "Link"
        },
        {
          "label": "B",
          "text": "Stack"
        },
        {
          "label": "C",
          "text": "Redirect"
        },
        {
          "label": "D",
          "text": "Slot"
        }
      ],
      "correctIndex": 2,
      "explanation": "Rendering <Redirect href=\"/login\" /> declaratively redirects the user to another route immediately (ideal for auth guards).",
      "memoryTip": "Auth guard redirect in JSX = <Redirect href=\"/login\" />; inside event handler = router.replace()."
    },
    {
      "id": "rn-mcq-160",
      "number": 160,
      "topic": "React Native & Expo",
      "question": "Which property is used to define styles in React Native?",
      "options": [
        {
          "label": "A",
          "text": "className"
        },
        {
          "label": "B",
          "text": "style"
        },
        {
          "label": "C",
          "text": "css"
        },
        {
          "label": "D",
          "text": "stylesheet"
        }
      ],
      "correctIndex": 1,
      "explanation": "React Native components accept a style prop (single object, StyleSheet reference, or array of styles) instead of HTML className.",
      "memoryTip": "RN uses style={styles.box} or style={[styles.a, styles.b]} — no CSS className by default."
    }
  ],
  "threeMarks": [
    {
      "id": "rn-3m-1",
      "number": 1,
      "marks": 3,
      "topic": "React Native Theory & Code",
      "question": "What is the purpose of the `expo-network` package in React Native? Write any two methods provided by this package.",
      "answer": "**`expo-network`** is an Expo SDK package used to inspect a device's network connectivity, connection type (Wi-Fi/Cellular), local IP address, and airplane mode status without requiring runtime user permissions.\n\n**Two Commonly Used Methods:**\n1. **`Network.getNetworkStateAsync()`:** Asynchronously returns a state object containing `isConnected`, `isInternetReachable`, and `type` (e.g., `WIFI`, `CELLULAR`, `NONE`).\n2. **`Network.getIpAddressAsync()`:** Asynchronously returns the device's current local IPv4 address string (e.g., `\"192.168.1.12\"`).",
      "studyGuide": {
        "concept": "Unlike web browsers that only offer a basic `navigator.onLine` boolean, mobile devices constantly switch between Wi-Fi, 5G, and airplane mode. Under the hood, `expo-network` queries Android's ConnectivityManager and iOS's NWPathMonitor to report both link presence (`isConnected`) and actual internet reachability (`isInternetReachable`).",
        "memoryTrick": "Remember the 3 `expo-network` pillars: **State** (`getNetworkStateAsync`), **IP** (`getIpAddressAsync`), and **Live Hook** (`useNetworkState`).",
        "relatedQuestions": [
          "Q: What is the difference between `isConnected` and `isInternetReachable`? — A phone joined to a router with no ISP uplink has `isConnected: true` but `isInternetReachable: false`.",
          "Q: How do you reactively listen for Wi-Fi/offline drops? — Use the `useNetworkState()` hook or `Network.addNetworkStateListener(cb)` with `.remove()` cleanup.",
          "Q: What does `isAirplaneModeEnabledAsync()` return and on which OS? — Returns a boolean Promise for airplane mode status (Android-only in `expo-network`)."
        ]
      }
    },
    {
      "id": "rn-3m-2",
      "number": 2,
      "marks": 3,
      "topic": "React Native Theory & Code",
      "question": "Differentiate between `ScrollView` and `FlatList` in React Native. Write at least two differences.",
      "answer": "Both `ScrollView` and `FlatList` enable vertical or horizontal scrolling in React Native, but they differ sharply in memory usage and rendering strategy:\n\n| Feature | `ScrollView` | `FlatList` |\n|---|---|---|\n| **Rendering** | Mounts **all child views immediately** at once | **Virtualized (lazy)** — renders only items near the viewport |\n| **Memory & Speed** | High memory and lag on long lists | Constant low memory and smooth FPS on large datasets |\n| **Data API** | Direct JSX children (`<ScrollView>{items}</ScrollView>`) | Prop-driven (`data`, `renderItem`, `keyExtractor`) |\n| **Best Use Case** | Short fixed screens, settings, or forms | Dynamic, paginated, or large lists (feeds, contacts) |",
      "studyGuide": {
        "concept": "In React Native, every JSX element maps to an actual native view object (`UIView` on iOS, `android.view.View` on Android), which costs real RAM. `ScrollView` allocates native views for every single item upfront, whereas `FlatList` (built on `VirtualizedList`) mounts only a small window around the visible screen and unmounts far-away rows.",
        "memoryTrick": "**ScrollView = Small & Static** (mounts everything); **FlatList = Fast & Full-scale** (`data` + `renderItem` + `keyExtractor`).",
        "relatedQuestions": [
          "Q: When should you choose `SectionList` over `FlatList`? — Use `SectionList` when large lists need grouped sections with sticky headers (e.g., A–Z contacts).",
          "Q: Why must you avoid nesting a `FlatList` inside a vertical `ScrollView`? — Both scroll in the same direction, breaking `FlatList` virtualization and triggering a React Native warning.",
          "Q: How do you render a 2-column grid in `FlatList`? — Pass `numColumns={2}` to `FlatList`."
        ]
      }
    },
    {
      "id": "rn-3m-3",
      "number": 3,
      "marks": 3,
      "topic": "React Native Theory & Code",
      "question": "What is Expo? Write any three advantages of using Expo in React Native development.",
      "answer": "**Expo** is an open-source framework and toolchain built around React Native that streamlines cross-platform Android, iOS, and web app development with pre-configured native modules and cloud services.\n\n**Three Advantages of Using Expo:**\n1. **Zero Native Toolchain Setup:** Run and preview apps immediately on physical phones via **Expo Go** or development builds without initially configuring Xcode or Android Studio.\n2. **Unified Expo SDK:** Ships well-tested, version-matched native APIs (Camera, Location, Notifications, FileSystem, Contacts) with consistent TypeScript interfaces.\n3. **Expo Router & EAS Services:** Provides Next.js-style file-based routing, cloud binary builds (**EAS Build**), and Over-The-Air JS updates (**EAS Update**).",
      "studyGuide": {
        "concept": "Plain React Native CLI requires manually maintaining native `ios/` (Xcode/CocoaPods) and `android/` (Gradle) folders whenever you add a hardware library. Expo wraps React Native with Continuous Native Generation (CNG), config plugins, and a curated SDK so JavaScript/TypeScript developers can target native hardware reliably without native build headaches.",
        "memoryTrick": "Expo **3 E's**: **E**asy setup (Expo Go), **E**xpo SDK (built-in native APIs), **E**AS & Expo Router (cloud builds + file routing).",
        "relatedQuestions": [
          "Q: When do you move from Expo Go to an Expo Development Build? — Whenever you add custom native modules or push notifications/SDK features not bundled inside Expo Go.",
          "Q: What is the role of `app.json` / `app.config.js` in Expo? — It centralizes app metadata, icons, splash screen, permissions, and Expo config plugins.",
          "Q: What does EAS stand for in the Expo ecosystem? — Expo Application Services (EAS Build, EAS Submit, and EAS Update)."
        ]
      }
    },
    {
      "id": "rn-3m-4",
      "number": 4,
      "marks": 3,
      "topic": "React Native Theory & Code",
      "question": "Write the names of any three methods used in Expo Clipboard.",
      "answer": "**`expo-clipboard`** provides asynchronous methods to read from and write to the device's system clipboard. Three commonly used methods are:\n\n1. **`Clipboard.setStringAsync(text)`:** Copies a plain-text string onto the device clipboard (returns a `Promise<boolean>`).\n2. **`Clipboard.getStringAsync()`:** Asynchronously reads and returns the current text stored in the clipboard.\n3. **`Clipboard.hasStringAsync()`:** Checks whether the clipboard currently holds string content, returning `true` or `false`.\n\n```ts\nawait Clipboard.setStringAsync(\"EXAM2026\");\nconst copied = await Clipboard.getStringAsync();\n```",
      "studyGuide": {
        "concept": "Mobile operating systems isolate apps in sandboxes, so your JavaScript code cannot touch the OS pasteboard synchronously. Every `expo-clipboard` call crosses the native bridge asynchronously (`*Async`), and modern iOS/Android versions display a system banner whenever an app reads clipboard content via `getStringAsync()` for user privacy.",
        "memoryTrick": "Clipboard follows the **Set / Get / Has + StringAsync** trio: `setStringAsync`, `getStringAsync`, `hasStringAsync`.",
        "relatedQuestions": [
          "Q: How can you avoid triggering iOS's clipboard-paste toast unnecessarily? — Call `Clipboard.hasStringAsync()` first to check if text exists before calling `getStringAsync()`.",
          "Q: How do you listen for clipboard changes while the app is open? — Subscribe with `Clipboard.addClipboardListener(cb)` and unsubscribe via `removeClipboardListener(sub)`.",
          "Q: How does `expo-clipboard` differ from React Native's `Share` API? — `expo-clipboard` silently copies/pastes via the OS clipboard, whereas `Share.share()` opens the interactive OS share sheet."
        ]
      }
    },
    {
      "id": "rn-3m-5",
      "number": 5,
      "marks": 3,
      "topic": "React Native Theory & Code",
      "question": "What is the difference between `View` and `SafeAreaView` in React Native? Write at least two differences.",
      "answer": "Both `View` and `SafeAreaView` are layout containers in React Native, but `SafeAreaView` accounts for physical cutouts and system bars:\n\n| Feature | `View` | `SafeAreaView` |\n|---|---|---|\n| **Purpose** | Basic Flexbox container (like `<div>`) | Container that adds safe-area inset padding automatically |\n| **System Overlap** | Can overlap notch, status bar, or home bar | Keeps content inside visible bounds (no notch overlap) |\n| **Use Case** | Cards, rows, nested layout blocks | Top-level screen wrapper |\n\n*Note:* Prefer `SafeAreaView` from `react-native-safe-area-context` for both iOS and Android (RN's built-in one is iOS-only).",
      "studyGuide": {
        "concept": "Modern smartphones have camera notches, rounded corners, status bars, and bottom gesture indicators that eat into the rectangle of pixels. Unlike a web browser viewport that sits below the address bar, React Native draws edge-to-edge on the glass—so `SafeAreaView` queries native window insets and adds protective padding around those obstructed edges.",
        "memoryTrick": "**View = raw box** (edge-to-edge, can hit the notch); **SafeAreaView = padded shield** (always wrap root screens with `react-native-safe-area-context`).",
        "relatedQuestions": [
          "Q: Why is `SafeAreaView` from `react-native-safe-area-context` preferred over `react-native`? — RN's built-in `SafeAreaView` only insets on iOS, whereas `react-native-safe-area-context` works on both Android and iOS.",
          "Q: What is the default `flexDirection` of a `<View>` in React Native? — `'column'` (vertical stacking), unlike CSS Flexbox on the web which defaults to `'row'`.",
          "Q: What hook lets you read exact top/bottom safe-area pixel values manually? — `useSafeAreaInsets()` from `react-native-safe-area-context`."
        ]
      }
    },
    {
      "id": "rn-3m-6",
      "number": 6,
      "marks": 3,
      "topic": "React Native Theory & Code",
      "question": "What is the purpose of Permissions in Expo? Give two examples of features that require permissions.",
      "answer": "**Purpose of Permissions in Expo:**\nAndroid and iOS enforce a runtime permission model to protect user privacy and sensitive hardware. Expo's permission APIs display the native OS consent dialog before accessing protected capabilities and return a status (`\"granted\"` or `\"denied\"`) so the app can proceed safely or display a fallback UI.\n\n**Two Examples of Features Requiring Permissions:**\n1. **Camera (`expo-camera`):** Calls `useCameraPermissions()` (or `Camera.requestCameraPermissionsAsync()`) before opening `<CameraView>`.\n2. **Location (`expo-location`):** Calls `Location.requestForegroundPermissionsAsync()` before reading GPS coordinates.",
      "studyGuide": {
        "concept": "On the web, most APIs are browser-mediated, but mobile OSs kill or block native calls that touch hardware without declared manifest permissions AND runtime user approval. Expo standardizes iOS's `Info.plist` usage descriptions and Android's `AndroidManifest.xml` permissions into a uniform JS `{ status: 'granted' | 'denied' | 'undetermined', canAskAgain }` pattern.",
        "memoryTrick": "Golden Expo API rule: **Ask → Check `'granted'` → Call API** (`request...PermissionsAsync()` before `get...Async()`).",
        "relatedQuestions": [
          "Q: What should an app do if `status !== 'granted'` and `canAskAgain === false`? — Show an explanation message with a button calling `Linking.openSettings()` so the user can enable permission manually.",
          "Q: Which Expo hardware packages do NOT need a runtime user permission popup? — `expo-network`, `expo-device`, `expo-battery`, and `expo-haptics` work without user prompts.",
          "Q: Name two other Expo packages that require runtime permissions. — `expo-contacts` (`requestPermissionsAsync`), `expo-notifications`, and `expo-media-library`."
        ]
      }
    },
    {
      "id": "rn-3m-7",
      "number": 7,
      "marks": 3,
      "topic": "React Native Theory & Code",
      "question": "Write the names of any three methods used to perform file operations in Expo File System.",
      "answer": "In the modern class-based **`expo-file-system`** API (using `File`, `Directory`, and `Paths`), three commonly used file operation methods are:\n\n1. **`file.write(content)`:** Creates or overwrites a `File` (inside `Paths.document` or `Paths.cache`) with text or binary data.\n2. **`await file.text()`:** Asynchronously reads and returns the entire contents of a `File` as a UTF-8 string.\n3. **`file.delete()`** *(or `await File.downloadFileAsync(url, destination)`)*: Deletes the file from local storage (or downloads a remote URL directly into a local directory).",
      "studyGuide": {
        "concept": "React Native apps cannot use Node's `fs` module because JS runs on Hermes/JSC inside an isolated mobile sandbox. The modern `expo-file-system` API replaces raw string paths with typed `File` and `Directory` objects anchored at `Paths.document` (persistent) or `Paths.cache` (temporary), delegating disk I/O directly to native Swift/Kotlin code.",
        "memoryTrick": "**Create object → Act on it**: `new File(Paths.document, 'a.txt')` → `write()` / `await text()` / `delete()` (and check `file.exists`).",
        "relatedQuestions": [
          "Q: How do you check whether a file exists before reading or deleting it? — Read the synchronous boolean property `file.exists`.",
          "Q: What is the difference between `Paths.document` and `Paths.cache`? — `Paths.document` persists user files permanently; `Paths.cache` holds temporary data the OS can evict when low on space.",
          "Q: Which class handles folders in modern `expo-file-system`? — The `Directory` class (e.g., `dir.create()`, `dir.list()`, `dir.delete()`)."
        ]
      }
    },
    {
      "id": "rn-3m-8",
      "number": 8,
      "marks": 3,
      "topic": "React Native Theory & Code",
      "question": "What is the purpose of the `expo-location` package in React Native? Write any three commonly used methods.",
      "answer": "**`expo-location`** is an Expo SDK package that gives React Native apps access to device GPS/network geolocation, continuous movement tracking, geofencing, and address geocoding.\n\n**Three Commonly Used Methods:**\n1. **`Location.requestForegroundPermissionsAsync()`:** Prompts the user for location permission while the app is open in the foreground.\n2. **`Location.getCurrentPositionAsync(options)`:** Fetches a one-time reading of the device's current latitude, longitude, and accuracy.\n3. **`Location.watchPositionAsync(options, callback)`:** Streams live location updates whenever the device moves past a set time or distance interval.",
      "studyGuide": {
        "concept": "Smartphones fuse GPS satellites, Wi-Fi triangulation, and cell towers through OS location services (`CoreLocation` on iOS, `FusedLocationProvider` on Android). `expo-location` wraps those native APIs with Promise-based methods and accuracy presets (`Location.Accuracy.Balanced` vs `High`) so you can trade precision against battery drain.",
        "memoryTrick": "Location 3-pack: **Request** (`requestForegroundPermissionsAsync`) → **One-shot** (`getCurrentPositionAsync`) → **Live Stream** (`watchPositionAsync`).",
        "relatedQuestions": [
          "Q: When is `getLastKnownPositionAsync()` better than `getCurrentPositionAsync()`? — When you need an instant, battery-friendly cached fix rather than waking the GPS radio.",
          "Q: What permission method is needed to track location while the app is minimized? — `Location.requestBackgroundPermissionsAsync()` (requested after foreground permission).",
          "Q: How do you convert coordinates into a human-readable city/street? — Call `Location.reverseGeocodeAsync({ latitude, longitude })`."
        ]
      }
    },
    {
      "id": "rn-3m-9",
      "number": 9,
      "marks": 3,
      "topic": "React Native Theory & Code",
      "question": "What is the purpose of `watchPositionAsync()`? Explain its use with one real-life example.",
      "answer": "**Purpose of `Location.watchPositionAsync(options, callback)`:**\n`watchPositionAsync()` subscribes to continuous, real-time location updates from the device. Instead of querying GPS once, it invokes the callback repeatedly whenever the configured `timeInterval` (milliseconds) or `distanceInterval` (meters) threshold is crossed. It returns a `LocationSubscription` object that must be cleaned up with `subscription.remove()` to stop GPS drain.\n\n**Real-Life Example:**\nIn a **ride-hailing or food-delivery app (Uber/Zomato)**, `watchPositionAsync()` continuously streams the moving driver's coordinates to update the live map pin and ETA.",
      "studyGuide": {
        "concept": "Polling `getCurrentPositionAsync()` inside `setInterval` wastes battery and lags because the OS repeatedly spins up and tears down the GPS radio. `watchPositionAsync()` registers one native hardware listener that emits updates only when the phone actually moves or a timer elapses—just remember to call `sub.remove()` on unmount or the GPS stays active!",
        "memoryTrick": "**Watch = Stream + Remove**: `const sub = await Location.watchPositionAsync(opts, cb)` → always clean up with `sub.remove()`.",
        "relatedQuestions": [
          "Q: What two options control how often `watchPositionAsync()` fires? — `timeInterval` (ms between updates on Android) and `distanceInterval` (minimum meters moved).",
          "Q: What happens if you forget to call `subscription.remove()`? — The GPS listener leaks in memory and keeps draining the user's battery even after leaving the screen.",
          "Q: How does `watchPositionAsync()` differ from `getCurrentPositionAsync()`? — `getCurrentPositionAsync` resolves once with a single fix; `watchPositionAsync` runs a callback continuously."
        ]
      }
    },
    {
      "id": "rn-3m-10",
      "number": 10,
      "marks": 3,
      "topic": "React Native Theory & Code",
      "question": "Given the following array of fruits, write a React Native program using the `FlatList` component to display all the fruits on the screen.\n\n**Requirements:**\n- Use the given array of fruits.\n- Use `FlatList` to render the data.\n- Display each fruit name inside a `View` component.\n\n```javascript\nconst fruits = [\n  { id: \"1\", name: \"Apple\" },\n  { id: \"2\", name: \"Banana\" },\n  { id: \"3\", name: \"Mango\" },\n  { id: \"4\", name: \"Orange\" },\n  { id: \"5\", name: \"Grapes\" }\n];\n```",
      "answer": "```tsx\nimport { View, Text, FlatList } from \"react-native\";\n\nconst fruits = [\n  { id: \"1\", name: \"Apple\" },\n  { id: \"2\", name: \"Banana\" },\n  { id: \"3\", name: \"Mango\" },\n  { id: \"4\", name: \"Orange\" },\n  { id: \"5\", name: \"Grapes\" },\n];\n\nexport default function FruitList() {\n  return (\n    <FlatList\n      data={fruits}\n      keyExtractor={(item) => item.id}\n      renderItem={({ item }) => (\n        <View style={{ padding: 12, borderBottomWidth: 1 }}>\n          <Text>{item.name}</Text>\n        </View>\n      )}\n    />\n  );\n}\n```\n**Key Props:** `data` passes the array, `keyExtractor` gives unique string keys, and `renderItem` renders each fruit inside a `<View>`.",
      "studyGuide": {
        "concept": "In web React you typically render arrays with `fruits.map(...)` inside a `<div>`. In React Native, `FlatList` replaces `.map()` so the native list engine can recycle off-screen rows automatically—passing `{ item, index }` into your `renderItem` callback only for rows near the viewport.",
        "memoryTrick": "FlatList exam skeleton = **D-K-R**: `data={arr}`, `keyExtractor={(item) => item.id}`, `renderItem={({ item }) => <View><Text>{item.name}</Text></View>}`.",
        "relatedQuestions": [
          "Q: Why must `renderItem` destructure `{ item }` instead of writing `(item) =>`? — FlatList passes a wrapper object `{ item, index, separators }`, so omitting `{}` makes `item.name` undefined.",
          "Q: What happens if `item.id` is a number instead of a string in `keyExtractor`? — React Native expects a string key, so convert it with `keyExtractor={(item) => String(item.id)}`.",
          "Q: Which prop shows a fallback message when `fruits` is empty? — `ListEmptyComponent={<Text>No fruits</Text>}`."
        ]
      }
    },
    {
      "id": "rn-3m-11",
      "number": 11,
      "marks": 3,
      "topic": "React Native Theory & Code",
      "question": "Write a React Native program using the `expo-network` package to display the device's current IP address and network connection status on the screen.\n\n**Requirements:**\n- Fetch the device's IP address using `getIpAddressAsync()`.\n- Fetch network information using `getNetworkStateAsync()`.\n- Display the IP address and connection status on the UI.",
      "answer": "```tsx\nimport { useEffect, useState } from \"react\";\nimport { View, Text } from \"react-native\";\nimport * as Network from \"expo-network\";\n\nexport default function NetworkInfo() {\n  const [ip, setIp] = useState(\"Loading...\");\n  const [online, setOnline] = useState<boolean | null>(null);\n\n  useEffect(() => {\n    async function load() {\n      setIp(await Network.getIpAddressAsync());\n      const s = await Network.getNetworkStateAsync();\n      setOnline(Boolean(s.isConnected));\n    }\n    load();\n  }, []);\n\n  return (\n    <View style={{ flex: 1, justifyContent: \"center\", padding: 20 }}>\n      <Text>IP: {ip}</Text>\n      <Text>Status: {online === null ? \"Checking...\" : online ? \"Connected\" : \"Offline\"}</Text>\n    </View>\n  );\n}\n```",
      "studyGuide": {
        "concept": "Because `getIpAddressAsync()` and `getNetworkStateAsync()` talk to native OS networking APIs asynchronously, you cannot call them directly in JSX render. Running an inner `async` function inside `useEffect(..., [])` fetches both values once on mount and stores them in `useState`, while handling the `null` loading state avoids falsely flashing 'Offline' before the Promise resolves.",
        "memoryTrick": "Mount fetch pattern: `useEffect(() => { async function load() { ... } load(); }, []);` — never mark the `useEffect` callback itself `async`!",
        "relatedQuestions": [
          "Q: Why shouldn't you write `useEffect(async () => { ... }, [])`? — An `async` function returns a Promise, whereas `useEffect` expects either `undefined` or a synchronous cleanup function.",
          "Q: How can you get live network updates without `useEffect`? — Call the `useNetworkState()` hook from `expo-network` directly inside your component.",
          "Q: Can you fetch IP and network state in parallel for faster startup? — Yes: `const [ipAddr, state] = await Promise.all([Network.getIpAddressAsync(), Network.getNetworkStateAsync()]);`."
        ]
      }
    },
    {
      "id": "rn-3m-12",
      "number": 12,
      "marks": 3,
      "topic": "React Native Theory & Code",
      "question": "What is AsyncStorage in React Native? Write any two commonly used methods of AsyncStorage.",
      "answer": "**AsyncStorage** (`@react-native-async-storage/async-storage`) is an asynchronous, unencrypted, persistent **key-value storage** system for saving small string data locally on the device (such as user preferences, dark-mode settings, or cached flags).\n\n**Two Commonly Used Methods:**\n1. **`AsyncStorage.setItem(key, value)`:** Persists a string value under the specified key (use `JSON.stringify()` for objects).\n2. **`AsyncStorage.getItem(key)`:** Retrieves the stored string for a key, returning `null` if no entry exists.\n\n*(Additional methods include `removeItem(key)` and `clear()`.)*",
      "studyGuide": {
        "concept": "AsyncStorage is React Native's mobile counterpart to the browser's `localStorage`, backed by SQLite/RocksDB on Android and serialized files on iOS. Because disk I/O must never freeze the 60fps UI thread, every AsyncStorage operation returns a Promise—and since it is unencrypted, sensitive secrets like auth tokens belong in `expo-secure-store` instead.",
        "memoryTrick": "**AsyncStorage = Async `localStorage`** (Strings only! Objects need `JSON.stringify` on `setItem` and `JSON.parse` on `getItem`).",
        "relatedQuestions": [
          "Q: How do you store a JavaScript object like `{ name: 'Aarav', age: 20 }` in AsyncStorage? — Serialize with `await AsyncStorage.setItem('user', JSON.stringify(obj))` and parse back with `JSON.parse()`.",
          "Q: Why should passwords or JWT tokens NOT be stored in AsyncStorage? — AsyncStorage stores plain unencrypted text; use `expo-secure-store` (Keychain/Keystore) for secrets.",
          "Q: What does `AsyncStorage.getItem('missingKey')` return? — It resolves to `null` (not `undefined`)."
        ]
      }
    },
    {
      "id": "rn-3m-13",
      "number": 13,
      "marks": 3,
      "topic": "React Native Theory & Code",
      "question": "What is the difference between local notifications and push notifications?",
      "answer": "Both local and push notifications alert the user via the OS notification tray, but they differ in origin and network dependency:\n\n| Feature | Local Notifications | Push Notifications |\n|---|---|---|\n| **Origin** | Scheduled directly **on the device** inside the app | Sent from a **remote server** via Expo Push / FCM / APNs |\n| **Internet Required?** | **No** — works completely offline | **Yes** — needs internet + a device push token |\n| **Setup Needed** | `scheduleNotificationAsync()` + permission | Push token (`getExpoPushTokenAsync()`) + backend service |\n| **Examples** | Daily 8 AM study alarm, timer, medicine reminder | Chat message, OTP alert, order shipped update |",
      "studyGuide": {
        "concept": "Local notifications are essentially alarms handed to the phone's OS scheduler by your own app—once scheduled, the OS fires them even if the phone is in airplane mode. Push notifications travel across the internet from your backend server to Apple's APNs or Google's FCM, which then wakes the user's specific device using its unique push token.",
        "memoryTrick": "**Local = On-device alarm** (offline, `scheduleNotificationAsync`); **Push = Remote server** (online, needs `getExpoPushTokenAsync`).",
        "relatedQuestions": [
          "Q: Which single Expo package handles both local and push notifications? — `expo-notifications`.",
          "Q: Why don't remote push notifications work on iOS Simulators? — Apple APNs only issues real push tokens to physical devices.",
          "Q: Why must Android 8+ apps call `setNotificationChannelAsync()`? — Android requires a notification channel to configure alert importance, sound, and vibration."
        ]
      }
    },
    {
      "id": "rn-3m-14",
      "number": 14,
      "marks": 3,
      "topic": "React Native Theory & Code",
      "question": "What is Expo Router? Write any three advantages of using Expo Router.",
      "answer": "**Expo Router** is a **file-based navigation framework** for React Native built on top of React Navigation, where every file inside the `app/` directory automatically becomes a route (similar to Next.js App Router).\n\n**Three Advantages of Using Expo Router:**\n1. **Zero Boilerplate Route Registration:** Creating `app/about.tsx` or `app/users/[id].tsx` automatically generates `/about` and dynamic `/users/:id` screens.\n2. **Automatic Deep Linking:** Every screen natively maps to a shareable URL across Android, iOS, and web without manual linking config.\n3. **Composable Layouts & Navigation APIs:** Shared `_layout.tsx` files cleanly nest `Stack`, `Tabs`, and `Drawer` alongside `<Link>` and `useRouter()`.",
      "studyGuide": {
        "concept": "Traditional React Navigation forces you to manually register every screen name in navigator components and separately wire deep-link URL parsers. Expo Router compiles your `app/` folder tree into React Navigation navigators automatically, giving mobile apps the exact same URL-first mental model as web frameworks like Next.js.",
        "memoryTrick": "Expo Router = **Next.js App Router for mobile**: `app/` files = screens, `_layout.tsx` = navigator, `[id].tsx` = dynamic param, `(group)` = URL-free group.",
        "relatedQuestions": [
          "Q: What is the difference between `<Link href=\"/about\">` and `router.push(\"/about\")`? — `<Link>` is declarative JSX for user taps; `router.push()` from `useRouter()` navigates imperatively inside JS handlers.",
          "Q: What does `<Slot />` do inside a `_layout.tsx` file? — It renders the active child screen directly without adding Stack headers or Tab bars.",
          "Q: How do you read `[id]` inside `app/products/[id].tsx`? — Call `const { id } = useLocalSearchParams();`."
        ]
      }
    },
    {
      "id": "rn-3m-15",
      "number": 15,
      "marks": 3,
      "topic": "React Native Theory & Code",
      "question": "Explain the purpose of the `getCurrentPositionAsync()` method in Expo Location.",
      "answer": "**`Location.getCurrentPositionAsync(options)`** is an asynchronous method in `expo-location` that requests a **single, fresh GPS/network location fix** of the device after foreground location permission has been granted.\n\n**Key Details:**\n- **Returned Data:** Resolves to a `LocationObject` containing `coords.latitude`, `coords.longitude`, `coords.altitude`, `coords.accuracy`, and `timestamp`.\n- **Options:** Accepts `{ accuracy: Location.Accuracy.Balanced | High }` to balance precision against speed and battery.\n- **Use Case:** Auto-filling a delivery address at checkout or fetching local weather once on screen load.",
      "studyGuide": {
        "concept": "Unlike `watchPositionAsync()` which keeps GPS streaming, `getCurrentPositionAsync()` wakes the OS location provider just long enough to acquire one up-to-date fix and then resolves its Promise. Remember that coordinates live inside the nested `location.coords` object (`location.coords.latitude`), not directly on `location`!",
        "memoryTrick": "Don't miss `.coords`! `const loc = await Location.getCurrentPositionAsync({});` → read `loc.coords.latitude` & `loc.coords.longitude`.",
        "relatedQuestions": [
          "Q: What must you call before `getCurrentPositionAsync()`? — `Location.requestForegroundPermissionsAsync()` and verify `status === 'granted'`.",
          "Q: How does `getCurrentPositionAsync()` differ from `getLastKnownPositionAsync()`? — `getCurrentPositionAsync` fetches a fresh GPS fix (slower, accurate); `getLastKnownPositionAsync` returns the OS's cached fix (instant, possibly stale).",
          "Q: How do you reduce battery consumption when calling `getCurrentPositionAsync()`? — Pass `{ accuracy: Location.Accuracy.Balanced }` instead of `Highest`."
        ]
      }
    },
    {
      "id": "rn-3m-16",
      "number": 16,
      "marks": 3,
      "topic": "React Native Theory & Code",
      "question": "What is biometric authentication? Name any two biometric authentication types supported by mobile devices.",
      "answer": "**Biometric Authentication** is a local security mechanism that verifies a user's identity using unique biological traits instead of typed passwords. In Expo React Native apps, it is implemented with **`expo-local-authentication`** after checking `hasHardwareAsync()` and `isEnrolledAsync()`.\n\n**Two Biometric Authentication Types Supported by Mobile Devices:**\n1. **Fingerprint Recognition (`FINGERPRINT`):** Touch ID on iOS and capacitive/in-display fingerprint sensors on Android.\n2. **Facial Recognition (`FACIAL_RECOGNITION`):** Face ID on iOS and Face Unlock on supported Android devices.\n\n*(Some Android devices also support `IRIS` scanning.)*",
      "studyGuide": {
        "concept": "Your React Native app never sees or stores the user's raw fingerprint image or face map—those stay sealed inside the phone's Secure Enclave (iOS) or StrongBox/TEE (Android). `expo-local-authentication` simply asks the OS to run its trusted biometric prompt and receives back a simple `{ success: true | false }` verdict.",
        "memoryTrick": "Three Expo biometric enum types: **F-F-I** — `FINGERPRINT`, `FACIAL_RECOGNITION`, `IRIS` (queried via `supportedAuthenticationTypesAsync()`).",
        "relatedQuestions": [
          "Q: What two checks should run before calling `authenticateAsync()`? — `hasHardwareAsync()` (sensor exists) and `isEnrolledAsync()` (user registered a biometric).",
          "Q: Which method lists which biometric types the current phone supports? — `LocalAuthentication.supportedAuthenticationTypesAsync()`.",
          "Q: What happens if biometric authentication fails or isn't enrolled? — The app should fall back to device passcode (`fallbackLabel`) or an in-app PIN/password."
        ]
      }
    },
    {
      "id": "rn-3m-17",
      "number": 17,
      "marks": 3,
      "topic": "React Native Theory & Code",
      "question": "Write any three commonly used methods of the Expo Camera package.",
      "answer": "Three commonly used hooks and methods in **`expo-camera`** (with `<CameraView>`) are:\n\n1. **`useCameraPermissions()`:** React hook returning `[permission, requestPermission]` to inspect current camera access and trigger the OS permission prompt.\n2. **`cameraRef.current.takePictureAsync(options)`:** Captures a still photograph from the live `<CameraView>` and returns an object containing `uri`, `width`, and `height`.\n3. **`cameraRef.current.recordAsync()` / `stopRecording()`:** Starts and stops video capture (requires microphone permission if audio is enabled).",
      "studyGuide": {
        "concept": "In React Native, `<CameraView>` renders the live native camera feed declaratively via props (`facing`, `flash`, `zoom`), but triggering one-off hardware actions like snapping a photo or starting video recording happens imperatively through a React `useRef<CameraView>(null)` attached to the component.",
        "memoryTrick": "**Props control camera state** (`facing`, `flash`, `zoom`); **Ref methods trigger actions** (`takePictureAsync`, `recordAsync`, `stopRecording`).",
        "relatedQuestions": [
          "Q: Which component replaced the deprecated `<Camera>` in modern `expo-camera`? — `<CameraView>`.",
          "Q: How do you switch between front and rear cameras on `<CameraView>`? — Toggle the `facing` prop between `'back'` and `'front'`.",
          "Q: How does `expo-camera` differ from `expo-image-picker`? — `expo-camera` embeds a customizable live camera UI inside your screen; `expo-image-picker` opens the OS's built-in gallery/camera picker."
        ]
      }
    },
    {
      "id": "rn-3m-18",
      "number": 18,
      "marks": 3,
      "topic": "React Native Theory & Code",
      "question": "Differentiate between geocoding and reverse geocoding with one example of each.",
      "answer": "In **`expo-location`**, geocoding and reverse geocoding perform opposite conversions between human-readable addresses and GPS coordinates (both return arrays of matching results):\n\n| Feature | Geocoding (`geocodeAsync`) | Reverse Geocoding (`reverseGeocodeAsync`) |\n|---|---|---|\n| **Conversion** | Street/place address → Latitude & Longitude | Latitude & Longitude → Street, city, postal code |\n| **Method** | `Location.geocodeAsync(address)` | `Location.reverseGeocodeAsync({ latitude, longitude })` |\n| **Example** | `\"Taj Mahal, Agra\"` → `[{ latitude: 27.1751, longitude: 78.0421 }]` | `{ latitude: 27.1751, longitude: 78.0421 }` → `[{ city: \"Agra\", region: \"Uttar Pradesh\" }]` |",
      "studyGuide": {
        "concept": "GPS chips only understand raw numbers (latitude/longitude), whereas humans search and read place names. Geocoding translates human text into map numbers for placing pins; reverse geocoding translates GPS numbers back into a street and city label—and both return an array because a query can match multiple addresses, so you usually inspect `results[0]`.",
        "memoryTrick": "**Geo**coding = **Text → Coords**; **Reverse** Geocoding = **Coords → Text** (remember: GPS gives numbers, so turning numbers back into an address is *reverse*!).",
        "relatedQuestions": [
          "Q: Why do `geocodeAsync()` and `reverseGeocodeAsync()` return arrays instead of a single object? — Multiple address matches or landmarks can exist near one point/name, so read `result[0]`.",
          "Q: Does geocoding require an internet connection? — Usually yes, because the OS queries Apple/Google geocoding servers.",
          "Q: What permission is needed before calling `reverseGeocodeAsync()` in `expo-location`? — Foreground location permission (`requestForegroundPermissionsAsync()`)."
        ]
      }
    },
    {
      "id": "rn-3m-19",
      "number": 19,
      "marks": 3,
      "topic": "React Native Theory & Code",
      "question": "What is the purpose of `getLastKnownPositionAsync()` in Expo Location?",
      "answer": "**`Location.getLastKnownPositionAsync(options)`** retrieves the **most recent cached GPS location** already stored by the device's operating system without activating the GPS hardware for a new scan.\n\n**Key Characteristics:**\n- **Fast & Battery-Efficient:** Returns almost instantaneously and consumes minimal power compared to `getCurrentPositionAsync()`.\n- **Fallback Behavior:** Returns `null` if no recent location is cached (or if cached data exceeds `maxAge`), in which case the app should fall back to `getCurrentPositionAsync()`.\n\n```ts\nconst pos = (await Location.getLastKnownPositionAsync()) ?? (await Location.getCurrentPositionAsync({}));\n```",
      "studyGuide": {
        "concept": "Getting a fresh satellite GPS lock indoors can take several seconds and drain battery. The OS already caches recent location fixes from maps, weather, or system services; `getLastKnownPositionAsync()` grabs that cached snapshot instantly so your UI can render immediately before optionally refreshing with a live fix.",
        "memoryTrick": "**LastKnown = Cached & Instant (can be `null`)**; **CurrentPosition = Fresh GPS Fix (slower, accurate)**.",
        "relatedQuestions": [
          "Q: What options can you pass to `getLastKnownPositionAsync()`? — `maxAge` (max age in ms) and `requiredAccuracy` (meters) to reject stale cached fixes.",
          "Q: Why must you handle a `null` return value from `getLastKnownPositionAsync()`? — A fresh device boot or disabled location history leaves no cached fix, returning `null`.",
          "Q: Which method would you use for turn-by-turn navigation instead? — `Location.watchPositionAsync()`."
        ]
      }
    },
    {
      "id": "rn-3m-20",
      "number": 20,
      "marks": 3,
      "topic": "React Native Theory & Code",
      "question": "What is the purpose of the `expo-clipboard` package in React Native?",
      "answer": "**`expo-clipboard`** is an Expo SDK package that allows a React Native application to **read from and write to the device's system clipboard** (enabling native copy-and-paste workflows across Android and iOS).\n\n**Key Capabilities & Methods:**\n1. **Copy Text:** `Clipboard.setStringAsync(text)` copies OTPs, referral codes, or shareable links.\n2. **Paste Text:** `Clipboard.getStringAsync()` reads copied text into inputs or search fields.\n3. **Check Content:** `Clipboard.hasStringAsync()` verifies whether clipboard text is available before reading.",
      "studyGuide": {
        "concept": "In web apps, you use the browser's `navigator.clipboard` API, which does not exist in React Native's native JS runtime. `expo-clipboard` bridges JavaScript directly to iOS's `UIPasteboard` and Android's `ClipboardManager` so users can copy referral codes or paste OTPs cleanly across apps.",
        "memoryTrick": "`expo-clipboard` = **Mobile `navigator.clipboard`** → `setStringAsync` (copy), `getStringAsync` (paste), `hasStringAsync` (check).",
        "relatedQuestions": [
          "Q: What method writes text to the clipboard in `expo-clipboard`? — `await Clipboard.setStringAsync(text)`.",
          "Q: Can `expo-clipboard` handle images as well as text? — Yes, via `getImageAsync()`, `setImageAsync()`, and `hasImageAsync()`.",
          "Q: How do you give users instant feedback after copying text? — Update a `useState` toast/message or trigger `Haptics.notificationAsync()` right after `setStringAsync()`."
        ]
      }
    },
    {
      "id": "rn-3m-21",
      "number": 21,
      "marks": 3,
      "topic": "React Native Theory & Code",
      "question": "Differentiate between synchronous and asynchronous operations in React Native with one example.",
      "answer": "React Native runs JavaScript on a single JS thread, so distinguishing synchronous and asynchronous operations is critical for smooth UI performance:\n\n| Feature | Synchronous Operation | Asynchronous Operation |\n|---|---|---|\n| **Execution** | Runs sequentially line-by-line and **blocks** until finished | Runs in the background via `Promise` / `async-await` without blocking |\n| **UI Responsiveness** | Heavy sync work stalls gestures and animations | Keeps the 60fps UI responsive while awaiting I/O or network |\n| **React Native Example** | `StyleSheet.create({...})` or `const total = a + b;` | `await AsyncStorage.getItem(\"user\")` or `await fetch(url)` |",
      "studyGuide": {
        "concept": "JavaScript executes on one main thread; if a slow task like reading storage, querying GPS, or fetching JSON ran synchronously, touch events and animations would freeze completely. Almost all React Native and Expo native-bridge methods therefore end in `Async` and return a `Promise` so the JS thread stays free to paint frames while native threads finish the work.",
        "memoryTrick": "**Sync = Stops & waits** (`StyleSheet.create`, `file.exists`); **Async = Promises & paints smoothly** (`await fetch`, `await AsyncStorage.getItem`).",
        "relatedQuestions": [
          "Q: Why do almost all Expo SDK methods end with `Async` (e.g., `getContactsAsync`)? — They bridge to native OS APIs asynchronously and return Promises so they never block the JS thread.",
          "Q: How do you safely handle errors in `async/await` calls? — Wrap the `await` statements inside a `try { ... } catch (error) { ... }` block.",
          "Q: Which `expo-file-system` properties/methods are synchronous vs asynchronous? — `file.exists`, `file.write()`, and `file.delete()` are synchronous in the modern API, while `file.text()` and `File.downloadFileAsync()` are async."
        ]
      }
    },
    {
      "id": "rn-3m-22",
      "number": 22,
      "marks": 3,
      "topic": "React Native Theory & Code",
      "question": "What is the purpose of the `Share` API in React Native?",
      "answer": "The built-in **`Share` API** (from `react-native`) opens the device's **native OS share sheet** (WhatsApp, Messages, Gmail, AirDrop, Copy, etc.) so users can share text messages and links directly to other installed apps.\n\n**Usage & Platform Notes:**\n```ts\nconst result = await Share.share({\n  message: \"Check out this guide: https://example.com\",\n  url: \"https://example.com\", // iOS only; include URL in message for Android\n});\n```\n- Returns `result.action` (`Share.sharedAction` or `Share.dismissedAction`) to detect whether the user completed or canceled sharing.",
      "studyGuide": {
        "concept": "Instead of integrating separate SDKs for WhatsApp, Telegram, and Email, React Native's `Share` API delegates directly to iOS's `UIActivityViewController` and Android's `ACTION_SEND` Intent. Note the famous cross-platform trap: Android ignores the `url` field, so you must also embed the URL inside `message` if you want Android users to receive the link!",
        "memoryTrick": "**Text/URL → RN `Share.share({ message, url })`** (always include URL inside `message` for Android!); **Local File → `expo-sharing`**.",
        "relatedQuestions": [
          "Q: Why should you include the URL inside `message` even when passing `url` to `Share.share()`? — Because `url` is iOS-only; Android only reads `message` (and optional `title`).",
          "Q: Which package should you use to share a local PDF or saved photo file instead of plain text? — `expo-sharing` (`Sharing.shareAsync(fileUri)`).",
          "Q: How can you tell if an iOS user closed the share sheet without sharing? — Check `if (result.action === Share.dismissedAction)`."
        ]
      }
    }
  ],
  "sixMarks": [
    {
      "id": "rn-6m-1",
      "number": 1,
      "marks": 6,
      "topic": "React Native Apps & APIs",
      "question": "Explain how to implement Contacts functionality in React Native using `expo-contacts`. Describe the process of requesting contact permissions and explain any four important contact properties.",
      "answer": "### Implementing Contacts with `expo-contacts`\n\n`expo-contacts` enables a React Native app to read, filter, and manage the device's address book safely after obtaining user consent.\n\n```text\nrequestPermissionsAsync() ──► status === \"granted\"? ──(Yes)──► getContactsAsync({ fields }) ──► Render UI\n                                      │\n                                    (No) ──► Display \"Permission Denied\" fallback\n```\n\n### 1. Requesting Contact Permissions & Fetching Data\n```ts\nimport * as Contacts from \"expo-contacts\";\n\nconst { status } = await Contacts.requestPermissionsAsync();\nif (status === \"granted\") {\n  const { data } = await Contacts.getContactsAsync({\n    fields: [Contacts.Fields.Name, Contacts.Fields.PhoneNumbers, Contacts.Fields.Emails],\n  });\n}\n```\n- Passing `fields` restricts the native query to required properties only, improving speed and reducing memory usage.\n- To open the native OS add/edit screen, use `Contacts.presentFormAsync()`.\n\n### 2. Four Important Contact Properties\n1. **`id`:** Unique identifier string for each contact (used in `FlatList`'s `keyExtractor`).\n2. **`name`:** Full display name of the person (e.g., `\"Aarav Patel\"`).\n3. **`phoneNumbers`:** Array of phone objects (`contact.phoneNumbers?.[0]?.number`), because a contact may store mobile, home, and work numbers.\n4. **`emails`:** Array of email objects (`contact.emails?.[0]?.email`), alongside optional properties such as `image` and `birthday`.\n\n### Practical Use Cases\nUsed in messaging apps, invite-a-friend screens, UPI/payment recipient pickers, and CRM dialers.",
      "studyGuide": {
        "concept": "Address books on iOS and Android are heavily guarded personal databases. `expo-contacts` queries the native Contacts framework asynchronously and returns rich objects where multi-valued fields like `phoneNumbers` and `emails` are arrays—so always use optional chaining (`contact.phoneNumbers?.[0]?.number`) to avoid crashes when a contact has no phone number.",
        "memoryTrick": "Contacts 3-step: **Request** (`requestPermissionsAsync`) → **Query with `fields`** (`getContactsAsync`) → **Safe-read arrays** (`phoneNumbers?.[0]?.number`).",
        "relatedQuestions": [
          "Q: Why is passing the `fields` array to `getContactsAsync()` a best practice? — It tells Android/iOS to fetch only needed columns instead of loading heavy photos and notes for thousands of contacts.",
          "Q: Which `expo-contacts` method opens the phone's native add/edit contact UI? — `Contacts.presentFormAsync()`.",
          "Q: How should you write `keyExtractor` for contacts in TypeScript? — Use `keyExtractor={(item, i) => item.id ?? String(i)}` because `item.id` can be optional in `Contacts.Contact`."
        ]
      }
    },
    {
      "id": "rn-6m-2",
      "number": 2,
      "marks": 6,
      "topic": "React Native Apps & APIs",
      "question": "Write a React Native program using the Share API to share a text message and a URL when the user clicks a button.\n\n**Requirements:**\n- Display a button labeled **Share**.\n- When the button is pressed, open the native sharing interface.\n- Share a suitable text message and URL.",
      "answer": "### Sharing Text & URLs with React Native's `Share` API\n\nThe built-in `Share` API (`react-native`) launches the native OS share sheet (WhatsApp, Messages, Gmail, AirDrop) without third-party SDKs.\n\n```text\nPress \"Share\" ──► Share.share({ message, url }) ──► OS Share Sheet ──► sharedAction / dismissedAction\n```\n\n### Complete Implementation\n```tsx\nimport { useState } from \"react\";\nimport { View, Text, Button, Alert, Share, StyleSheet } from \"react-native\";\n\nexport default function ShareExample() {\n  const [status, setStatus] = useState(\"\");\n\n  async function handleShare() {\n    try {\n      const result = await Share.share({\n        title: \"React Native Guide\",\n        message: \"Explore React Native & Expo Docs: https://docs.expo.dev\",\n        url: \"https://docs.expo.dev\", // iOS only; Android uses message\n      });\n      if (result.action === Share.sharedAction) setStatus(\"Shared successfully!\");\n      else if (result.action === Share.dismissedAction) setStatus(\"Share dismissed.\");\n    } catch {\n      Alert.alert(\"Error\", \"Unable to open the share dialog.\");\n    }\n  }\n\n  return (\n    <View style={styles.center}>\n      <Button title=\"Share\" onPress={handleShare} />\n      {status !== \"\" && <Text>{status}</Text>}\n    </View>\n  );\n}\n\nconst styles = StyleSheet.create({\n  center: { flex: 1, justifyContent: \"center\", alignItems: \"center\", gap: 12 },\n});\n```\n\n### Key Details & Use Cases\n- **Cross-Platform Rule:** `url` works on iOS only; embedding the link inside `message` ensures Android shares it too.\n- **`result.action`:** Detects `Share.sharedAction` vs `Share.dismissedAction` (useful for sharing referrals, notes, or links).",
      "studyGuide": {
        "concept": "React Native's `Share` API delegates to iOS's `UIActivityViewController` and Android's `ACTION_SEND` Intent, giving users every installed messaging/email app for free. The classic cross-platform pitfall is that Android ignores the `url` key—so professional RN apps always place the link inside `message` too.",
        "memoryTrick": "Built-in **`Share.share({ message, url })`** = Text & Links (put URL in `message` for Android!); **`expo-sharing`** = Local Files (PDF/image URIs).",
        "relatedQuestions": [
          "Q: What happens on Android if you pass only `{ url: 'https://...' }` without `message`? — `Share.share()` throws an error or shares nothing on Android because `message` is required there.",
          "Q: How do you share a locally saved PDF or image file instead of a URL? — Use `Sharing.shareAsync(fileUri)` from `expo-sharing`.",
          "Q: Does `Share.share()` require any runtime permission popup? — No, invoking the OS share sheet requires zero runtime permissions."
        ]
      }
    },
    {
      "id": "rn-6m-3",
      "number": 3,
      "marks": 6,
      "topic": "React Native Apps & APIs",
      "question": "Explain Local Authentication in React Native using Expo Local Authentication. Describe biometric authentication, its types, and the steps involved in implementing it.",
      "answer": "### Local Authentication with `expo-local-authentication`\n\n**Biometric Authentication** verifies a user's identity locally using physical traits (fingerprint, face, or iris) via iOS Face ID/Touch ID and Android BiometricPrompt instead of manual passwords.\n\n```text\n1. hasHardwareAsync() ──► 2. isEnrolledAsync() ──► 3. authenticateAsync() ──► { success: true | false }\n```\n\n### Supported Biometric Types\nQuery available sensors with `LocalAuthentication.supportedAuthenticationTypesAsync()`:\n1. **`FINGERPRINT`:** Touch ID / Android fingerprint scanner.\n2. **`FACIAL_RECOGNITION`:** iOS Face ID / Android Face Unlock.\n3. **`IRIS`:** Iris scanner on supported Android hardware.\n\n### Step-by-Step Implementation\n```ts\nimport * as LocalAuthentication from \"expo-local-authentication\";\n\nasync function unlockApp(): Promise<boolean> {\n  // Step 1: Verify biometric hardware exists\n  const hasHardware = await LocalAuthentication.hasHardwareAsync();\n  // Step 2: Verify user has registered at least one biometric in OS Settings\n  const isEnrolled = await LocalAuthentication.isEnrolledAsync();\n\n  if (!hasHardware || !isEnrolled) return false;\n\n  // Step 3: Show native biometric prompt\n  const result = await LocalAuthentication.authenticateAsync({\n    promptMessage: \"Unlock Protected Notes\",\n    fallbackLabel: \"Use Device Passcode\",\n    cancelLabel: \"Cancel\",\n  });\n\n  return result.success;\n}\n```\n\n### Key Options & Benefits\n- **Fallback Handling:** If hardware is absent or not enrolled, fall back to the device PIN or an in-app password screen.\n- **Security & UX:** Faster login with zero raw biometric data exposed to JavaScript (verified securely inside the OS enclave).",
      "studyGuide": {
        "concept": "Your app never touches actual fingerprint images or face templates—iOS Secure Enclave and Android Keystore verify the user inside isolated hardware and simply return `{ success: true }` or `{ success: false, error }`. Running `hasHardwareAsync()` and `isEnrolledAsync()` beforehand prevents triggering broken prompts on emulators or phones without biometrics configured.",
        "memoryTrick": "Biometric 3-step ladder: **H → E → A** (`hasHardwareAsync` → `isEnrolledAsync` → `authenticateAsync`).",
        "relatedQuestions": [
          "Q: What is the difference between `hasHardwareAsync()` and `isEnrolledAsync()`? — `hasHardwareAsync` checks if a sensor exists; `isEnrolledAsync` checks if the user actually saved a fingerprint/face in Settings.",
          "Q: What does setting `disableDeviceFallback: true` in `authenticateAsync()` do? — It disallows falling back to the OS PIN/passcode and requires strictly biometric verification.",
          "Q: How do you protect sensitive local data alongside biometric unlock? — Store tokens in `expo-secure-store` (encrypted Keychain/Keystore) and gate screen access with `expo-local-authentication`."
        ]
      }
    },
    {
      "id": "rn-6m-4",
      "number": 4,
      "marks": 6,
      "topic": "React Native Apps & APIs",
      "question": "Create a Camera Application using Expo Camera.\n\n**Requirements:**\n- Request camera permissions from the user.\n- Display the camera preview using `CameraView`.\n- Switch between Front Camera and Back Camera.\n- Capture a picture using the camera.\n- Display the captured picture below the camera preview.\n- Use React Native State to manage camera properties and the captured image URI.",
      "answer": "### Camera Application (`expo-camera`)\n\n```text\nuseCameraPermissions() ──► <CameraView ref={camRef} facing={facing} /> ──► takePictureAsync() ──► <Image />\n```\n\n```tsx\nimport { useRef, useState } from \"react\";\nimport { View, Text, Button, Image, StyleSheet } from \"react-native\";\nimport { CameraView, CameraType, useCameraPermissions } from \"expo-camera\";\n\nexport default function CameraApp() {\n  const [perm, requestPerm] = useCameraPermissions();\n  const [facing, setFacing] = useState<CameraType>(\"back\");\n  const [uri, setUri] = useState<string | null>(null);\n  const camRef = useRef<CameraView>(null);\n\n  if (!perm) return <View />;\n  if (!perm.granted) {\n    return (\n      <View style={s.center}>\n        <Text>Camera permission required.</Text>\n        <Button title=\"Grant\" onPress={requestPerm} />\n      </View>\n    );\n  }\n\n  async function capture() {\n    const photo = await camRef.current?.takePictureAsync({ quality: 0.8 });\n    if (photo) setUri(photo.uri);\n  }\n\n  return (\n    <View style={s.box}>\n      <CameraView ref={camRef} style={s.cam} facing={facing} />\n      <View style={s.row}>\n        <Button title=\"Flip\" onPress={() => setFacing((f) => (f === \"back\" ? \"front\" : \"back\"))} />\n        <Button title=\"Capture\" onPress={capture} />\n      </View>\n      {uri && <Image source={{ uri }} style={s.img} />}\n    </View>\n  );\n}\n\nconst s = StyleSheet.create({\n  box: { flex: 1, padding: 12, gap: 10 },\n  center: { flex: 1, justifyContent: \"center\", alignItems: \"center\" },\n  cam: { flex: 1, borderRadius: 10 },\n  row: { flexDirection: \"row\", justifyContent: \"space-around\" },\n  img: { height: 180, borderRadius: 10 },\n});\n```\n\n- **Key APIs:** `useCameraPermissions()` requests consent, `facing` flips cameras, and `takePictureAsync()` saves `uri` in state.",
      "studyGuide": {
        "concept": "In modern `expo-camera`, `<CameraView>` owns the native camera preview surface and reacts declaratively to `facing` state, while snapping a photo is an imperative ref call (`cameraRef.current?.takePictureAsync()`). Notice why we check `if (!permission)` first: on the very first render, permission status loads asynchronously from the OS.",
        "memoryTrick": "Camera React hooks trio: **`useCameraPermissions`** (access) + **`useState` (`facing`, `photoUri`)** + **`useRef<CameraView>`** (`takePictureAsync`).",
        "relatedQuestions": [
          "Q: Why must `<CameraView>` be given `flex: 1` or explicit dimensions in `style`? — Like native views and `<Image>`, `<CameraView>` collapses to 0 height if no size/flex style is applied.",
          "Q: How do you enable flash or a steady flashlight in `<CameraView>`? — Set `flash=\"on\"` for photo flash or `enableTorch={true}` for continuous flashlight.",
          "Q: What does `takePictureAsync()` return? — A Promise resolving to `{ uri, width, height }` (and optional `base64`/`exif` when enabled in options)."
        ]
      }
    },
    {
      "id": "rn-6m-5",
      "number": 5,
      "marks": 6,
      "topic": "React Native Apps & APIs",
      "question": "Explain navigation in React Native. Describe Stack Navigation, Tab Navigation, and Drawer Navigation with their differences.",
      "answer": "### Navigation in React Native (Expo Router)\n\nNavigation coordinates screen transitions, history, and shared UI chrome inside Expo Router `_layout.tsx` files.\n\n### 1. Stack Navigation (`<Stack />`)\n- Works like a **LIFO card stack**: `router.push()` stacks a new screen; `router.back()` pops it off with an automatic header and Back arrow. Best for drill-down flows (List → Details).\n\n### 2. Tab Navigation (`<Tabs />`)\n- Displays a persistent **bottom tab bar** for switching directly between 3–5 core sections (Home, Search, Profile) while preserving each tab's state.\n\n### 3. Drawer Navigation (`<Drawer />`)\n- Provides a **slide-out side menu** (swipe or hamburger icon), ideal for 6+ categories, filters, or settings (e.g., Gmail).\n\n```text\nSTACK (Push / Pop)        TABS (Bottom Bar)            DRAWER (Side Menu)\n[ Details ]               ┌───────────────────┐        ┌────────┬──────────┐\n    ▲                     │   Active Screen   │        │ Menu   │  Screen  │\n[ Home    ]               ├────┬──────┬───────┤        │ • Home │          │\n                          │Home│Search│Profile│        │ • Sett │          │\n                          └────┴──────┴───────┘        └────────┴──────────┘\n```\n\n### Comparison Table\n\n| Feature | Stack Navigation | Tab Navigation | Drawer Navigation |\n|---|---|---|---|\n| **UI Pattern** | Top header + Back arrow | Persistent bottom bar | Slide-out side panel |\n| **Expo Router Import** | `expo-router` (`Stack`) | `expo-router` (`Tabs`) | `expo-router/drawer` (`Drawer`) |\n| **History Model** | Push / Pop linear stack | Independent parallel tabs | Direct route switching |\n| **Best Use Case** | Step-by-step & details | Core 3–5 app sections | Multi-category menus |",
      "studyGuide": {
        "concept": "Mobile apps don't have a browser address bar or full-page reloads—instead, native navigators keep previous screens mounted in memory so back-swipe gestures and tab switches feel instant. In real production apps, you almost always nest them: a root `<Stack>` wraps an `app/(tabs)/_layout.tsx` `<Tabs>` group so detail modals can slide cleanly over the tab bar.",
        "memoryTrick": "**Stack** = vertical cards (`push`/`back`), **Tabs** = bottom bar (`3–5` main areas), **Drawer** = side slide-out (`expo-router/drawer`).",
        "relatedQuestions": [
          "Q: Can Stack and Tab navigation be combined in the same Expo Router app? — Yes, by nesting `app/(tabs)/_layout.tsx` (`<Tabs>`) inside root `app/_layout.tsx` (`<Stack>`).",
          "Q: Why does `Drawer` have a separate import path `'expo-router/drawer'`? — Because it relies on optional native dependencies (`react-native-gesture-handler` and `react-native-reanimated`).",
          "Q: How do you hide a screen inside `(tabs)` from showing a bottom tab icon? — Set `options={{ href: null }}` on that `<Tabs.Screen>`."
        ]
      }
    },
    {
      "id": "rn-6m-6",
      "number": 6,
      "marks": 6,
      "topic": "React Native Apps & APIs",
      "question": "Write a React Native program using `expo-notifications` to schedule a daily local notification at 8:00 AM. The notification should automatically appear every day at the scheduled time.\n\n**Requirements:**\n- Request notification permissions from the user.\n- Schedule a daily notification at 8:00 AM.\n- Display a suitable notification title and message.\n- Use `useState` to manage the notification scheduling status.\n- Display a success message when the notification is scheduled successfully.",
      "answer": "### Daily 8:00 AM Local Notification (`expo-notifications`)\n\n```text\nsetNotificationHandler() ──► Channel + Permission ──► scheduleNotificationAsync(DAILY 08:00) ──► Status UI\n```\n\n```tsx\nimport { useState } from \"react\";\nimport { View, Text, Button, Platform } from \"react-native\";\nimport * as Notifications from \"expo-notifications\";\n\nNotifications.setNotificationHandler({\n  handleNotification: async () => ({\n    shouldShowBanner: true,\n    shouldShowList: true,\n    shouldPlaySound: true,\n    shouldSetBadge: false,\n  }),\n});\n\nexport default function DailyReminderScreen() {\n  const [status, setStatus] = useState(\"\");\n\n  async function scheduleDaily() {\n    if (Platform.OS === \"android\") {\n      await Notifications.setNotificationChannelAsync(\"daily\", {\n        name: \"Daily\",\n        importance: Notifications.AndroidImportance.DEFAULT,\n      });\n    }\n    const { status: perm } = await Notifications.requestPermissionsAsync();\n    if (perm !== \"granted\") {\n      setStatus(\"Permission denied.\");\n      return;\n    }\n\n    await Notifications.scheduleNotificationAsync({\n      content: { title: \"Good Morning!\", body: \"8:00 AM daily study reminder.\" },\n      trigger: { type: Notifications.SchedulableTriggerInputTypes.DAILY, hour: 8, minute: 0 },\n    });\n    setStatus(\"Daily notification scheduled for 8:00 AM!\");\n  }\n\n  return (\n    <View style={{ flex: 1, justifyContent: \"center\", padding: 20, gap: 12 }}>\n      <Button title=\"Schedule 8:00 AM Reminder\" onPress={scheduleDaily} />\n      {status !== \"\" && <Text>{status}</Text>}\n    </View>\n  );\n}\n```\n\n- **Key APIs:** `setNotificationHandler` enables foreground banners/sound; `DAILY` trigger repeats at `08:00` on-device.",
      "studyGuide": {
        "concept": "When you call `scheduleNotificationAsync()` with a `DAILY` trigger, Expo hands the schedule to iOS's `UNUserNotificationCenter` or Android's `AlarmManager`—so the 8:00 AM reminder fires reliably even when your app is closed or offline. Configuring `setNotificationChannelAsync()` on Android 8+ ensures the OS actually displays sound/banners instead of suppressing them.",
        "memoryTrick": "Local notification 3-step: **Handler** (`setNotificationHandler`) → **Permission** (`requestPermissionsAsync`) → **Schedule** (`scheduleNotificationAsync({ content, trigger })`).",
        "relatedQuestions": [
          "Q: How do you schedule a one-time notification 10 seconds later instead of daily? — Set `trigger: { type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL, seconds: 10 }`.",
          "Q: How can you cancel a previously scheduled daily notification? — Save the returned notification ID and call `Notifications.cancelScheduledNotificationAsync(id)`.",
          "Q: Why is `setNotificationHandler` placed outside the component? — So foreground presentation rules are registered immediately at module load before any notification arrives."
        ]
      }
    },
    {
      "id": "rn-6m-7",
      "number": 7,
      "marks": 6,
      "topic": "React Native Apps & APIs",
      "question": "Explain the Expo Location package in React Native. Describe its permission handling, commonly used methods, and the difference between geocoding and reverse geocoding with examples.",
      "answer": "### `expo-location` Package Overview\n\n`expo-location` enables React Native applications to access GPS coordinates, track live movement, monitor geofences, and convert between coordinates and human-readable street addresses.\n\n```text\nrequestForegroundPermissionsAsync() ──► getCurrentPositionAsync() / watchPositionAsync() ──► reverseGeocodeAsync()\n```\n\n### 1. Permission Handling\n- **Foreground Permission:** Required while the app is open on screen:\n```ts\nimport * as Location from \"expo-location\";\n\nconst { status } = await Location.requestForegroundPermissionsAsync();\nif (status !== \"granted\") return; // Show fallback message safely\n```\n- **Background Permission:** Call `Location.requestBackgroundPermissionsAsync()` (after foreground approval) if tracking continues while minimized.\n\n### 2. Commonly Used Methods\n1. **`getCurrentPositionAsync({ accuracy })`:** Acquires a fresh single GPS fix returning `coords.latitude`, `coords.longitude`, and `coords.accuracy`.\n2. **`getLastKnownPositionAsync()`:** Returns the OS's cached last fix almost instantly without waking the GPS chip (returns `null` if unavailable).\n3. **`watchPositionAsync(options, callback)`:** Streams continuous coordinates as the user moves; returns a subscription stopped with `sub.remove()`.\n\n### 3. Geocoding vs. Reverse Geocoding\n*(Both methods return an array of matches; typically inspect index `[0]`.)*\n\n| Operation | Method | Input → Output | Example |\n|---|---|---|---|\n| **Geocoding** | `Location.geocodeAsync(address)` | Address string → Coordinates | `\"Mumbai\"` → `[{ latitude: 19.076, longitude: 72.877 }]` |\n| **Reverse Geocoding** | `Location.reverseGeocodeAsync(coords)` | Coordinates → Address fields | `{ latitude: 19.076, longitude: 72.877 }` → `[{ city: \"Mumbai\", country: \"India\" }]` |",
      "studyGuide": {
        "concept": "Mobile OSs split location access into foreground (app visible) and background (app minimized) because continuous GPS tracking is both a privacy concern and a major battery consumer. `expo-location` wraps Android's FusedLocationProvider and iOS's CoreLocation under one clean async API covering one-shot fixes, live streams, and address geocoding.",
        "memoryTrick": "Location map: **Permit** (`requestForegroundPermissionsAsync`) → **Fix** (`getCurrent` / `getLastKnown` / `watchPosition`) → **Translate** (`geocode` = Text→Coords, `reverseGeocode` = Coords→Text).",
        "relatedQuestions": [
          "Q: Which accuracy setting balances battery life and city-level precision? — `Location.Accuracy.Balanced` (whereas `High`/`BestForNavigation` uses heavy GPS).",
          "Q: What cleanup is mandatory after calling `watchPositionAsync()`? — Call `subscription.remove()` inside a `useEffect` cleanup or stop handler.",
          "Q: Why might `getLastKnownPositionAsync()` return `null`? — No prior location is cached by the OS (or the cached fix exceeds `maxAge`)."
        ]
      }
    },
    {
      "id": "rn-6m-8",
      "number": 8,
      "marks": 6,
      "topic": "React Native Apps & APIs",
      "question": "Explain how to implement Camera functionality in React Native using Expo Camera. Describe camera permissions and any four important camera properties.",
      "answer": "### Implementing Camera with `expo-camera`\n\n```text\nuseCameraPermissions() ──► Granted? ──► <CameraView ref={cameraRef} facing={facing} flash={flash} />\n                                                    │\n                                    takePictureAsync() / recordAsync()\n```\n\n### 1. Purpose of `<CameraView>`\n`<CameraView>` is the core component in modern `expo-camera` (replacing the deprecated `<Camera>`) that embeds a live native camera preview directly inside your React Native layout and supports photo capture, video recording, and barcode scanning.\n\n### 2. Camera Permission Handling\nUse the `useCameraPermissions()` hook to inspect status and display the OS consent prompt:\n```tsx\nimport { Button } from \"react-native\";\nimport { CameraView, useCameraPermissions } from \"expo-camera\";\n\nconst [permission, requestPermission] = useCameraPermissions();\nif (!permission?.granted) {\n  return <Button title=\"Allow Camera\" onPress={requestPermission} />;\n}\n```\n\n### 3. Four Important `<CameraView>` Properties (and Capture Method)\n1. **`facing` (`\"back\"` | `\"front\"`):** Switches between rear and front-facing (selfie) cameras.\n2. **`flash` (`\"off\"` | `\"on\"` | `\"auto\"`):** Controls flash firing when capturing still photos.\n3. **`zoom` (`0` to `1`):** Controls digital zoom level (`0` = default wide view, `1` = maximum zoom).\n4. **`enableTorch` (`boolean`):** Turns the rear LED flashlight on or off continuously.\n\n- **Key Ref Method — `cameraRef.current?.takePictureAsync()`:** Captures a still image and returns `{ uri, width, height }` (while `recordAsync()` / `stopRecording()` record video).\n\n### Use Cases\nQR/barcode scanners, KYC document capture, social stories, and custom AR/filter cameras.",
      "studyGuide": {
        "concept": "Unlike `<ImagePicker>` which hands control over to the OS's separate camera app, `<CameraView>` mounts a live native video feed right inside your React Native view hierarchy so you can overlay custom scan frames, flip buttons, and filters. Configuration state (`facing`, `flash`, `zoom`, `enableTorch`) is passed as props, while actions (`takePictureAsync`) are invoked via a `ref`.",
        "memoryTrick": "4 `<CameraView>` props = **F-F-Z-E**: **`facing`** (front/back), **`flash`** (off/on/auto), **`zoom`** (0–1), **`enableTorch`** (flashlight boolean).",
        "relatedQuestions": [
          "Q: What is the difference between `flash=\"on\"` and `enableTorch={true}`? — `flash` fires briefly during photo capture; `enableTorch` keeps the LED light continuously on.",
          "Q: How do you scan QR codes with `<CameraView>`? — Pass `barcodeScannerSettings={{ barcodeTypes: ['qr'] }}` and an `onBarcodeScanned` callback.",
          "Q: Which permission hook replaces manually calling `Camera.requestCameraPermissionsAsync()`? — `const [permission, requestPermission] = useCameraPermissions()`."
        ]
      }
    },
    {
      "id": "rn-6m-9",
      "number": 9,
      "marks": 6,
      "topic": "React Native Apps & APIs",
      "question": "Explain how to implement file handling in React Native using Expo File System. Describe the purpose of the document directory and cache directory, and explain any four commonly used file operations.",
      "answer": "### File Handling in React Native (`expo-file-system`)\n\nThe modern `expo-file-system` API provides object-oriented **`Paths`**, **`File`**, and **`Directory`** classes to create, read, write, delete, and download files safely inside the app's native sandbox.\n\n```text\nPaths.document / Paths.cache ──► new File(dir, \"notes.txt\") ──► write() / text() / delete() / downloadFileAsync()\n```\n\n### 1. Document Directory vs. Cache Directory\n\n| Directory | Purpose | Persistence / Eviction |\n|---|---|---|\n| **`Paths.document`** | Stores **permanent user data** (saved notes, exported PDFs, offline docs) | Retained until deleted by the app or app uninstall |\n| **`Paths.cache`** | Stores **temporary/re-creatable files** (image thumbnails, API cache) | OS may automatically purge when device storage runs low |\n\n### 2. Four Commonly Used File Operations\n```ts\nimport { File, Directory, Paths } from \"expo-file-system\";\n\nconst file = new File(Paths.document, \"notes.txt\");\n```\n\n1. **Write to a File (`file.write()`):** Creates or overwrites text/binary content synchronously:\n   `file.write(\"Hello React Native!\");`\n2. **Read a File (`file.text()`):** Checks `file.exists` and reads contents asynchronously as a string:\n   `const content = file.exists ? await file.text() : \"\";`\n3. **Delete a File (`file.delete()`):** Removes the file from disk if present:\n   `if (file.exists) file.delete();`\n4. **Download a Remote File (`File.downloadFileAsync()`):** Downloads a remote URL directly into a local directory (supports `AbortController`):\n   `const saved = await File.downloadFileAsync(\"https://example.com/guide.pdf\", new Directory(Paths.document));`\n\n### Advantages & Use Cases\nIdeal for offline note apps, PDF viewers, media caching, and large payloads that exceed AsyncStorage limits.",
      "studyGuide": {
        "concept": "Every mobile app runs inside an OS sandbox with two primary writable folders: `Paths.document` (backed up and preserved for real user files) and `Paths.cache` (disposable scratch space the OS can clear when storage is tight). Unlike AsyncStorage which only stores small key-value strings, `expo-file-system` handles large text files, PDFs, audio, and remote downloads directly on disk.",
        "memoryTrick": "**Document = Don't delete (permanent)**; **Cache = Clearable (temporary)**; 4 ops = **W-R-D-D** (`write`, `text` read, `delete`, `downloadFileAsync`).",
        "relatedQuestions": [
          "Q: How do you check whether a file already exists in modern `expo-file-system`? — Read the boolean property `file.exists`.",
          "Q: How can you cancel an in-progress `File.downloadFileAsync()` call? — Pass an `AbortController` signal or call `controller.abort()` during download.",
          "Q: When should you choose `expo-file-system` over `AsyncStorage`? — Choose `expo-file-system` for large files, binary media, PDFs, or sharable local documents; use `AsyncStorage` for small settings/preferences."
        ]
      }
    },
    {
      "id": "rn-6m-10",
      "number": 10,
      "marks": 6,
      "topic": "React Native Apps & APIs",
      "question": "Write a React Native program using AsyncStorage to store a user's name and email address. Retrieve the saved information and display it on the screen.\n\n**Requirements:**\n- Provide TextInput fields for name and email.\n- Store the entered information using AsyncStorage.\n- Retrieve the stored information when the screen loads.\n- Display the saved name and email on the screen.\n- Use suitable AsyncStorage methods.",
      "answer": "### Storing & Retrieving Profile Data (`AsyncStorage`)\n\n```text\nMount (useEffect) ──► getItem() ──► Load UI  |  Save ──► setItem() ──► Persist & Update\n```\n\n```tsx\nimport { useEffect, useState } from \"react\";\nimport { View, Text, TextInput, Button, Alert, StyleSheet } from \"react-native\";\nimport AsyncStorage from \"@react-native-async-storage/async-storage\";\n\nexport default function ProfileStorage() {\n  const [name, setName] = useState(\"\");\n  const [email, setEmail] = useState(\"\");\n  const [saved, setSaved] = useState({ name: \"\", email: \"\" });\n\n  useEffect(() => {\n    (async () => {\n      try {\n        const n = await AsyncStorage.getItem(\"name\");\n        const e = await AsyncStorage.getItem(\"email\");\n        setSaved({ name: n ?? \"\", email: e ?? \"\" });\n      } catch {\n        Alert.alert(\"Error\", \"Load failed.\");\n      }\n    })();\n  }, []);\n\n  async function save() {\n    try {\n      const next = { name: name.trim(), email: email.trim() };\n      await AsyncStorage.setItem(\"name\", next.name);\n      await AsyncStorage.setItem(\"email\", next.email);\n      setSaved(next);\n    } catch {\n      Alert.alert(\"Error\", \"Save failed.\");\n    }\n  }\n\n  return (\n    <View style={s.box}>\n      <TextInput style={s.in} placeholder=\"Name\" value={name} onChangeText={setName} />\n      <TextInput style={s.in} placeholder=\"Email\" keyboardType=\"email-address\" value={email} onChangeText={setEmail} />\n      <Button title=\"Save\" onPress={save} />\n      <Text>Name: {saved.name || \"—\"}</Text>\n      <Text>Email: {saved.email || \"—\"}</Text>\n    </View>\n  );\n}\n\nconst s = StyleSheet.create({\n  box: { flex: 1, padding: 20, justifyContent: \"center\", gap: 10 },\n  in: { borderWidth: 1, borderColor: \"#ccc\", padding: 10, borderRadius: 6 },\n});\n```\n\n- **Key APIs:** `setItem` persists strings; `getItem` restores them on mount.",
      "studyGuide": {
        "concept": "React `useState` vanishes as soon as the user closes the app, so persisting profile fields requires writing to native storage with `AsyncStorage.setItem()` and hydrating state inside `useEffect(..., [])` on startup. Wrapping reads and writes in `try/catch` protects the screen if device storage is full or unavailable.",
        "memoryTrick": "**Load on mount** (`useEffect` + `getItem`) + **Save on press** (`setItem`) + **Separate input state from saved state**.",
        "relatedQuestions": [
          "Q: How could you store `name` and `email` under a single AsyncStorage key? — Call `await AsyncStorage.setItem('profile', JSON.stringify({ name, email }))` and restore with `JSON.parse(raw)`.",
          "Q: How do you clear a user's saved profile on logout? — Use `AsyncStorage.removeItem('user_name')` or `AsyncStorage.multiRemove(['user_name', 'user_email'])`.",
          "Q: Why use `keyboardType=\"email-address\"` and `autoCapitalize=\"none\"` on the email TextInput? — It displays the `@` key on mobile keyboards and stops autocorrect capitalizing the first letter."
        ]
      }
    },
    {
      "id": "rn-6m-11",
      "number": 11,
      "marks": 6,
      "topic": "React Native Apps & APIs",
      "question": "Explain how to implement push notifications in React Native using Expo Notifications. Describe the permission process, notification token, and the basic steps required to receive a push notification.",
      "answer": "### Implementing Push Notifications with `expo-notifications`\n\n```text\n1. Channel + Permission ──► 2. getExpoPushTokenAsync() ──► 3. Save Token on Backend\n                                                                     │\n5. App Listeners Receive ◄── 4. Backend Sends via Expo Push / FCM / APNs\n```\n\n### 1. Permission Process & Android Channel\nAndroid 8+ requires a notification channel, and both OSs require runtime consent:\n```ts\nimport { Platform } from \"react-native\";\nimport * as Notifications from \"expo-notifications\";\n\nif (Platform.OS === \"android\") {\n  await Notifications.setNotificationChannelAsync(\"default\", {\n    name: \"Default\",\n    importance: Notifications.AndroidImportance.MAX,\n  });\n}\nconst { status } = await Notifications.requestPermissionsAsync();\nif (status !== \"granted\") return;\n```\n\n### 2. Obtaining the Expo Push Token\nPhysical devices (not iOS simulators) receive a unique token saved on your backend:\n```ts\nconst { data: pushToken } = await Notifications.getExpoPushTokenAsync({\n  projectId: \"YOUR_EAS_PROJECT_ID\",\n}); // ExponentPushToken[xxxxxx]\n```\nYour server sends notifications to Expo's Push API, which routes via FCM (Android) and APNs (iOS).\n\n### 3. Receiving & Handling Push Notifications\n1. **Foreground Display:** Register `Notifications.setNotificationHandler(...)`.\n2. **Arrival Listener:** `const rSub = Notifications.addNotificationReceivedListener(cb)` handles incoming foreground alerts.\n3. **Tap Listener:** `const tSub = Notifications.addNotificationResponseReceivedListener(cb)` opens the target screen on tap.\n4. **Cleanup:** Call `rSub.remove()` and `tSub.remove()` on unmount.",
      "studyGuide": {
        "concept": "Your backend server cannot open a direct socket to millions of sleeping phones. Instead, each physical device registers with Apple APNs or Google FCM via Expo to obtain a unique address (`ExponentPushToken[...]`), sends that token to your server, and Expo's Push Service delivers payloads through APNs/FCM so the OS wakes the device reliably.",
        "memoryTrick": "Push 4-step pipeline: **Channel + Permission** → **Token (`getExpoPushTokenAsync`)** → **Backend POST** → **Listeners (`Received` + `ResponseReceived` + `.remove()`)**.",
        "relatedQuestions": [
          "Q: What is the difference between `addNotificationReceivedListener` and `addNotificationResponseReceivedListener`? — `Received` fires when a notification arrives in the foreground; `ResponseReceived` fires when the user taps the notification.",
          "Q: Why does `getExpoPushTokenAsync()` require a `projectId` in modern EAS projects? — Expo's push infrastructure maps tokens to your specific EAS project credentials for FCM/APNs routing.",
          "Q: Why should you test push notifications on a physical device? — iOS Simulators cannot generate valid APNs push tokens."
        ]
      }
    },
    {
      "id": "rn-6m-12",
      "number": 12,
      "marks": 6,
      "topic": "React Native Apps & APIs",
      "question": "Write a React Native program that allows a user to select an image from the device gallery using Expo ImagePicker and display the selected image on the screen.\n\n**Requirements:**\n- Request media library permissions where required.\n- Open the device gallery when the user presses a button.\n- Allow the user to select an image.\n- Store the selected image URI using `useState`.\n- Display the selected image on the screen.",
      "answer": "### Selecting & Displaying a Gallery Image (`expo-image-picker`)\n\n```text\nPress Button ──► requestMediaLibraryPermissionsAsync() ──► launchImageLibraryAsync() ──► !result.canceled ──► <Image />\n```\n\n### Complete React Native Implementation\n```tsx\nimport { useState } from \"react\";\nimport { View, Button, Image, Alert, StyleSheet } from \"react-native\";\nimport * as ImagePicker from \"expo-image-picker\";\n\nexport default function GalleryPickerScreen() {\n  const [imageUri, setImageUri] = useState<string | null>(null);\n\n  async function pickImage() {\n    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();\n    if (status !== \"granted\") {\n      Alert.alert(\"Permission Denied\", \"Photo gallery access is required.\");\n      return;\n    }\n\n    const result = await ImagePicker.launchImageLibraryAsync({\n      mediaTypes: [\"images\"],\n      allowsEditing: true,\n      aspect: [1, 1],\n      quality: 0.9,\n    });\n\n    if (!result.canceled && result.assets.length > 0) {\n      setImageUri(result.assets[0].uri);\n    }\n  }\n\n  return (\n    <View style={styles.container}>\n      <Button title=\"Pick Image from Gallery\" onPress={pickImage} />\n      {imageUri && <Image source={{ uri: imageUri }} style={styles.image} />}\n    </View>\n  );\n}\n\nconst styles = StyleSheet.create({\n  container: { flex: 1, justifyContent: \"center\", alignItems: \"center\", gap: 16 },\n  image: { width: 240, height: 240, borderRadius: 12 },\n});\n```\n\n### Key Props & API Details\n- **`mediaTypes: [\"images\"]`:** Restricts picker to photos (accepts `\"videos\"` too).\n- **`result.canceled` & `result.assets[0].uri`:** Safely guards against users pressing Back without picking an image.\n- **Explicit `width`/`height`:** Required on `<Image source={{ uri }} />` so the selected photo renders visibly.",
      "studyGuide": {
        "concept": "`expo-image-picker` hands off photo selection to the phone's built-in system picker (Android Photo Picker / iOS PHPicker) and returns a temporary local `file://` URI inside `result.assets[0].uri`. Checking `if (!result.canceled)` is essential because tapping Cancel resolves the Promise normally with `canceled: true` instead of throwing an error.",
        "memoryTrick": "ImagePicker flow: **Request media permission** → **`launchImageLibraryAsync`** → **`if (!result.canceled) setImageUri(result.assets[0].uri)`**.",
        "relatedQuestions": [
          "Q: How do you let a user take a new photo directly with `expo-image-picker` instead of opening the gallery? — Request `requestCameraPermissionsAsync()` and call `ImagePicker.launchCameraAsync()`.",
          "Q: How do you allow selecting multiple images at once? — Pass `allowsMultipleSelection: true` and iterate over the `result.assets` array.",
          "Q: Why must `<Image source={{ uri: imageUri }} />` always include explicit `width` and `height` styles? — React Native cannot determine dimensions of dynamic URI images before layout, so it defaults to `0×0` without explicit sizing."
        ]
      }
    },
    {
      "id": "rn-6m-13",
      "number": 13,
      "marks": 6,
      "topic": "React Native Apps & APIs",
      "question": "Explain how to implement device contacts in React Native using Expo Contacts. Describe how to fetch contacts, display them using `FlatList`, and handle the required permissions.",
      "answer": "### Device Contacts with `expo-contacts` & `FlatList`\n\n```text\nuseEffect ──► requestPermissionsAsync() ──► getContactsAsync({ fields }) ──► <FlatList />\n                       │\n                    Denied ──► Render Error Message\n```\n\n```tsx\nimport { useEffect, useState } from \"react\";\nimport { View, Text, FlatList, StyleSheet } from \"react-native\";\nimport * as Contacts from \"expo-contacts\";\n\nexport default function ContactsScreen() {\n  const [contacts, setContacts] = useState<Contacts.Contact[]>([]);\n  const [error, setError] = useState(\"\");\n\n  useEffect(() => {\n    async function load() {\n      const { status } = await Contacts.requestPermissionsAsync();\n      if (status !== \"granted\") {\n        setError(\"Contacts permission denied.\");\n        return;\n      }\n      const { data } = await Contacts.getContactsAsync({\n        fields: [Contacts.Fields.Name, Contacts.Fields.PhoneNumbers],\n      });\n      setContacts(data);\n    }\n    load();\n  }, []);\n\n  if (error) return <Text style={styles.msg}>{error}</Text>;\n\n  return (\n    <FlatList\n      data={contacts}\n      keyExtractor={(item, i) => item.id ?? String(i)}\n      ListEmptyComponent={<Text style={styles.msg}>No contacts found.</Text>}\n      renderItem={({ item }) => (\n        <View style={styles.row}>\n          <Text style={styles.name}>{item.name || \"Unnamed\"}</Text>\n          <Text>{item.phoneNumbers?.[0]?.number ?? \"No phone\"}</Text>\n        </View>\n      )}\n    />\n  );\n}\n\nconst styles = StyleSheet.create({\n  msg: { padding: 20 },\n  row: { padding: 12, borderBottomWidth: 1, borderColor: \"#ddd\" },\n  name: { fontWeight: \"bold\" },\n});\n```\n\n- **Key Points:** Filter with `fields` for speed, handle denied permission + `ListEmptyComponent`, and lazily virtualize rows with `FlatList`.",
      "studyGuide": {
        "concept": "Real users often store 1,000+ phone contacts, so pairing `expo-contacts` with `FlatList` (never `ScrollView`) prevents frame drops and out-of-memory crashes. Defensive fallbacks like `item.id ?? String(index)`, `item.phoneNumbers?.[0]?.number`, and `ListEmptyComponent` keep the list crash-free on messy real-world phonebooks.",
        "memoryTrick": "Contacts + FlatList safety checklist: **`fields` filter** + **denied `error` UI** + **`ListEmptyComponent`** + **`phoneNumbers?.[0]?.number`**.",
        "relatedQuestions": [
          "Q: Why use `FlatList` instead of `ScrollView` when displaying device contacts? — Phonebooks often contain hundreds or thousands of entries; `FlatList` lazily renders only visible rows.",
          "Q: How do you sort fetched contacts alphabetically by first name? — Pass `sort: Contacts.SortTypes.FirstName` inside `getContactsAsync({ fields, sort })`.",
          "Q: What happens if a contact has an email address but no phone number? — `item.phoneNumbers` may be empty or undefined, so optional chaining (`?.`) safely falls back to `'No phone number'`."
        ]
      }
    },
    {
      "id": "rn-6m-14",
      "number": 14,
      "marks": 6,
      "topic": "React Native Apps & APIs",
      "question": "Write a React Native program using `expo-location` to fetch and display the device's current latitude and longitude.\n\n**Requirements:**\n- Request foreground location permissions.\n- Fetch the current location using `getCurrentPositionAsync()`.\n- Store latitude and longitude using `useState`.\n- Display both coordinates on the screen.\n- Display a suitable message if permission is denied.",
      "answer": "### Current Latitude & Longitude (`expo-location`)\n\n```text\nPress Button ──► requestForegroundPermissionsAsync() ──► getCurrentPositionAsync() ──► Display Coords\n                                    │\n                                 Denied ──► Display Permission Denied Message\n```\n\n```tsx\nimport { useState } from \"react\";\nimport { View, Text, Button } from \"react-native\";\nimport * as Location from \"expo-location\";\n\nexport default function CurrentLocationScreen() {\n  const [coords, setCoords] = useState<Location.LocationObjectCoords | null>(null);\n  const [statusMsg, setStatusMsg] = useState(\"\");\n\n  async function fetchLocation() {\n    try {\n      setStatusMsg(\"Requesting location...\");\n      const { status } = await Location.requestForegroundPermissionsAsync();\n      if (status !== \"granted\") {\n        setStatusMsg(\"Location permission was denied.\");\n        return;\n      }\n      const loc = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });\n      setCoords(loc.coords);\n      setStatusMsg(\"Location fetched.\");\n    } catch {\n      setStatusMsg(\"Unable to fetch location.\");\n    }\n  }\n\n  return (\n    <View style={{ flex: 1, justifyContent: \"center\", alignItems: \"center\", padding: 20, gap: 12 }}>\n      <Button title=\"Get Current Location\" onPress={fetchLocation} />\n      {statusMsg !== \"\" && <Text>{statusMsg}</Text>}\n      {coords && (\n        <View>\n          <Text>Latitude: {coords.latitude.toFixed(5)}</Text>\n          <Text>Longitude: {coords.longitude.toFixed(5)}</Text>\n        </View>\n      )}\n    </View>\n  );\n}\n```\n\n- **Key APIs:** `requestForegroundPermissionsAsync()` gets consent; `getCurrentPositionAsync()` populates `loc.coords`.",
      "studyGuide": {
        "concept": "Reading GPS takes asynchronous time and can fail if the user denies permission or disables Location Services at the OS level. Storing both `coords` and `statusMsg` in React state plus wrapping the call in `try/catch` gives the user clear loading, success, denied, and error feedback.",
        "memoryTrick": "GPS screen recipe: **2 states (`coords`, `statusMsg`)** → **Ask foreground permission** → **`getCurrentPositionAsync`** → **Read `location.coords.latitude` / `longitude`**.",
        "relatedQuestions": [
          "Q: How would you turn the fetched `coords` into a readable city name? — Pass `{ latitude: coords.latitude, longitude: coords.longitude }` into `Location.reverseGeocodeAsync()`.",
          "Q: Why wrap `getCurrentPositionAsync()` in a `try/catch` block? — Even when permission is granted, the call rejects if device GPS/location services are turned off.",
          "Q: Which method would replace `getCurrentPositionAsync()` for live continuous movement tracking? — `Location.watchPositionAsync(options, callback)`."
        ]
      }
    }
  ],
  "samplePapers": [
    {
      "id": "rn-sp-1",
      "title": "React Native Sample Paper 1",
      "totalMarks": 60,
      "subtitle": "Full 60-Mark React Native & Expo Sample Paper with Solutions",
      "instructions": [
        "Attempt all questions.",
        "Q.1 carries 12 MCQs (1 mark each).",
        "Q.2–Q.5 carry 12 marks each (3 + 3 + 6 marks) with internal OR choices."
      ],
      "sections": [
        {
          "title": "Q.1 Multiple Choice Questions (MCQs) — 12 Marks",
          "mcqs": [
            {
              "id": "rn-sp-1-q1-1",
              "number": 1,
              "question": "Which React Native component is used to display multiline text input?",
              "options": [
                {
                  "label": "A",
                  "text": "Text"
                },
                {
                  "label": "B",
                  "text": "Button"
                },
                {
                  "label": "C",
                  "text": "TextInput"
                },
                {
                  "label": "D",
                  "text": "Image"
                }
              ],
              "correctIndex": 2,
              "explanation": "TextInput accepts single-line input by default and switches to a multi-line text area when multiline={true} is set.",
              "memoryTip": "RN has no <textarea> — use <TextInput multiline /> for multi-line text."
            },
            {
              "id": "rn-sp-1-q1-2",
              "number": 2,
              "question": "Which method is used to trigger biometric authentication?",
              "options": [
                {
                  "label": "A",
                  "text": "loginAsync()"
                },
                {
                  "label": "B",
                  "text": "authenticateAsync()"
                },
                {
                  "label": "C",
                  "text": "verifyUser()"
                },
                {
                  "label": "D",
                  "text": "biometricLogin()"
                }
              ],
              "correctIndex": 1,
              "explanation": "LocalAuthentication.authenticateAsync() launches the native fingerprint, Face ID, or passcode verification prompt.",
              "memoryTip": "Biometric 3-step chain: hasHardwareAsync → isEnrolledAsync → authenticateAsync."
            },
            {
              "id": "rn-sp-1-q1-3",
              "number": 3,
              "question": "Which Expo package is used to check the device's network connection state?",
              "options": [
                {
                  "label": "A",
                  "text": "expo-device"
                },
                {
                  "label": "B",
                  "text": "expo-network"
                },
                {
                  "label": "C",
                  "text": "expo-location"
                },
                {
                  "label": "D",
                  "text": "expo-internet"
                }
              ],
              "correctIndex": 1,
              "explanation": "expo-network inspects device connectivity (isConnected, isInternetReachable, type), local IP address, and airplane mode.",
              "memoryTip": "Network checks in Expo = expo-network (getNetworkStateAsync, getIpAddressAsync, useNetworkState)."
            },
            {
              "id": "rn-sp-1-q1-4",
              "number": 4,
              "question": "Which prop of Pressable is used to handle a long press?",
              "options": [
                {
                  "label": "A",
                  "text": "onHold"
                },
                {
                  "label": "B",
                  "text": "onLongPress"
                },
                {
                  "label": "C",
                  "text": "onDelay"
                },
                {
                  "label": "D",
                  "text": "onPressLong"
                }
              ],
              "correctIndex": 1,
              "explanation": "onLongPress fires when the user holds down a Pressable beyond delayLongPress (default 500 ms).",
              "memoryTip": "Tap = onPress; hold = onLongPress; finger down/up = onPressIn / onPressOut."
            },
            {
              "id": "rn-sp-1-q1-5",
              "number": 5,
              "question": "Which method is used to save data in AsyncStorage?",
              "options": [
                {
                  "label": "A",
                  "text": "setItem()"
                },
                {
                  "label": "B",
                  "text": "saveData()"
                },
                {
                  "label": "C",
                  "text": "storeItem()"
                },
                {
                  "label": "D",
                  "text": "insertItem()"
                }
              ],
              "correctIndex": 0,
              "explanation": "AsyncStorage.setItem(key, value) asynchronously persists a string value under the given key on the device.",
              "memoryTip": "Save = setItem(k, v); Read = getItem(k); Delete = removeItem(k)."
            },
            {
              "id": "rn-sp-1-q1-6",
              "number": 6,
              "question": "Which Expo package is used to access the device's current location?",
              "options": [
                {
                  "label": "A",
                  "text": "expo-camera"
                },
                {
                  "label": "B",
                  "text": "expo-location"
                },
                {
                  "label": "C",
                  "text": "expo-device"
                },
                {
                  "label": "D",
                  "text": "expo-network"
                }
              ],
              "correctIndex": 1,
              "explanation": "expo-location provides GPS coordinate lookup, live location tracking, geofencing, and geocoding/reverse geocoding.",
              "memoryTip": "GPS + geocoding = expo-location (first call requestForegroundPermissionsAsync())."
            },
            {
              "id": "rn-sp-1-q1-7",
              "number": 7,
              "question": "What is the purpose of `router.replace()` after a successful login?",
              "options": [
                {
                  "label": "A",
                  "text": "To create another login screen"
                },
                {
                  "label": "B",
                  "text": "To replace the current login route with the home route"
                },
                {
                  "label": "C",
                  "text": "To close the application"
                },
                {
                  "label": "D",
                  "text": "To restart the navigation stack"
                }
              ],
              "correctIndex": 1,
              "explanation": "router.replace() swaps the login screen with the home screen so pressing Back cannot navigate back into the login form.",
              "memoryTip": "Login → Home = router.replace() (no Back); List → Details = router.push() (keeps Back)."
            },
            {
              "id": "rn-sp-1-q1-8",
              "number": 8,
              "question": "Which component is used to create bottom tab navigation in Expo Router?",
              "options": [
                {
                  "label": "A",
                  "text": "BottomNavigation"
                },
                {
                  "label": "B",
                  "text": "Tabs"
                },
                {
                  "label": "C",
                  "text": "TabBar"
                },
                {
                  "label": "D",
                  "text": "NavigationTabs"
                }
              ],
              "correctIndex": 1,
              "explanation": "<Tabs> from 'expo-router' renders a bottom tab bar navigator with child <Tabs.Screen> definitions.",
              "memoryTip": "Three Expo Router navigators: Stack ('expo-router'), Tabs ('expo-router'), Drawer ('expo-router/drawer')."
            },
            {
              "id": "rn-sp-1-q1-9",
              "number": 9,
              "question": "Which method is used to retrieve contacts from a device?",
              "options": [
                {
                  "label": "A",
                  "text": "getContactsAsync()"
                },
                {
                  "label": "B",
                  "text": "fetchContacts()"
                },
                {
                  "label": "C",
                  "text": "getAllContacts()"
                },
                {
                  "label": "D",
                  "text": "readContacts()"
                }
              ],
              "correctIndex": 0,
              "explanation": "Contacts.getContactsAsync({ fields }) fetches the device's address book entries after Contacts.requestPermissionsAsync() is granted.",
              "memoryTip": "Contacts pattern: requestPermissionsAsync() → getContactsAsync({ fields })."
            },
            {
              "id": "rn-sp-1-q1-10",
              "number": 10,
              "question": "Which Expo package is used to work with files and directories?",
              "options": [
                {
                  "label": "A",
                  "text": "expo-file-system"
                },
                {
                  "label": "B",
                  "text": "expo-storage"
                },
                {
                  "label": "C",
                  "text": "expo-files"
                },
                {
                  "label": "D",
                  "text": "expo-document"
                }
              ],
              "correctIndex": 0,
              "explanation": "expo-file-system provides local file and directory creation, reading, writing, deletion, and downloads via File, Directory, and Paths.",
              "memoryTip": "Files & folders on device = expo-file-system; small key-value pairs = AsyncStorage."
            },
            {
              "id": "rn-sp-1-q1-11",
              "number": 11,
              "question": "Which component is used to display a live camera preview?",
              "options": [
                {
                  "label": "A",
                  "text": "Camera"
                },
                {
                  "label": "B",
                  "text": "CameraView"
                },
                {
                  "label": "C",
                  "text": "CameraPreview"
                },
                {
                  "label": "D",
                  "text": "ImageCamera"
                }
              ],
              "correctIndex": 1,
              "explanation": "<CameraView> from expo-camera renders the live native camera preview (replacing the deprecated <Camera> component in modern Expo).",
              "memoryTip": "Modern expo-camera component = <CameraView> (not legacy <Camera>)."
            },
            {
              "id": "rn-sp-1-q1-12",
              "number": 12,
              "question": "What does `reverseGeocodeAsync()` do?",
              "options": [
                {
                  "label": "A",
                  "text": "Converts an address into coordinates"
                },
                {
                  "label": "B",
                  "text": "Converts coordinates into address information"
                },
                {
                  "label": "C",
                  "text": "Tracks device movement"
                },
                {
                  "label": "D",
                  "text": "Calculates internet speed"
                }
              ],
              "correctIndex": 1,
              "explanation": "Location.reverseGeocodeAsync({ latitude, longitude }) converts GPS coordinates into an array of human-readable address objects.",
              "memoryTip": "Geocode = Address → Lat/Lng; Reverse Geocode = Lat/Lng → Address."
            }
          ]
        },
        {
          "title": "Q.2 — [12]",
          "questions": [
            {
              "id": "rn-sp-1-Q.2-a",
              "label": "Q.2 (a)",
              "marks": 3,
              "question": "Differentiate between ScrollView and FlatList in React Native.\nWrite at least three differences.",
              "answer": "Both `ScrollView` and `FlatList` enable vertical or horizontal scrolling in React Native, but they differ sharply in memory usage and rendering strategy:\n\n| Feature | `ScrollView` | `FlatList` |\n|---|---|---|\n| **Rendering** | Mounts **all child views immediately** at once | **Virtualized (lazy)** — renders only items near the viewport |\n| **Memory & Speed** | High memory and lag on long lists | Constant low memory and smooth FPS on large datasets |\n| **Data API** | Direct JSX children (`<ScrollView>{items}</ScrollView>`) | Prop-driven (`data`, `renderItem`, `keyExtractor`) |\n| **Best Use Case** | Short fixed screens, settings, or forms | Dynamic, paginated, or large lists (feeds, contacts) |",
              "isOrOption": false,
              "studyGuide": {
                "concept": "In React Native, every JSX element maps to an actual native view object (`UIView` on iOS, `android.view.View` on Android), which costs real RAM. `ScrollView` allocates native views for every single item upfront, whereas `FlatList` (built on `VirtualizedList`) mounts only a small window around the visible screen and unmounts far-away rows.",
                "memoryTrick": "**ScrollView = Small & Static** (mounts everything); **FlatList = Fast & Full-scale** (`data` + `renderItem` + `keyExtractor`).",
                "relatedQuestions": [
                  "Q: When should you choose `SectionList` over `FlatList`? — Use `SectionList` when large lists need grouped sections with sticky headers (e.g., A–Z contacts).",
                  "Q: Why must you avoid nesting a `FlatList` inside a vertical `ScrollView`? — Both scroll in the same direction, breaking `FlatList` virtualization and triggering a React Native warning.",
                  "Q: How do you render a 2-column grid in `FlatList`? — Pass `numColumns={2}` to `FlatList`."
                ]
              }
            },
            {
              "id": "rn-sp-1-Q.2-b",
              "label": "Q.2 (b)",
              "marks": 3,
              "question": "What is the purpose of the `keyExtractor` prop in FlatList?\nExplain with a suitable example.",
              "answer": "The **`keyExtractor`** prop tells `FlatList` how to extract a **unique string key** for every item in the `data` array so React's reconciliation engine can track insertions, updates, and removals efficiently without re-rendering unchanged rows.\n\n```tsx\n<FlatList\n  data={users}\n  keyExtractor={(item) => String(item.id)}\n  renderItem={({ item }) => <Text>{item.name}</Text>}\n/>\n```\n\n- Always return a stable unique **string** (e.g., `item.id`); avoid array indices when list order can change.",
              "isOrOption": false,
              "studyGuide": {
                "concept": "Because `FlatList` constantly recycles native rows as you scroll, React needs a persistent identity badge (`key`) for every record. If you omit `keyExtractor` and items lack a `.key` or `.id` property, React falls back to array index—causing glitches like wrong checkbox state or flickering images whenever items are filtered or reordered.",
                "memoryTrick": "`keyExtractor={(item) => String(item.id)}` — **Unique + Stable + String** (never use index for dynamic lists).",
                "relatedQuestions": [
                  "Q: What happens if `item.id` is a number (e.g., `101`) instead of a string? — `keyExtractor` requires a string return value, so convert it using `String(item.id)` or `item.id.toString()`.",
                  "Q: Which default properties does `FlatList` look for if `keyExtractor` is omitted? — It checks `item.key` first, then `item.id`, and finally falls back to the array index.",
                  "Q: Name the three mandatory/core props used with almost every `FlatList`. — `data`, `renderItem`, and `keyExtractor`."
                ]
              }
            },
            {
              "id": "rn-sp-1-Q.2-c",
              "label": "Q.2 (c)",
              "marks": 6,
              "question": "Explain how to implement Contacts functionality in React Native using Expo Contacts.\nDescribe permission handling and explain any four commonly used contact properties or methods.",
              "answer": "### Implementing Contacts with `expo-contacts`\n\n`expo-contacts` enables a React Native app to read, filter, and manage the device's address book safely after obtaining user consent.\n\n```text\nrequestPermissionsAsync() ──► status === \"granted\"? ──(Yes)──► getContactsAsync({ fields }) ──► Render UI\n                                      │\n                                    (No) ──► Display \"Permission Denied\" fallback\n```\n\n### 1. Requesting Contact Permissions & Fetching Data\n```ts\nimport * as Contacts from \"expo-contacts\";\n\nconst { status } = await Contacts.requestPermissionsAsync();\nif (status === \"granted\") {\n  const { data } = await Contacts.getContactsAsync({\n    fields: [Contacts.Fields.Name, Contacts.Fields.PhoneNumbers, Contacts.Fields.Emails],\n  });\n}\n```\n- Passing `fields` restricts the native query to required properties only, improving speed and reducing memory usage.\n- To open the native OS add/edit screen, use `Contacts.presentFormAsync()`.\n\n### 2. Four Important Contact Properties\n1. **`id`:** Unique identifier string for each contact (used in `FlatList`'s `keyExtractor`).\n2. **`name`:** Full display name of the person (e.g., `\"Aarav Patel\"`).\n3. **`phoneNumbers`:** Array of phone objects (`contact.phoneNumbers?.[0]?.number`), because a contact may store mobile, home, and work numbers.\n4. **`emails`:** Array of email objects (`contact.emails?.[0]?.email`), alongside optional properties such as `image` and `birthday`.\n\n### Practical Use Cases\nUsed in messaging apps, invite-a-friend screens, UPI/payment recipient pickers, and CRM dialers.",
              "isOrOption": false,
              "studyGuide": {
                "concept": "Address books on iOS and Android are heavily guarded personal databases. `expo-contacts` queries the native Contacts framework asynchronously and returns rich objects where multi-valued fields like `phoneNumbers` and `emails` are arrays—so always use optional chaining (`contact.phoneNumbers?.[0]?.number`) to avoid crashes when a contact has no phone number.",
                "memoryTrick": "Contacts 3-step: **Request** (`requestPermissionsAsync`) → **Query with `fields`** (`getContactsAsync`) → **Safe-read arrays** (`phoneNumbers?.[0]?.number`).",
                "relatedQuestions": [
                  "Q: Why is passing the `fields` array to `getContactsAsync()` a best practice? — It tells Android/iOS to fetch only needed columns instead of loading heavy photos and notes for thousands of contacts.",
                  "Q: Which `expo-contacts` method opens the phone's native add/edit contact UI? — `Contacts.presentFormAsync()`.",
                  "Q: How should you write `keyExtractor` for contacts in TypeScript? — Use `keyExtractor={(item, i) => item.id ?? String(i)}` because `item.id` can be optional in `Contacts.Contact`."
                ]
              }
            }
          ]
        },
        {
          "title": "Q.3 — [12]",
          "questions": [
            {
              "id": "rn-sp-1-Q.3-a",
              "label": "Q.3 (a)",
              "marks": 3,
              "question": "What is AsyncStorage in React Native?\nWrite any three commonly used methods of AsyncStorage.",
              "answer": "**AsyncStorage** (`@react-native-async-storage/async-storage`) is an asynchronous, unencrypted, persistent **key-value storage** API for saving small string data locally on the device (such as preferences, themes, or cached flags).\n\n**Three Commonly Used Methods:**\n1. **`AsyncStorage.setItem(key, value)`:** Stores a string value under a key (use `JSON.stringify()` for objects).\n2. **`AsyncStorage.getItem(key)`:** Retrieves the saved string for a key, returning `null` if absent.\n3. **`AsyncStorage.removeItem(key)`:** Deletes the stored key-value entry from local storage.",
              "isOrOption": false,
              "studyGuide": {
                "concept": "AsyncStorage is React Native's mobile counterpart to the browser's `localStorage`, backed by SQLite/RocksDB on Android and serialized files on iOS. Because disk I/O must never freeze the 60fps UI thread, every AsyncStorage operation returns a Promise—and since it is unencrypted, sensitive secrets like auth tokens belong in `expo-secure-store` instead.",
                "memoryTrick": "**AsyncStorage = Async `localStorage`** (Strings only! Objects need `JSON.stringify` on `setItem` and `JSON.parse` on `getItem`).",
                "relatedQuestions": [
                  "Q: How do you store a JavaScript object like `{ name: 'Aarav', age: 20 }` in AsyncStorage? — Serialize with `await AsyncStorage.setItem('user', JSON.stringify(obj))` and parse back with `JSON.parse()`.",
                  "Q: Why should passwords or JWT tokens NOT be stored in AsyncStorage? — AsyncStorage stores plain unencrypted text; use `expo-secure-store` (Keychain/Keystore) for secrets.",
                  "Q: What does `AsyncStorage.getItem('missingKey')` return? — It resolves to `null` (not `undefined`)."
                ]
              }
            },
            {
              "id": "rn-sp-1-Q.3-b",
              "label": "Q.3 (b)",
              "marks": 3,
              "question": "Explain the purpose of `KeyboardAvoidingView` in React Native.\nWhen is it useful in a mobile application?",
              "answer": "**`KeyboardAvoidingView`** (from `react-native`) is a layout container that automatically adjusts its height, position, or bottom padding whenever the device's virtual keyboard appears.\n\n```tsx\n<KeyboardAvoidingView\n  style={{ flex: 1 }}\n  behavior={Platform.OS === \"ios\" ? \"padding\" : \"height\"}\n>\n  <TextInput placeholder=\"Type a message...\" />\n</KeyboardAvoidingView>\n```\n\n**When It Is Useful:**\n- On **Login, Signup, Checkout, and Chat screens** where bottom `TextInput` fields or Submit buttons would otherwise be covered by the on-screen keyboard.",
              "isOrOption": false,
              "studyGuide": {
                "concept": "Unlike desktop browsers that have physical keyboards outside the screen, mobile keyboards slide over the bottom 40% of the glass viewport. Android sometimes resizes the window automatically (`adjustResize`), while iOS does not—so `KeyboardAvoidingView` listens to native keyboard frame events and shifts your inputs smoothly above the keyboard.",
                "memoryTrick": "Always pair `KeyboardAvoidingView` with **`behavior={Platform.OS === 'ios' ? 'padding' : 'height'}`**.",
                "relatedQuestions": [
                  "Q: What are the three valid values for the `behavior` prop on `KeyboardAvoidingView`? — `'height'`, `'position'`, and `'padding'`.",
                  "Q: Which prop offsets `KeyboardAvoidingView` when a Stack navigation header is visible? — `keyboardVerticalOffset` (e.g., `keyboardVerticalOffset={80}`).",
                  "Q: Which React Native API programmatically hides the keyboard when tapping outside an input? — `Keyboard.dismiss()`."
                ]
              }
            },
            {
              "id": "rn-sp-1-Q.3-c",
              "label": "Q.3 (c)",
              "marks": 6,
              "question": "Explain navigation in React Native.\nDescribe Stack Navigation, Tab Navigation, and Drawer Navigation with their differences.",
              "answer": "### Navigation in React Native (Expo Router)\n\nNavigation coordinates screen transitions, history, and shared UI chrome inside Expo Router `_layout.tsx` files.\n\n### 1. Stack Navigation (`<Stack />`)\n- Works like a **LIFO card stack**: `router.push()` stacks a new screen; `router.back()` pops it off with an automatic header and Back arrow. Best for drill-down flows (List → Details).\n\n### 2. Tab Navigation (`<Tabs />`)\n- Displays a persistent **bottom tab bar** for switching directly between 3–5 core sections (Home, Search, Profile) while preserving each tab's state.\n\n### 3. Drawer Navigation (`<Drawer />`)\n- Provides a **slide-out side menu** (swipe or hamburger icon), ideal for 6+ categories, filters, or settings (e.g., Gmail).\n\n```text\nSTACK (Push / Pop)        TABS (Bottom Bar)            DRAWER (Side Menu)\n[ Details ]               ┌───────────────────┐        ┌────────┬──────────┐\n    ▲                     │   Active Screen   │        │ Menu   │  Screen  │\n[ Home    ]               ├────┬──────┬───────┤        │ • Home │          │\n                          │Home│Search│Profile│        │ • Sett │          │\n                          └────┴──────┴───────┘        └────────┴──────────┘\n```\n\n### Comparison Table\n\n| Feature | Stack Navigation | Tab Navigation | Drawer Navigation |\n|---|---|---|---|\n| **UI Pattern** | Top header + Back arrow | Persistent bottom bar | Slide-out side panel |\n| **Expo Router Import** | `expo-router` (`Stack`) | `expo-router` (`Tabs`) | `expo-router/drawer` (`Drawer`) |\n| **History Model** | Push / Pop linear stack | Independent parallel tabs | Direct route switching |\n| **Best Use Case** | Step-by-step & details | Core 3–5 app sections | Multi-category menus |",
              "isOrOption": false,
              "studyGuide": {
                "concept": "Mobile apps don't have a browser address bar or full-page reloads—instead, native navigators keep previous screens mounted in memory so back-swipe gestures and tab switches feel instant. In real production apps, you almost always nest them: a root `<Stack>` wraps an `app/(tabs)/_layout.tsx` `<Tabs>` group so detail modals can slide cleanly over the tab bar.",
                "memoryTrick": "**Stack** = vertical cards (`push`/`back`), **Tabs** = bottom bar (`3–5` main areas), **Drawer** = side slide-out (`expo-router/drawer`).",
                "relatedQuestions": [
                  "Q: Can Stack and Tab navigation be combined in the same Expo Router app? — Yes, by nesting `app/(tabs)/_layout.tsx` (`<Tabs>`) inside root `app/_layout.tsx` (`<Stack>`).",
                  "Q: Why does `Drawer` have a separate import path `'expo-router/drawer'`? — Because it relies on optional native dependencies (`react-native-gesture-handler` and `react-native-reanimated`).",
                  "Q: How do you hide a screen inside `(tabs)` from showing a bottom tab icon? — Set `options={{ href: null }}` on that `<Tabs.Screen>`."
                ]
              }
            },
            {
              "id": "rn-sp-1-Q.3-c-or",
              "label": "Q.3 (c) [OR]",
              "marks": 6,
              "question": "Create a Local Notes Application using Expo File System.\n\n**Requirements:**\n- Allow the user to enter a note using a TextInput.\n- Save the note as a text file in the application's document directory.\n- Read and display the saved note on the screen.\n- Provide a button to delete the saved note.\n- Use React Native state to manage the note text and status messages.",
              "answer": "### Local Notes App (`expo-file-system`)\n\n```text\nTextInput ──► write() ──► Paths.document/note.txt ──► text() / delete()\n```\n\n```tsx\nimport { useState } from \"react\";\nimport { View, Text, TextInput, Button, StyleSheet } from \"react-native\";\nimport { File, Paths } from \"expo-file-system\";\n\nconst file = new File(Paths.document, \"note.txt\");\n\nexport default function LocalNotesApp() {\n  const [note, setNote] = useState(\"\");\n  const [saved, setSaved] = useState(\"\");\n  const [msg, setMsg] = useState(\"\");\n\n  function save() {\n    file.write(note);\n    setMsg(\"Saved!\");\n  }\n\n  async function read() {\n    if (!file.exists) {\n      setSaved(\"\");\n      return setMsg(\"No note found.\");\n    }\n    setSaved(await file.text());\n    setMsg(\"Loaded!\");\n  }\n\n  function remove() {\n    if (!file.exists) return setMsg(\"Nothing to delete.\");\n    file.delete();\n    setSaved(\"\");\n    setMsg(\"Deleted.\");\n  }\n\n  return (\n    <View style={s.box}>\n      <TextInput style={s.in} multiline placeholder=\"Write note...\" value={note} onChangeText={setNote} />\n      <View style={s.row}>\n        <Button title=\"Save\" onPress={save} />\n        <Button title=\"Read\" onPress={read} />\n        <Button title=\"Delete\" onPress={remove} />\n      </View>\n      {msg !== \"\" && <Text>{msg}</Text>}\n      {saved !== \"\" && <Text style={s.card}>Saved: {saved}</Text>}\n    </View>\n  );\n}\n\nconst s = StyleSheet.create({\n  box: { flex: 1, padding: 20, justifyContent: \"center\", gap: 10 },\n  in: { borderWidth: 1, borderColor: \"#ccc\", padding: 10, borderRadius: 6 },\n  row: { flexDirection: \"row\", justifyContent: \"space-around\" },\n  card: { padding: 10, backgroundColor: \"#f1f5f9\", borderRadius: 6 },\n});\n```\n\n- **Key APIs:** `Paths.document` persists notes; `file.exists` guards `text()` and `delete()`.",
              "isOrOption": true,
              "studyGuide": {
                "concept": "Creating `const noteFile = new File(Paths.document, 'my_note.txt')` constructs a lightweight handle to a path inside your app's permanent document folder—it doesn't touch disk until you call `write()`, `text()`, or `delete()`. Checking `noteFile.exists` before reading or deleting prevents runtime exceptions when the user clicks Read or Delete first.",
                "memoryTrick": "Notes File CRUD: **`new File(Paths.document, 'my_note.txt')`** → **`write()`** / **`exists`** / **`await text()`** / **`delete()`**.",
                "relatedQuestions": [
                  "Q: Why store `my_note.txt` in `Paths.document` instead of `Paths.cache`? — `Paths.cache` is temporary and can be wiped by the OS when storage is low, losing user notes.",
                  "Q: What happens if you call `noteFile.delete()` when `noteFile.exists` is `false`? — It can throw an error, so always guard with `if (!noteFile.exists) return;`.",
                  "Q: How could you share `noteFile.uri` to WhatsApp or Google Drive? — Pass `noteFile.uri` to `Sharing.shareAsync(noteFile.uri)` from `expo-sharing`."
                ]
              }
            }
          ]
        },
        {
          "title": "Q.4 — [12]",
          "questions": [
            {
              "id": "rn-sp-1-Q.4-a",
              "label": "Q.4 (a)",
              "marks": 3,
              "question": "Write the names of any three methods used to perform file operations\nin Expo File System.",
              "answer": "In the modern class-based **`expo-file-system`** API (using `File`, `Directory`, and `Paths`), three commonly used file operation methods are:\n\n1. **`file.write(content)`:** Creates or overwrites a `File` (inside `Paths.document` or `Paths.cache`) with text or binary data.\n2. **`await file.text()`:** Asynchronously reads and returns the entire contents of a `File` as a UTF-8 string.\n3. **`file.delete()`** *(or `await File.downloadFileAsync(url, destination)`)*: Deletes the file from local storage (or downloads a remote URL directly into a local directory).",
              "isOrOption": false,
              "studyGuide": {
                "concept": "React Native apps cannot use Node's `fs` module because JS runs on Hermes/JSC inside an isolated mobile sandbox. The modern `expo-file-system` API replaces raw string paths with typed `File` and `Directory` objects anchored at `Paths.document` (persistent) or `Paths.cache` (temporary), delegating disk I/O directly to native Swift/Kotlin code.",
                "memoryTrick": "**Create object → Act on it**: `new File(Paths.document, 'a.txt')` → `write()` / `await text()` / `delete()` (and check `file.exists`).",
                "relatedQuestions": [
                  "Q: How do you check whether a file exists before reading or deleting it? — Read the synchronous boolean property `file.exists`.",
                  "Q: What is the difference between `Paths.document` and `Paths.cache`? — `Paths.document` persists user files permanently; `Paths.cache` holds temporary data the OS can evict when low on space.",
                  "Q: Which class handles folders in modern `expo-file-system`? — The `Directory` class (e.g., `dir.create()`, `dir.list()`, `dir.delete()`)."
                ]
              }
            },
            {
              "id": "rn-sp-1-Q.4-b",
              "label": "Q.4 (b)",
              "marks": 3,
              "question": "What is the difference between Stack Navigation and Tab Navigation?\nWrite at least three points.",
              "answer": "Stack Navigation and Tab Navigation organize app screens in two distinct patterns inside Expo Router:\n\n| Feature | Stack Navigation (`<Stack />`) | Tab Navigation (`<Tabs />`) |\n|---|---|---|\n| **Navigation Model** | Hierarchical LIFO card stack (`push` / `back`) | Flat parallel top-level sections |\n| **UI Chrome** | Top header bar with automatic Back arrow | Persistent bottom tab bar with icons/labels |\n| **State & History** | Pops screen state on back; tracks linear history | Keeps each tab's state alive while switching |\n| **Best Use Case** | Drill-down flows (List → Item Details → Checkout) | Main app areas (Home, Search, Orders, Profile) |",
              "isOrOption": false,
              "studyGuide": {
                "concept": "Think of Stack Navigation as drilling deeper down a tree (clicking a product card opens its detail page, and pressing Back pops it away) and Tab Navigation as switching parallel workspaces at the root of the app. In Expo Router, both come from `'expo-router'` and are frequently nested—Root `<Stack>` wrapping `(tabs)/_layout.tsx`.",
                "memoryTrick": "**Stack = Drill Down + Back Arrow** (`push`/`back`); **Tabs = Side-by-Side Bottom Bar** (`tabBarIcon`/`tabBarLabel`).",
                "relatedQuestions": [
                  "Q: Where is a Tabs layout typically placed in Expo Router? — Inside `app/(tabs)/_layout.tsx` so `(tabs)` doesn't clutter the URL.",
                  "Q: How do you hide the Stack header on a specific screen? — Pass `options={{ headerShown: false }}` on `<Stack.Screen>`.",
                  "Q: How do you display an unread counter on a bottom tab icon? — Set `options={{ tabBarBadge: 3 }}` on `<Tabs.Screen>`."
                ]
              }
            },
            {
              "id": "rn-sp-1-Q.4-c",
              "label": "Q.4 (c)",
              "marks": 6,
              "question": "Explain how to implement local notifications in React Native using Expo Notifications.\nDescribe permission handling, notification scheduling, and the purpose of a notification handler.",
              "answer": "### Local Notifications with `expo-notifications`\n\n**Local Notifications** are scheduled and triggered directly on the device without a remote backend or internet connection.\n\n```text\nsetNotificationHandler() ──► Channel + requestPermissionsAsync() ──► scheduleNotificationAsync()\n```\n\n### 1. Permission Handling & Android Channel\nAndroid 8+ requires a channel, and both OSs require runtime user consent:\n```ts\nimport { Platform } from \"react-native\";\nimport * as Notifications from \"expo-notifications\";\n\nif (Platform.OS === \"android\") {\n  await Notifications.setNotificationChannelAsync(\"reminders\", {\n    name: \"Reminders\",\n    importance: Notifications.AndroidImportance.DEFAULT,\n  });\n}\nconst { status } = await Notifications.requestPermissionsAsync();\nif (status !== \"granted\") return;\n```\n\n### 2. Purpose of the Notification Handler\nBy default, notifications arriving while the app is in the **foreground** are hidden silently. `setNotificationHandler` enables foreground banners and sound:\n```ts\nNotifications.setNotificationHandler({\n  handleNotification: async () => ({\n    shouldShowBanner: true,\n    shouldShowList: true,\n    shouldPlaySound: true,\n    shouldSetBadge: false,\n  }),\n});\n```\n\n### 3. Scheduling a Notification\n```ts\nconst id = await Notifications.scheduleNotificationAsync({\n  content: { title: \"Study Reminder\", body: \"Revise React Native hooks!\" },\n  trigger: { type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL, seconds: 10 },\n});\n```\nSupports `TIME_INTERVAL`, `DAILY`, and `DATE` triggers; cancel via `cancelScheduledNotificationAsync(id)`.",
              "isOrOption": false,
              "studyGuide": {
                "concept": "Students often wonder why a scheduled local notification doesn't pop up while they are actively staring at their app during testing. By OS design, foreground alerts stay silent unless you explicitly configure `Notifications.setNotificationHandler()`—once configured, `scheduleNotificationAsync()` works both in foreground and offline in the background.",
                "memoryTrick": "Local Notifications 3-step: **Handler** (foreground display) → **Permission (+ Android Channel)** → **Schedule** (`content` + `trigger`).",
                "relatedQuestions": [
                  "Q: What happens if you omit `setNotificationHandler()` when testing a 5-second local notification? — It won't show a visible banner while the app stays open in the foreground.",
                  "Q: Which method cancels a single scheduled notification vs all scheduled notifications? — `cancelScheduledNotificationAsync(id)` vs `cancelAllScheduledNotificationsAsync()`.",
                  "Q: How does a local notification differ from a push notification? — Local notifications run offline on-device with no server; push notifications are sent remotely via a server and device push token."
                ]
              }
            },
            {
              "id": "rn-sp-1-Q.4-b-or",
              "label": "Q.4 (b) [OR]",
              "marks": 3,
              "question": "What is the purpose of `useRouter()` in Expo Router?\nWrite any three navigation methods available through the router object.",
              "answer": "**`useRouter()`** (from `expo-router`) is a React hook that returns the imperative `router` object, enabling programmatic navigation inside event handlers (such as button presses, form validation, or after an API response).\n\n```tsx\nconst router = useRouter();\n```\n\n**Three Commonly Used Router Methods:**\n1. **`router.push(\"/details\")`:** Pushes a new screen onto the stack while keeping the current screen in Back history.\n2. **`router.replace(\"/home\")`:** Replaces the current screen without adding history (ideal after login so Back cannot return to login).\n3. **`router.back()`:** Pops the current screen and returns to the previous route (guard with `router.canGoBack()`).",
              "isOrOption": true,
              "studyGuide": {
                "concept": "Expo Router gives you two ways to navigate: declarative `<Link href=\"/profile\">` for static taps, and imperative `useRouter()` when you need logic to run first (like verifying credentials or saving a form before moving screens). Remember `router.dismiss()` for closing modal routes too!",
                "memoryTrick": "`useRouter()` 4 verbs: **`push`** (add to stack), **`replace`** (swap—great for login), **`back`** (go back), **`dismiss`** (close modal).",
                "relatedQuestions": [
                  "Q: Why use `router.replace('/home')` instead of `router.push('/home')` after login? — `replace` removes the login screen from history so pressing Back doesn't send a logged-in user back to the login form.",
                  "Q: How do you pass dynamic parameters with `router.push()`? — Pass an object: `router.push({ pathname: '/users/[id]', params: { id: '42' } })`.",
                  "Q: How do you safely check whether there is a previous screen before calling `router.back()`? — Check `if (router.canGoBack()) router.back();`."
                ]
              }
            },
            {
              "id": "rn-sp-1-Q.4-c-or",
              "label": "Q.4 (c) [OR]",
              "marks": 6,
              "question": "Write a React Native program using Expo Notifications to schedule a notification after 10 seconds when the user presses a button.\n\n**Requirements:**\n- Request notification permissions from the user.\n- Schedule a notification with a suitable title and message.\n- Use `scheduleNotificationAsync()` to schedule the notification.\n- Use `useState` to manage the scheduling status.\n- Display a success message after the notification is scheduled.",
              "answer": "### 10-Second Delayed Notification (`expo-notifications`)\n\n```text\nPress Button ──► Channel + Permission ──► scheduleNotificationAsync(10s) ──► Update Status State\n```\n\n```tsx\nimport { useState } from \"react\";\nimport { View, Text, Button, Platform } from \"react-native\";\nimport * as Notifications from \"expo-notifications\";\n\nNotifications.setNotificationHandler({\n  handleNotification: async () => ({\n    shouldShowBanner: true,\n    shouldShowList: true,\n    shouldPlaySound: true,\n    shouldSetBadge: false,\n  }),\n});\n\nexport default function DelayedNotificationScreen() {\n  const [status, setStatus] = useState(\"\");\n\n  async function scheduleIn10Sec() {\n    if (Platform.OS === \"android\") {\n      await Notifications.setNotificationChannelAsync(\"default\", {\n        name: \"Default\",\n        importance: Notifications.AndroidImportance.DEFAULT,\n      });\n    }\n    const { status: perm } = await Notifications.requestPermissionsAsync();\n    if (perm !== \"granted\") {\n      setStatus(\"Permission denied.\");\n      return;\n    }\n\n    await Notifications.scheduleNotificationAsync({\n      content: { title: \"Reminder\", body: \"10 seconds have passed!\" },\n      trigger: {\n        type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,\n        seconds: 10,\n      },\n    });\n    setStatus(\"Notification scheduled for 10 seconds from now!\");\n  }\n\n  return (\n    <View style={{ flex: 1, justifyContent: \"center\", alignItems: \"center\", gap: 12 }}>\n      <Button title=\"Notify in 10s\" onPress={scheduleIn10Sec} />\n      {status !== \"\" && <Text>{status}</Text>}\n    </View>\n  );\n}\n```\n\n- **Key Details:** `TIME_INTERVAL` fires after `seconds: 10`; `setNotificationHandler` shows the banner even in foreground.",
              "isOrOption": true,
              "studyGuide": {
                "concept": "Scheduling a delayed notification hands a timer directly to the OS notification daemon via `SchedulableTriggerInputTypes.TIME_INTERVAL`. Even if the user immediately backgrounds the app after pressing the button, the alert still fires 10 seconds later—and `setNotificationHandler` ensures it also displays cleanly if the user stays in the app.",
                "memoryTrick": "10-sec trigger = **`type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL, seconds: 10`** (vs `DAILY` with `hour`/`minute`).",
                "relatedQuestions": [
                  "Q: How do you change this code to fire every day at 8:00 AM instead of after 10 seconds? — Replace `TIME_INTERVAL` with `type: Notifications.SchedulableTriggerInputTypes.DAILY, hour: 8, minute: 0`.",
                  "Q: Can you set `repeats: true` with `seconds: 10` on iOS? — No, iOS enforces a minimum 60-second interval for repeating `TIME_INTERVAL` triggers.",
                  "Q: What does `scheduleNotificationAsync()` resolve to? — A unique notification identifier string that can be passed to `cancelScheduledNotificationAsync(id)`."
                ]
              }
            }
          ]
        },
        {
          "title": "Q.5 — [12]",
          "questions": [
            {
              "id": "rn-sp-1-Q.5-a",
              "label": "Q.5 (a)",
              "marks": 3,
              "question": "What is the purpose of the `expo-sharing` package in React Native?\nWrite any two commonly used features or methods.",
              "answer": "**`expo-sharing`** is an Expo SDK package used to **share local files** (such as PDFs, saved images, exported CSVs, or audio clips stored on the device) with other installed apps like WhatsApp, Gmail, or Google Drive via the native OS share sheet.\n\n**Two Commonly Used Methods:**\n1. **`Sharing.isAvailableAsync()`:** Checks whether native file sharing is supported on the current platform/device (returns `Promise<boolean>`).\n2. **`Sharing.shareAsync(fileUri, options)`:** Opens the OS share sheet for the given local `file://` URI (accepts optional `mimeType` and `dialogTitle`).",
              "isOrOption": false,
              "studyGuide": {
                "concept": "React Native's built-in `Share` API only shares plain text and URLs, whereas `expo-sharing` hands an actual local file URI (for example, a file written or downloaded via `expo-file-system`) to Android's FileProvider / iOS's document share sheet. Note that `expo-sharing` only accepts local `file://` URIs—remote `https://` URLs must be downloaded locally first.",
                "memoryTrick": "**Local File URI → `expo-sharing`** (`isAvailableAsync` → `shareAsync(file.uri)`); **Text/URL → RN `Share.share()`**.",
                "relatedQuestions": [
                  "Q: Can you pass a remote `https://example.com/file.pdf` URL directly to `Sharing.shareAsync()`? — No, `expo-sharing` requires a local `file://` URI, so download it first with `File.downloadFileAsync()`.",
                  "Q: Why check `await Sharing.isAvailableAsync()` before calling `shareAsync()`? — Certain platforms (like web browsers) do not support native file sharing, so checking avoids crashes.",
                  "Q: How does `expo-sharing` pair with `expo-file-system`? — Create or download a file via `expo-file-system`, then pass `file.uri` into `Sharing.shareAsync(file.uri)`."
                ]
              }
            },
            {
              "id": "rn-sp-1-Q.5-b",
              "label": "Q.5 (b)",
              "marks": 3,
              "question": "Explain the purpose of `getNetworkStateAsync()` in Expo Network.\nName any two details that can be obtained from the returned network information.",
              "answer": "**`Network.getNetworkStateAsync()`** (from `expo-network`) asynchronously queries the OS networking stack and returns a `NetworkState` object describing the device's current connectivity without requiring runtime permissions.\n\n**Details Obtained from the Returned Object:**\n1. **`isConnected` (`boolean`):** Indicates whether the device is connected to a local network (Wi-Fi, cellular, etc.).\n2. **`isInternetReachable` (`boolean`):** Indicates whether actual internet traffic can reach external hosts (plus **`type`**, e.g., `WIFI`, `CELLULAR`, `NONE`).",
              "isOrOption": false,
              "studyGuide": {
                "concept": "Being connected to a Wi-Fi router does not guarantee internet access (think hotel captive portals or an unplugged modem). That's why `getNetworkStateAsync()` separates `isConnected` (link exists) from `isInternetReachable` (can reach the internet) and also tells you `type` so apps can pause heavy video downloads on `CELLULAR`.",
                "memoryTrick": "`getNetworkStateAsync()` returns the **3 network facts**: `isConnected`, `isInternetReachable`, and `type`.",
                "relatedQuestions": [
                  "Q: How can you get reactive updates instead of calling `getNetworkStateAsync()` once? — Use the `useNetworkState()` hook or `Network.addNetworkStateListener(cb)`.",
                  "Q: What value does `state.type` hold when the phone has no network connection? — `Network.NetworkStateType.NONE`.",
                  "Q: Which `expo-network` method fetches the device's local IP address? — `Network.getIpAddressAsync()`."
                ]
              }
            },
            {
              "id": "rn-sp-1-Q.5-c",
              "label": "Q.5 (c)",
              "marks": 6,
              "question": "Explain the Expo Camera package in React Native.\nDescribe camera permission handling, the purpose of `CameraView`, and any three commonly used camera properties or methods.",
              "answer": "### Implementing Camera with `expo-camera`\n\n```text\nuseCameraPermissions() ──► Granted? ──► <CameraView ref={cameraRef} facing={facing} flash={flash} />\n                                                    │\n                                    takePictureAsync() / recordAsync()\n```\n\n### 1. Purpose of `<CameraView>`\n`<CameraView>` is the core component in modern `expo-camera` (replacing the deprecated `<Camera>`) that embeds a live native camera preview directly inside your React Native layout and supports photo capture, video recording, and barcode scanning.\n\n### 2. Camera Permission Handling\nUse the `useCameraPermissions()` hook to inspect status and display the OS consent prompt:\n```tsx\nimport { Button } from \"react-native\";\nimport { CameraView, useCameraPermissions } from \"expo-camera\";\n\nconst [permission, requestPermission] = useCameraPermissions();\nif (!permission?.granted) {\n  return <Button title=\"Allow Camera\" onPress={requestPermission} />;\n}\n```\n\n### 3. Four Important `<CameraView>` Properties (and Capture Method)\n1. **`facing` (`\"back\"` | `\"front\"`):** Switches between rear and front-facing (selfie) cameras.\n2. **`flash` (`\"off\"` | `\"on\"` | `\"auto\"`):** Controls flash firing when capturing still photos.\n3. **`zoom` (`0` to `1`):** Controls digital zoom level (`0` = default wide view, `1` = maximum zoom).\n4. **`enableTorch` (`boolean`):** Turns the rear LED flashlight on or off continuously.\n\n- **Key Ref Method — `cameraRef.current?.takePictureAsync()`:** Captures a still image and returns `{ uri, width, height }` (while `recordAsync()` / `stopRecording()` record video).\n\n### Use Cases\nQR/barcode scanners, KYC document capture, social stories, and custom AR/filter cameras.",
              "isOrOption": false,
              "studyGuide": {
                "concept": "Unlike `<ImagePicker>` which hands control over to the OS's separate camera app, `<CameraView>` mounts a live native video feed right inside your React Native view hierarchy so you can overlay custom scan frames, flip buttons, and filters. Configuration state (`facing`, `flash`, `zoom`, `enableTorch`) is passed as props, while actions (`takePictureAsync`) are invoked via a `ref`.",
                "memoryTrick": "4 `<CameraView>` props = **F-F-Z-E**: **`facing`** (front/back), **`flash`** (off/on/auto), **`zoom`** (0–1), **`enableTorch`** (flashlight boolean).",
                "relatedQuestions": [
                  "Q: What is the difference between `flash=\"on\"` and `enableTorch={true}`? — `flash` fires briefly during photo capture; `enableTorch` keeps the LED light continuously on.",
                  "Q: How do you scan QR codes with `<CameraView>`? — Pass `barcodeScannerSettings={{ barcodeTypes: ['qr'] }}` and an `onBarcodeScanned` callback.",
                  "Q: Which permission hook replaces manually calling `Camera.requestCameraPermissionsAsync()`? — `const [permission, requestPermission] = useCameraPermissions()`."
                ]
              }
            },
            {
              "id": "rn-sp-1-Q.5-a-or",
              "label": "Q.5 (a) [OR]",
              "marks": 3,
              "question": "Given the following array of student objects, write a React Native program using FlatList to display the student names and email addresses on the screen.\n\n```javascript\nconst students = [\n  { id: \"1\", name: \"Aarav\", email: \"aarav@example.com\" },\n  { id: \"2\", name: \"Diya\", email: \"diya@example.com\" },\n  { id: \"3\", name: \"Kabir\", email: \"kabir@example.com\" },\n  { id: \"4\", name: \"Meera\", email: \"meera@example.com\" }\n];\n```\n\n**Requirements:**\n- Use the given array of student objects.\n- Use FlatList to render the data.\n- Display each student's name and email inside a View component.",
              "answer": "```tsx\nimport { View, Text, FlatList } from \"react-native\";\n\nconst students = [\n  { id: \"1\", name: \"Aarav\", email: \"aarav@example.com\" },\n  { id: \"2\", name: \"Diya\", email: \"diya@example.com\" },\n  { id: \"3\", name: \"Kabir\", email: \"kabir@example.com\" },\n  { id: \"4\", name: \"Meera\", email: \"meera@example.com\" },\n];\n\nexport default function StudentList() {\n  return (\n    <FlatList\n      data={students}\n      keyExtractor={(item) => item.id}\n      renderItem={({ item }) => (\n        <View style={{ padding: 12, borderBottomWidth: 1 }}>\n          <Text style={{ fontWeight: \"bold\" }}>{item.name}</Text>\n          <Text>{item.email}</Text>\n        </View>\n      )}\n    />\n  );\n}\n```",
              "isOrOption": true,
              "studyGuide": {
                "concept": "Each student object has multiple fields (`name` and `email`), so inside `renderItem` we wrap two `<Text>` nodes inside a single `<View>` row container. Remember that React Native has no text style inheritance from `<View>`—typography styles like `fontWeight: 'bold'` must go directly on `<Text>`.",
                "memoryTrick": "Multi-field `FlatList` row: `<View>` (padding/border) wrapping separate `<Text>` lines for `item.name` and `item.email`.",
                "relatedQuestions": [
                  "Q: Why can't you put `fontWeight: 'bold'` on the `<View>` to bold both `<Text>` children? — React Native has no CSS cascade/inheritance from `<View>` to `<Text>` (only nested `<Text>` inherits text styles).",
                  "Q: How would you add a title above the student list that scrolls with it? — Pass `ListHeaderComponent={<Text style={styles.header}>Students</Text>}` to `FlatList`.",
                  "Q: How would you separate rows without using `borderBottomWidth` on every item? — Use `ItemSeparatorComponent={() => <View style={{ height: 1, backgroundColor: '#ddd' }} />}`."
                ]
              }
            },
            {
              "id": "rn-sp-1-Q.5-b-or",
              "label": "Q.5 (b) [OR]",
              "marks": 3,
              "question": "Write a React Native program using the Share API to share a text message and a URL when the user clicks a button.\n\n**Requirements:**\n- Display a button labelled **Share**.\n- Share a suitable text message and URL using the Share API.",
              "answer": "```tsx\nimport { View, Button, Alert, Share } from \"react-native\";\n\nexport default function ShareExample() {\n  async function handleShare() {\n    try {\n      await Share.share({\n        message: \"Explore React Native & Expo Docs: https://docs.expo.dev\",\n        url: \"https://docs.expo.dev\", // iOS only; included in message for Android\n      });\n    } catch {\n      Alert.alert(\"Error\", \"Could not open share dialog.\");\n    }\n  }\n\n  return (\n    <View style={{ flex: 1, justifyContent: \"center\", alignItems: \"center\" }}>\n      <Button title=\"Share\" onPress={handleShare} />\n    </View>\n  );\n}\n```\n**Note:** Embedding the URL in `message` ensures both Android and iOS share the link.",
              "isOrOption": true,
              "studyGuide": {
                "concept": "React Native's `Share` API delegates to iOS's `UIActivityViewController` and Android's `ACTION_SEND` Intent, giving users every installed messaging/email app for free. The classic cross-platform pitfall is that Android ignores the `url` key—so professional RN apps always place the link inside `message` too.",
                "memoryTrick": "Built-in **`Share.share({ message, url })`** = Text & Links (put URL in `message` for Android!); **`expo-sharing`** = Local Files (PDF/image URIs).",
                "relatedQuestions": [
                  "Q: What happens on Android if you pass only `{ url: 'https://...' }` without `message`? — `Share.share()` throws an error or shares nothing on Android because `message` is required there.",
                  "Q: How do you share a locally saved PDF or image file instead of a URL? — Use `Sharing.shareAsync(fileUri)` from `expo-sharing`.",
                  "Q: Does `Share.share()` require any runtime permission popup? — No, invoking the OS share sheet requires zero runtime permissions."
                ]
              }
            },
            {
              "id": "rn-sp-1-Q.5-c-or",
              "label": "Q.5 (c) [OR]",
              "marks": 6,
              "question": "Write a React Native program using Expo Location to get and display the device's current latitude and longitude.\n\n**Requirements:**\n- Request location permissions from the user.\n- Fetch the current location using `getCurrentPositionAsync()`.\n- Display the latitude and longitude on the screen.\n- Handle the case where permission is denied.\n- Use `useState` to manage the location data and loading/status message.",
              "answer": "### Current Latitude & Longitude (`expo-location`)\n\n```text\nPress Button ──► requestForegroundPermissionsAsync() ──► getCurrentPositionAsync() ──► Display Coords\n                                    │\n                                 Denied ──► Display Permission Denied Message\n```\n\n```tsx\nimport { useState } from \"react\";\nimport { View, Text, Button } from \"react-native\";\nimport * as Location from \"expo-location\";\n\nexport default function CurrentLocationScreen() {\n  const [coords, setCoords] = useState<Location.LocationObjectCoords | null>(null);\n  const [statusMsg, setStatusMsg] = useState(\"\");\n\n  async function fetchLocation() {\n    try {\n      setStatusMsg(\"Requesting location...\");\n      const { status } = await Location.requestForegroundPermissionsAsync();\n      if (status !== \"granted\") {\n        setStatusMsg(\"Location permission was denied.\");\n        return;\n      }\n      const loc = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });\n      setCoords(loc.coords);\n      setStatusMsg(\"Location fetched.\");\n    } catch {\n      setStatusMsg(\"Unable to fetch location.\");\n    }\n  }\n\n  return (\n    <View style={{ flex: 1, justifyContent: \"center\", alignItems: \"center\", padding: 20, gap: 12 }}>\n      <Button title=\"Get Current Location\" onPress={fetchLocation} />\n      {statusMsg !== \"\" && <Text>{statusMsg}</Text>}\n      {coords && (\n        <View>\n          <Text>Latitude: {coords.latitude.toFixed(5)}</Text>\n          <Text>Longitude: {coords.longitude.toFixed(5)}</Text>\n        </View>\n      )}\n    </View>\n  );\n}\n```\n\n- **Key APIs:** `requestForegroundPermissionsAsync()` gets consent; `getCurrentPositionAsync()` populates `loc.coords`.",
              "isOrOption": true,
              "studyGuide": {
                "concept": "Reading GPS takes asynchronous time and can fail if the user denies permission or disables Location Services at the OS level. Storing both `coords` and `statusMsg` in React state plus wrapping the call in `try/catch` gives the user clear loading, success, denied, and error feedback.",
                "memoryTrick": "GPS screen recipe: **2 states (`coords`, `statusMsg`)** → **Ask foreground permission** → **`getCurrentPositionAsync`** → **Read `location.coords.latitude` / `longitude`**.",
                "relatedQuestions": [
                  "Q: How would you turn the fetched `coords` into a readable city name? — Pass `{ latitude: coords.latitude, longitude: coords.longitude }` into `Location.reverseGeocodeAsync()`.",
                  "Q: Why wrap `getCurrentPositionAsync()` in a `try/catch` block? — Even when permission is granted, the call rejects if device GPS/location services are turned off.",
                  "Q: Which method would replace `getCurrentPositionAsync()` for live continuous movement tracking? — `Location.watchPositionAsync(options, callback)`."
                ]
              }
            }
          ]
        }
      ]
    },
    {
      "id": "rn-sp-2",
      "title": "React Native Sample Paper 2",
      "totalMarks": 60,
      "subtitle": "Full 60-Mark React Native & Expo Sample Paper with Solutions",
      "instructions": [
        "Attempt all questions.",
        "Q.1 carries 12 MCQs (1 mark each).",
        "Q.2–Q.5 carry 12 marks each (3 + 3 + 6 marks) with internal OR choices."
      ],
      "sections": [
        {
          "title": "Q.1 Multiple Choice Questions (MCQs) — 12 Marks",
          "mcqs": [
            {
              "id": "rn-sp-2-q1-1",
              "number": 1,
              "question": "Which FlatList prop is used to display a component at the beginning of the list?",
              "options": [
                {
                  "label": "A",
                  "text": "ListFooterComponent"
                },
                {
                  "label": "B",
                  "text": "ListHeaderComponent"
                },
                {
                  "label": "C",
                  "text": "HeaderView"
                },
                {
                  "label": "D",
                  "text": "StartComponent"
                }
              ],
              "correctIndex": 1,
              "explanation": "ListHeaderComponent renders a component above all list items and scrolls along with the FlatList.",
              "memoryTip": "Top = ListHeaderComponent; bottom = ListFooterComponent; empty = ListEmptyComponent."
            },
            {
              "id": "rn-sp-2-q1-2",
              "number": 2,
              "question": "Which method is used to check whether biometric hardware is available on a device?",
              "options": [
                {
                  "label": "A",
                  "text": "isEnrolledAsync()"
                },
                {
                  "label": "B",
                  "text": "authenticateAsync()"
                },
                {
                  "label": "C",
                  "text": "hasHardwareAsync()"
                },
                {
                  "label": "D",
                  "text": "getBiometricAsync()"
                }
              ],
              "correctIndex": 2,
              "explanation": "LocalAuthentication.hasHardwareAsync() checks whether the physical device includes a biometric scanner (fingerprint/Face ID/iris).",
              "memoryTip": "Hardware check = hasHardwareAsync; user setup check = isEnrolledAsync."
            },
            {
              "id": "rn-sp-2-q1-3",
              "number": 3,
              "question": "Which Expo package is used to access the device clipboard?",
              "options": [
                {
                  "label": "A",
                  "text": "expo-sharing"
                },
                {
                  "label": "B",
                  "text": "expo-clipboard"
                },
                {
                  "label": "C",
                  "text": "expo-storage"
                },
                {
                  "label": "D",
                  "text": "expo-copy"
                }
              ],
              "correctIndex": 1,
              "explanation": "expo-clipboard lets React Native apps copy (setStringAsync) and paste (getStringAsync) text or images via the OS clipboard.",
              "memoryTip": "Copy/paste package = expo-clipboard; share files to other apps = expo-sharing."
            },
            {
              "id": "rn-sp-2-q1-4",
              "number": 4,
              "question": "Which component provides touch feedback with an opacity change when pressed?",
              "options": [
                {
                  "label": "A",
                  "text": "ScrollView"
                },
                {
                  "label": "B",
                  "text": "TouchableOpacity"
                },
                {
                  "label": "C",
                  "text": "FlatList"
                },
                {
                  "label": "D",
                  "text": "KeyboardAvoidingView"
                }
              ],
              "correctIndex": 1,
              "explanation": "TouchableOpacity briefly lowers the wrapped view's opacity (controlled by activeOpacity) to give visual press feedback.",
              "memoryTip": "Opacity fade on press = TouchableOpacity; color underlay = TouchableHighlight."
            },
            {
              "id": "rn-sp-2-q1-5",
              "number": 5,
              "question": "Which method is used to listen for network state changes?",
              "options": [
                {
                  "label": "A",
                  "text": "addNetworkStateListener()"
                },
                {
                  "label": "B",
                  "text": "watchInternet()"
                },
                {
                  "label": "C",
                  "text": "trackConnection()"
                },
                {
                  "label": "D",
                  "text": "listenNetwork()"
                }
              ],
              "correctIndex": 0,
              "explanation": "Network.addNetworkStateListener(callback) subscribes to real-time connectivity transitions and returns a subscription with .remove().",
              "memoryTip": "Expo event listeners follow add<Event>Listener() and always clean up with sub.remove()."
            },
            {
              "id": "rn-sp-2-q1-6",
              "number": 6,
              "question": "Which Expo package is used to access device contacts?",
              "options": [
                {
                  "label": "A",
                  "text": "expo-sharing"
                },
                {
                  "label": "B",
                  "text": "expo-contacts"
                },
                {
                  "label": "C",
                  "text": "expo-clipboard"
                },
                {
                  "label": "D",
                  "text": "expo-device"
                }
              ],
              "correctIndex": 1,
              "explanation": "expo-contacts reads, searches, creates, and opens native forms for the user's device address book.",
              "memoryTip": "Phonebook access = expo-contacts (permission: requestPermissionsAsync)."
            },
            {
              "id": "rn-sp-2-q1-7",
              "number": 7,
              "question": "Which TextInput prop makes the input field behave like a password field?",
              "options": [
                {
                  "label": "A",
                  "text": "secureTextEntry"
                },
                {
                  "label": "B",
                  "text": "password"
                },
                {
                  "label": "C",
                  "text": "hideText"
                },
                {
                  "label": "D",
                  "text": "secretInput"
                }
              ],
              "correctIndex": 0,
              "explanation": "secureTextEntry={true} masks typed characters in TextInput as dots/bullets for password and PIN fields.",
              "memoryTip": "Password field in RN = <TextInput secureTextEntry /> (no type=\"password\"!)."
            },
            {
              "id": "rn-sp-2-q1-8",
              "number": 8,
              "question": "Which component is used to create drawer navigation in Expo Router?",
              "options": [
                {
                  "label": "A",
                  "text": "Drawer"
                },
                {
                  "label": "B",
                  "text": "SideMenu"
                },
                {
                  "label": "C",
                  "text": "NavigationDrawer"
                },
                {
                  "label": "D",
                  "text": "MenuNavigator"
                }
              ],
              "correctIndex": 0,
              "explanation": "<Drawer> imported from 'expo-router/drawer' creates a slide-out side navigation menu inside a _layout file.",
              "memoryTip": "Drawer has its own subpath import: 'expo-router/drawer' (requires react-native-gesture-handler & reanimated)."
            },
            {
              "id": "rn-sp-2-q1-9",
              "number": 9,
              "question": "What is the purpose of the AbortController API during a file download?",
              "options": [
                {
                  "label": "A",
                  "text": "To restart the application"
                },
                {
                  "label": "B",
                  "text": "To cancel an ongoing download request"
                },
                {
                  "label": "C",
                  "text": "To delete all downloaded files"
                },
                {
                  "label": "D",
                  "text": "To increase download speed"
                }
              ],
              "correctIndex": 1,
              "explanation": "Passing an AbortController's signal lets you call controller.abort() to cancel an in-flight download or fetch request cleanly.",
              "memoryTip": "AbortController = cancel button for async network/download operations."
            },
            {
              "id": "rn-sp-2-q1-10",
              "number": 10,
              "question": "Which React Native API is used to detect application state changes such as active and background?",
              "options": [
                {
                  "label": "A",
                  "text": "AppState"
                },
                {
                  "label": "B",
                  "text": "ApplicationStatus"
                },
                {
                  "label": "C",
                  "text": "DeviceState"
                },
                {
                  "label": "D",
                  "text": "ScreenState"
                }
              ],
              "correctIndex": 0,
              "explanation": "AppState from 'react-native' tracks app foreground/background transitions ('active', 'background', 'inactive') via AppState.addEventListener('change', cb).",
              "memoryTip": "Foreground vs background lifecycle = AppState (useful for pausing timers/sockets)."
            },
            {
              "id": "rn-sp-2-q1-11",
              "number": 11,
              "question": "Which method is used to open the native contact form?",
              "options": [
                {
                  "label": "A",
                  "text": "addContactAsync()"
                },
                {
                  "label": "B",
                  "text": "createContact()"
                },
                {
                  "label": "C",
                  "text": "presentFormAsync()"
                },
                {
                  "label": "D",
                  "text": "openContactForm()"
                }
              ],
              "correctIndex": 2,
              "explanation": "Contacts.presentFormAsync(contactId, contactData) opens the OS's native contact creation or editing UI.",
              "memoryTip": "Read contacts = getContactsAsync(); open native add/edit UI = presentFormAsync()."
            },
            {
              "id": "rn-sp-2-q1-12",
              "number": 12,
              "question": "Which Expo package is used to provide haptic feedback?",
              "options": [
                {
                  "label": "A",
                  "text": "expo-vibration"
                },
                {
                  "label": "B",
                  "text": "expo-haptics"
                },
                {
                  "label": "C",
                  "text": "expo-touch"
                },
                {
                  "label": "D",
                  "text": "expo-feedback"
                }
              ],
              "correctIndex": 1,
              "explanation": "expo-haptics triggers crisp native tactile feedback via impactAsync(), notificationAsync(), and selectionAsync().",
              "memoryTip": "Subtle native tap/success pulse = expo-haptics; raw vibration motor = RN Vibration."
            }
          ]
        },
        {
          "title": "Q.2 — [12]",
          "questions": [
            {
              "id": "rn-sp-2-Q.2-a",
              "label": "Q.2 (a)",
              "marks": 3,
              "question": "What is the purpose of Permissions in Expo?\nGive two examples of features that require permissions.",
              "answer": "**Purpose of Permissions in Expo:**\nAndroid and iOS enforce a runtime permission model to protect user privacy and sensitive hardware. Expo's permission APIs display the native OS consent dialog before accessing protected capabilities and return a status (`\"granted\"` or `\"denied\"`) so the app can proceed safely or display a fallback UI.\n\n**Two Examples of Features Requiring Permissions:**\n1. **Camera (`expo-camera`):** Calls `useCameraPermissions()` (or `Camera.requestCameraPermissionsAsync()`) before opening `<CameraView>`.\n2. **Location (`expo-location`):** Calls `Location.requestForegroundPermissionsAsync()` before reading GPS coordinates.",
              "isOrOption": false,
              "studyGuide": {
                "concept": "On the web, most APIs are browser-mediated, but mobile OSs kill or block native calls that touch hardware without declared manifest permissions AND runtime user approval. Expo standardizes iOS's `Info.plist` usage descriptions and Android's `AndroidManifest.xml` permissions into a uniform JS `{ status: 'granted' | 'denied' | 'undetermined', canAskAgain }` pattern.",
                "memoryTrick": "Golden Expo API rule: **Ask → Check `'granted'` → Call API** (`request...PermissionsAsync()` before `get...Async()`).",
                "relatedQuestions": [
                  "Q: What should an app do if `status !== 'granted'` and `canAskAgain === false`? — Show an explanation message with a button calling `Linking.openSettings()` so the user can enable permission manually.",
                  "Q: Which Expo hardware packages do NOT need a runtime user permission popup? — `expo-network`, `expo-device`, `expo-battery`, and `expo-haptics` work without user prompts.",
                  "Q: Name two other Expo packages that require runtime permissions. — `expo-contacts` (`requestPermissionsAsync`), `expo-notifications`, and `expo-media-library`."
                ]
              }
            },
            {
              "id": "rn-sp-2-Q.2-b",
              "label": "Q.2 (b)",
              "marks": 3,
              "question": "What is the purpose of the `expo-clipboard` package in React Native?\nWrite the names of any three commonly used methods.",
              "answer": "**`expo-clipboard`** lets a React Native application **read from and write to the device's system clipboard** for native copy-and-paste workflows (such as copying referral codes, OTPs, or shareable links).\n\n**Three Commonly Used Methods:**\n1. **`Clipboard.setStringAsync(text)`:** Copies plain text onto the device clipboard.\n2. **`Clipboard.getStringAsync()`:** Asynchronously reads the text currently in the clipboard.\n3. **`Clipboard.hasStringAsync()`:** Returns `true` or `false` indicating whether text is present in the clipboard.",
              "isOrOption": false,
              "studyGuide": {
                "concept": "Mobile operating systems isolate apps in sandboxes, so your JavaScript code cannot touch the OS pasteboard synchronously. Every `expo-clipboard` call crosses the native bridge asynchronously (`*Async`), and modern iOS/Android versions display a system banner whenever an app reads clipboard content via `getStringAsync()` for user privacy.",
                "memoryTrick": "Clipboard follows the **Set / Get / Has + StringAsync** trio: `setStringAsync`, `getStringAsync`, `hasStringAsync`.",
                "relatedQuestions": [
                  "Q: How can you avoid triggering iOS's clipboard-paste toast unnecessarily? — Call `Clipboard.hasStringAsync()` first to check if text exists before calling `getStringAsync()`.",
                  "Q: How do you listen for clipboard changes while the app is open? — Subscribe with `Clipboard.addClipboardListener(cb)` and unsubscribe via `removeClipboardListener(sub)`.",
                  "Q: How does `expo-clipboard` differ from React Native's `Share` API? — `expo-clipboard` silently copies/pastes via the OS clipboard, whereas `Share.share()` opens the interactive OS share sheet."
                ]
              }
            },
            {
              "id": "rn-sp-2-Q.2-c",
              "label": "Q.2 (c)",
              "marks": 6,
              "question": "Explain how to implement Camera functionality in React Native using Expo Camera.\nDescribe the process of requesting camera permissions and explain any four important camera properties or methods.",
              "answer": "### Implementing Camera with `expo-camera`\n\n```text\nuseCameraPermissions() ──► Granted? ──► <CameraView ref={cameraRef} facing={facing} flash={flash} />\n                                                    │\n                                    takePictureAsync() / recordAsync()\n```\n\n### 1. Purpose of `<CameraView>`\n`<CameraView>` is the core component in modern `expo-camera` (replacing the deprecated `<Camera>`) that embeds a live native camera preview directly inside your React Native layout and supports photo capture, video recording, and barcode scanning.\n\n### 2. Camera Permission Handling\nUse the `useCameraPermissions()` hook to inspect status and display the OS consent prompt:\n```tsx\nimport { Button } from \"react-native\";\nimport { CameraView, useCameraPermissions } from \"expo-camera\";\n\nconst [permission, requestPermission] = useCameraPermissions();\nif (!permission?.granted) {\n  return <Button title=\"Allow Camera\" onPress={requestPermission} />;\n}\n```\n\n### 3. Four Important `<CameraView>` Properties (and Capture Method)\n1. **`facing` (`\"back\"` | `\"front\"`):** Switches between rear and front-facing (selfie) cameras.\n2. **`flash` (`\"off\"` | `\"on\"` | `\"auto\"`):** Controls flash firing when capturing still photos.\n3. **`zoom` (`0` to `1`):** Controls digital zoom level (`0` = default wide view, `1` = maximum zoom).\n4. **`enableTorch` (`boolean`):** Turns the rear LED flashlight on or off continuously.\n\n- **Key Ref Method — `cameraRef.current?.takePictureAsync()`:** Captures a still image and returns `{ uri, width, height }` (while `recordAsync()` / `stopRecording()` record video).\n\n### Use Cases\nQR/barcode scanners, KYC document capture, social stories, and custom AR/filter cameras.",
              "isOrOption": false,
              "studyGuide": {
                "concept": "Unlike `<ImagePicker>` which hands control over to the OS's separate camera app, `<CameraView>` mounts a live native video feed right inside your React Native view hierarchy so you can overlay custom scan frames, flip buttons, and filters. Configuration state (`facing`, `flash`, `zoom`, `enableTorch`) is passed as props, while actions (`takePictureAsync`) are invoked via a `ref`.",
                "memoryTrick": "4 `<CameraView>` props = **F-F-Z-E**: **`facing`** (front/back), **`flash`** (off/on/auto), **`zoom`** (0–1), **`enableTorch`** (flashlight boolean).",
                "relatedQuestions": [
                  "Q: What is the difference between `flash=\"on\"` and `enableTorch={true}`? — `flash` fires briefly during photo capture; `enableTorch` keeps the LED light continuously on.",
                  "Q: How do you scan QR codes with `<CameraView>`? — Pass `barcodeScannerSettings={{ barcodeTypes: ['qr'] }}` and an `onBarcodeScanned` callback.",
                  "Q: Which permission hook replaces manually calling `Camera.requestCameraPermissionsAsync()`? — `const [permission, requestPermission] = useCameraPermissions()`."
                ]
              }
            }
          ]
        },
        {
          "title": "Q.3 — [12]",
          "questions": [
            {
              "id": "rn-sp-2-Q.3-a",
              "label": "Q.3 (a)",
              "marks": 3,
              "question": "What is the purpose of Permissions in Expo?\nGive two examples of features that require permissions.",
              "answer": "**Purpose of Permissions in Expo:**\nAndroid and iOS enforce a runtime permission model to protect user privacy and sensitive hardware. Expo's permission APIs display the native OS consent dialog before accessing protected capabilities and return a status (`\"granted\"` or `\"denied\"`) so the app can proceed safely or display a fallback UI.\n\n**Two Examples of Features Requiring Permissions:**\n1. **Camera (`expo-camera`):** Calls `useCameraPermissions()` (or `Camera.requestCameraPermissionsAsync()`) before opening `<CameraView>`.\n2. **Location (`expo-location`):** Calls `Location.requestForegroundPermissionsAsync()` before reading GPS coordinates.",
              "isOrOption": false,
              "studyGuide": {
                "concept": "On the web, most APIs are browser-mediated, but mobile OSs kill or block native calls that touch hardware without declared manifest permissions AND runtime user approval. Expo standardizes iOS's `Info.plist` usage descriptions and Android's `AndroidManifest.xml` permissions into a uniform JS `{ status: 'granted' | 'denied' | 'undetermined', canAskAgain }` pattern.",
                "memoryTrick": "Golden Expo API rule: **Ask → Check `'granted'` → Call API** (`request...PermissionsAsync()` before `get...Async()`).",
                "relatedQuestions": [
                  "Q: What should an app do if `status !== 'granted'` and `canAskAgain === false`? — Show an explanation message with a button calling `Linking.openSettings()` so the user can enable permission manually.",
                  "Q: Which Expo hardware packages do NOT need a runtime user permission popup? — `expo-network`, `expo-device`, `expo-battery`, and `expo-haptics` work without user prompts.",
                  "Q: Name two other Expo packages that require runtime permissions. — `expo-contacts` (`requestPermissionsAsync`), `expo-notifications`, and `expo-media-library`."
                ]
              }
            },
            {
              "id": "rn-sp-2-Q.3-b",
              "label": "Q.3 (b)",
              "marks": 3,
              "question": "What is the purpose of `isEnrolledAsync()` in Expo Local Authentication?",
              "answer": "**`LocalAuthentication.isEnrolledAsync()`** (from `expo-local-authentication`) asynchronously checks whether the user has **actually registered/saved** at least one biometric credential (fingerprint, Face ID, or iris) in their device's OS Settings.\n\n- Returns `true` if biometric credentials are enrolled, or `false` if the phone has hardware support (`hasHardwareAsync() === true`) but no biometrics are configured—signaling the app to fall back to PIN/password login:\n\n```ts\nconst enrolled = await LocalAuthentication.isEnrolledAsync();\nif (!enrolled) setStatus(\"Please enable Face ID or Fingerprint in Settings.\");\n```",
              "isOrOption": false,
              "studyGuide": {
                "concept": "A brand-new phone has a fingerprint sensor (`hasHardwareAsync()` returns `true`), yet the user might have skipped setting up fingerprints during setup (`isEnrolledAsync()` returns `false`). Checking both prevents calling `authenticateAsync()` when no biometric exists to match against.",
                "memoryTrick": "`hasHardwareAsync()` = **Phone has the sensor**; `isEnrolledAsync()` = **User saved a finger/face**.",
                "relatedQuestions": [
                  "Q: What is the difference between `hasHardwareAsync()` and `isEnrolledAsync()`? — `hasHardwareAsync` detects physical sensor presence; `isEnrolledAsync` verifies the user enrolled credentials in OS Settings.",
                  "Q: Which method runs right after `hasHardwareAsync()` and `isEnrolledAsync()` both return `true`? — `LocalAuthentication.authenticateAsync({ promptMessage })`.",
                  "Q: What should your app do when `isEnrolledAsync()` returns `false`? — Gracefully fall back to a password, PIN, or OTP login screen."
                ]
              }
            },
            {
              "id": "rn-sp-2-Q.3-c",
              "label": "Q.3 (c)",
              "marks": 6,
              "question": "Explain how to implement biometric authentication in React Native using Expo Local Authentication.\nDescribe the steps involved in checking biometric hardware, checking enrollment, and authenticating the user.",
              "answer": "### Local Authentication with `expo-local-authentication`\n\n**Biometric Authentication** verifies a user's identity locally using physical traits (fingerprint, face, or iris) via iOS Face ID/Touch ID and Android BiometricPrompt instead of manual passwords.\n\n```text\n1. hasHardwareAsync() ──► 2. isEnrolledAsync() ──► 3. authenticateAsync() ──► { success: true | false }\n```\n\n### Supported Biometric Types\nQuery available sensors with `LocalAuthentication.supportedAuthenticationTypesAsync()`:\n1. **`FINGERPRINT`:** Touch ID / Android fingerprint scanner.\n2. **`FACIAL_RECOGNITION`:** iOS Face ID / Android Face Unlock.\n3. **`IRIS`:** Iris scanner on supported Android hardware.\n\n### Step-by-Step Implementation\n```ts\nimport * as LocalAuthentication from \"expo-local-authentication\";\n\nasync function unlockApp(): Promise<boolean> {\n  // Step 1: Verify biometric hardware exists\n  const hasHardware = await LocalAuthentication.hasHardwareAsync();\n  // Step 2: Verify user has registered at least one biometric in OS Settings\n  const isEnrolled = await LocalAuthentication.isEnrolledAsync();\n\n  if (!hasHardware || !isEnrolled) return false;\n\n  // Step 3: Show native biometric prompt\n  const result = await LocalAuthentication.authenticateAsync({\n    promptMessage: \"Unlock Protected Notes\",\n    fallbackLabel: \"Use Device Passcode\",\n    cancelLabel: \"Cancel\",\n  });\n\n  return result.success;\n}\n```\n\n### Key Options & Benefits\n- **Fallback Handling:** If hardware is absent or not enrolled, fall back to the device PIN or an in-app password screen.\n- **Security & UX:** Faster login with zero raw biometric data exposed to JavaScript (verified securely inside the OS enclave).",
              "isOrOption": false,
              "studyGuide": {
                "concept": "Your app never touches actual fingerprint images or face templates—iOS Secure Enclave and Android Keystore verify the user inside isolated hardware and simply return `{ success: true }` or `{ success: false, error }`. Running `hasHardwareAsync()` and `isEnrolledAsync()` beforehand prevents triggering broken prompts on emulators or phones without biometrics configured.",
                "memoryTrick": "Biometric 3-step ladder: **H → E → A** (`hasHardwareAsync` → `isEnrolledAsync` → `authenticateAsync`).",
                "relatedQuestions": [
                  "Q: What is the difference between `hasHardwareAsync()` and `isEnrolledAsync()`? — `hasHardwareAsync` checks if a sensor exists; `isEnrolledAsync` checks if the user actually saved a fingerprint/face in Settings.",
                  "Q: What does setting `disableDeviceFallback: true` in `authenticateAsync()` do? — It disallows falling back to the OS PIN/passcode and requires strictly biometric verification.",
                  "Q: How do you protect sensitive local data alongside biometric unlock? — Store tokens in `expo-secure-store` (encrypted Keychain/Keystore) and gate screen access with `expo-local-authentication`."
                ]
              }
            },
            {
              "id": "rn-sp-2-Q.3-c-or",
              "label": "Q.3 (c) [OR]",
              "marks": 6,
              "question": "Create a Biometric Authentication screen using Expo Local Authentication.\n\n**Requirements:**\n- Check whether biometric hardware is available on the device.\n- Check whether the user has enrolled a fingerprint or Face ID.\n- Display an **Unlock** button on the screen.\n- Use `authenticateAsync()` when the user presses the button.\n- Display a suitable success or failure message based on the authentication result.\n- Use React Native State to manage the authentication status.",
              "answer": "### Biometric Authentication Screen (`expo-local-authentication`)\n\n```text\nPress \"Unlock\" ──► hasHardwareAsync() ──► isEnrolledAsync() ──► authenticateAsync() ──► Status UI\n```\n\n```tsx\nimport { useState } from \"react\";\nimport { View, Text, Button, StyleSheet } from \"react-native\";\nimport * as LocalAuthentication from \"expo-local-authentication\";\n\nexport default function BiometricUnlockScreen() {\n  const [status, setStatus] = useState(\"Locked\");\n\n  async function handleUnlock() {\n    try {\n      if (!(await LocalAuthentication.hasHardwareAsync())) {\n        setStatus(\"Biometric hardware not supported.\");\n        return;\n      }\n      if (!(await LocalAuthentication.isEnrolledAsync())) {\n        setStatus(\"No fingerprint or Face ID enrolled.\");\n        return;\n      }\n      const res = await LocalAuthentication.authenticateAsync({\n        promptMessage: \"Authenticate to Unlock\",\n        fallbackLabel: \"Use Passcode\",\n      });\n      setStatus(res.success ? \"Unlocked successfully!\" : \"Authentication failed.\");\n    } catch {\n      setStatus(\"Biometric authentication error.\");\n    }\n  }\n\n  return (\n    <View style={styles.box}>\n      <Button title=\"Unlock\" onPress={handleUnlock} />\n      <Text>{status}</Text>\n    </View>\n  );\n}\n\nconst styles = StyleSheet.create({\n  box: { flex: 1, justifyContent: \"center\", alignItems: \"center\", padding: 20, gap: 12 },\n});\n```\n\n- **Key Flow:** Verifies sensor hardware and enrollment before triggering `authenticateAsync()`, updating `status` state cleanly.",
              "isOrOption": true,
              "studyGuide": {
                "concept": "Notice the three early-return guard clauses inside `handleUnlock`: hardware check, enrollment check, and finally the OS prompt. Returning early with descriptive `status` text keeps the flow flat, readable, and resilient on both physical phones and emulators without biometric hardware.",
                "memoryTrick": "Unlock handler = **3 Guards**: `if (!hasHardware)` → `if (!isEnrolled)` → `result.success ? Unlocked : Failed`.",
                "relatedQuestions": [
                  "Q: What properties does the object returned by `authenticateAsync()` contain when authentication fails? — `{ success: false, error: 'user_cancel' | 'lockout' | ... }`.",
                  "Q: How can you show the user whether their phone uses Fingerprint vs Face ID before prompting? — Inspect the array returned by `LocalAuthentication.supportedAuthenticationTypesAsync()`.",
                  "Q: Why wrap `handleUnlock` in a `try/catch` block? — To safely catch unexpected native bridge failures instead of producing an unhandled Promise rejection."
                ]
              }
            }
          ]
        },
        {
          "title": "Q.4 — [12]",
          "questions": [
            {
              "id": "rn-sp-2-Q.4-a",
              "label": "Q.4 (a)",
              "marks": 3,
              "question": "Write the names of any three methods used to perform file operations\nin Expo File System.",
              "answer": "In the modern class-based **`expo-file-system`** API (using `File`, `Directory`, and `Paths`), three commonly used file operation methods are:\n\n1. **`file.write(content)`:** Creates or overwrites a `File` (inside `Paths.document` or `Paths.cache`) with text or binary data.\n2. **`await file.text()`:** Asynchronously reads and returns the entire contents of a `File` as a UTF-8 string.\n3. **`file.delete()`** *(or `await File.downloadFileAsync(url, destination)`)*: Deletes the file from local storage (or downloads a remote URL directly into a local directory).",
              "isOrOption": false,
              "studyGuide": {
                "concept": "React Native apps cannot use Node's `fs` module because JS runs on Hermes/JSC inside an isolated mobile sandbox. The modern `expo-file-system` API replaces raw string paths with typed `File` and `Directory` objects anchored at `Paths.document` (persistent) or `Paths.cache` (temporary), delegating disk I/O directly to native Swift/Kotlin code.",
                "memoryTrick": "**Create object → Act on it**: `new File(Paths.document, 'a.txt')` → `write()` / `await text()` / `delete()` (and check `file.exists`).",
                "relatedQuestions": [
                  "Q: How do you check whether a file exists before reading or deleting it? — Read the synchronous boolean property `file.exists`.",
                  "Q: What is the difference between `Paths.document` and `Paths.cache`? — `Paths.document` persists user files permanently; `Paths.cache` holds temporary data the OS can evict when low on space.",
                  "Q: Which class handles folders in modern `expo-file-system`? — The `Directory` class (e.g., `dir.create()`, `dir.list()`, `dir.delete()`)."
                ]
              }
            },
            {
              "id": "rn-sp-2-Q.4-b",
              "label": "Q.4 (b)",
              "marks": 3,
              "question": "What is the purpose of the `expo-file-system` package in React Native?",
              "answer": "**`expo-file-system`** is an Expo SDK package that gives React Native apps direct, sandboxed access to the device's local file storage (`Paths.document` for persistent user files and `Paths.cache` for temporary files).\n\n**Key Capabilities:**\n1. **File & Directory CRUD:** Create, read (`file.text()`), write (`file.write()`), check existence (`file.exists`), and delete files/folders via `File` and `Directory` classes.\n2. **Remote Transfers:** Download remote assets (`File.downloadFileAsync()`) for offline viewing, PDFs, notes, and media caching.",
              "isOrOption": false,
              "studyGuide": {
                "concept": "React Native apps cannot use Node's `fs` module because JS runs on Hermes/JSC inside an isolated mobile sandbox. The modern `expo-file-system` API replaces raw string paths with typed `File` and `Directory` objects anchored at `Paths.document` (persistent) or `Paths.cache` (temporary), delegating disk I/O directly to native Swift/Kotlin code.",
                "memoryTrick": "**Create object → Act on it**: `new File(Paths.document, 'a.txt')` → `write()` / `await text()` / `delete()` (and check `file.exists`).",
                "relatedQuestions": [
                  "Q: How do you check whether a file exists before reading or deleting it? — Read the synchronous boolean property `file.exists`.",
                  "Q: What is the difference between `Paths.document` and `Paths.cache`? — `Paths.document` persists user files permanently; `Paths.cache` holds temporary data the OS can evict when low on space.",
                  "Q: Which class handles folders in modern `expo-file-system`? — The `Directory` class (e.g., `dir.create()`, `dir.list()`, `dir.delete()`)."
                ]
              }
            },
            {
              "id": "rn-sp-2-Q.4-c",
              "label": "Q.4 (c)",
              "marks": 6,
              "question": "Explain navigation in React Native using Expo Router.\nDescribe file-based routing, Stack Navigation, and Tab Navigation with suitable examples.",
              "answer": "### Navigation in React Native Using Expo Router\n\n**Expo Router** is a file-based navigation framework built on React Navigation where files inside `app/` automatically become routes and deep links, and `_layout.tsx` files define shared navigators.\n\n### 1. File-Based Routing Structure\n```text\napp/\n├── _layout.tsx        # Root Stack Navigator\n├── index.tsx          # / (Home screen)\n├── profile/[id].tsx   # /profile/42 (Dynamic route param)\n└── (tabs)/            # Route group (omitted from URL)\n    ├── _layout.tsx    # Bottom Tabs Navigator\n    ├── feed.tsx       # /feed\n    └── settings.tsx   # /settings\n```\n\n### 2. Stack Navigation (`app/_layout.tsx`)\nManages push/pop screen history with a top header and Back button:\n```tsx\nimport { Stack } from \"expo-router\";\n\nexport default function RootLayout() {\n  return (\n    <Stack>\n      <Stack.Screen name=\"(tabs)\" options={{ headerShown: false }} />\n      <Stack.Screen name=\"profile/[id]\" options={{ title: \"User Profile\" }} />\n    </Stack>\n  );\n}\n```\n\n### 3. Tab Navigation (`app/(tabs)/_layout.tsx`)\nProvides a persistent bottom bar for top-level sections:\n```tsx\nimport { Tabs } from \"expo-router\";\n\nexport default function TabLayout() {\n  return (\n    <Tabs>\n      <Tabs.Screen name=\"feed\" options={{ title: \"Feed\" }} />\n      <Tabs.Screen name=\"settings\" options={{ title: \"Settings\" }} />\n    </Tabs>\n  );\n}\n```\n\n### 4. Navigating & Reading Params\n- **Declarative:** `<Link href=\"/profile/42\">View Profile</Link>`\n- **Imperative:** `const router = useRouter(); router.push(\"/feed\");`\n- **Dynamic Param:** `const { id } = useLocalSearchParams();` inside `profile/[id].tsx`.",
              "isOrOption": false,
              "studyGuide": {
                "concept": "Expo Router bridges web ergonomics and native mobile UX: your folder tree inside `app/` automatically wires up native React Navigation stacks and tabs. Wrapping bottom tabs inside `(tabs)/` lets you attach a `<Tabs>` `_layout.tsx` without adding `/tabs` into the URL, while the root `_layout.tsx` hides its header on `(tabs)` so you don't get double headers!",
                "memoryTrick": "Expo Router special filenames: **`_layout.tsx`** (navigator), **`index.tsx`** (folder default), **`[id].tsx`** (dynamic param), **`(tabs)/`** (URL-less group).",
                "relatedQuestions": [
                  "Q: Why set `headerShown: false` on `<Stack.Screen name=\"(tabs)\" />` in root `_layout.tsx`? — Because `<Tabs>` already renders its own header; keeping both would display two stacked headers.",
                  "Q: What is the difference between `<Link href=\"/feed\">` and `router.replace(\"/feed\")`? — `<Link>` pushes declaratively on tap; `router.replace()` imperatively swaps the current route without adding Back history.",
                  "Q: Which hook reads the `42` from `/profile/42` inside `app/profile/[id].tsx`? — `const { id } = useLocalSearchParams()`."
                ]
              }
            },
            {
              "id": "rn-sp-2-Q.4-b-or",
              "label": "Q.4 (b) [OR]",
              "marks": 3,
              "question": "Write the names of any three commonly used methods of the Expo Location package.",
              "answer": "**`expo-location`** is an Expo SDK package that gives React Native apps access to device GPS/network geolocation, continuous movement tracking, geofencing, and address geocoding.\n\n**Three Commonly Used Methods:**\n1. **`Location.requestForegroundPermissionsAsync()`:** Prompts the user for location permission while the app is open in the foreground.\n2. **`Location.getCurrentPositionAsync(options)`:** Fetches a one-time reading of the device's current latitude, longitude, and accuracy.\n3. **`Location.watchPositionAsync(options, callback)`:** Streams live location updates whenever the device moves past a set time or distance interval.",
              "isOrOption": true,
              "studyGuide": {
                "concept": "Smartphones fuse GPS satellites, Wi-Fi triangulation, and cell towers through OS location services (`CoreLocation` on iOS, `FusedLocationProvider` on Android). `expo-location` wraps those native APIs with Promise-based methods and accuracy presets (`Location.Accuracy.Balanced` vs `High`) so you can trade precision against battery drain.",
                "memoryTrick": "Location 3-pack: **Request** (`requestForegroundPermissionsAsync`) → **One-shot** (`getCurrentPositionAsync`) → **Live Stream** (`watchPositionAsync`).",
                "relatedQuestions": [
                  "Q: When is `getLastKnownPositionAsync()` better than `getCurrentPositionAsync()`? — When you need an instant, battery-friendly cached fix rather than waking the GPS radio.",
                  "Q: What permission method is needed to track location while the app is minimized? — `Location.requestBackgroundPermissionsAsync()` (requested after foreground permission).",
                  "Q: How do you convert coordinates into a human-readable city/street? — Call `Location.reverseGeocodeAsync({ latitude, longitude })`."
                ]
              }
            },
            {
              "id": "rn-sp-2-Q.4-c-or",
              "label": "Q.4 (c) [OR]",
              "marks": 6,
              "question": "Write a React Native program using `expo-location` to continuously track the device's current location using `watchPositionAsync()`.\n\n**Requirements:**\n- Request foreground location permissions from the user.\n- Start watching the device's location using `watchPositionAsync()`.\n- Display the updated latitude and longitude on the screen.\n- Use React Native State to update the location information.\n- Stop location tracking when it is no longer required by removing the location subscription.",
              "answer": "### Live Location Tracking (`watchPositionAsync`)\n\n```text\nStart ──► requestForegroundPermissionsAsync() ──► watchPositionAsync() ──► Update Coords\nStop / Unmount ─────────────────────────────────► subRef.current?.remove()\n```\n\n```tsx\nimport { useEffect, useRef, useState } from \"react\";\nimport { View, Text, Button } from \"react-native\";\nimport * as Location from \"expo-location\";\n\nexport default function LiveTracker() {\n  const [coords, setCoords] = useState<Location.LocationObjectCoords | null>(null);\n  const [tracking, setTracking] = useState(false);\n  const subRef = useRef<Location.LocationSubscription | null>(null);\n  const activeRef = useRef(false);\n\n  async function start() {\n    activeRef.current = true;\n    const { status } = await Location.requestForegroundPermissionsAsync();\n    if (!activeRef.current || status !== \"granted\") {\n      activeRef.current = false;\n      return;\n    }\n    setTracking(true);\n    const sub = await Location.watchPositionAsync(\n      { accuracy: Location.Accuracy.High, timeInterval: 2000, distanceInterval: 5 },\n      (loc) => setCoords(loc.coords)\n    );\n    if (!activeRef.current) return sub.remove();\n    subRef.current?.remove();\n    subRef.current = sub;\n  }\n\n  function stop() {\n    activeRef.current = false;\n    subRef.current?.remove();\n    subRef.current = null;\n    setTracking(false);\n  }\n\n  useEffect(() => () => stop(), []);\n\n  return (\n    <View style={{ flex: 1, justifyContent: \"center\", alignItems: \"center\", gap: 12 }}>\n      <Button title={tracking ? \"Stop\" : \"Start\"} onPress={tracking ? stop : start} />\n      {coords && <Text>Lat: {coords.latitude.toFixed(5)} | Lng: {coords.longitude.toFixed(5)}</Text>}\n    </View>\n  );\n}\n```\n\n- **Cleanup:** `timeInterval`/`distanceInterval` save battery; `sub.remove()` stops GPS cleanly.",
              "isOrOption": true,
              "studyGuide": {
                "concept": "Notice why we store the `LocationSubscription` in a `useRef` (not `useState`) and guard with `activeRef`: `watchPositionAsync()` is async, so if the user presses Stop or navigates away while the Promise is still resolving, `activeRef.current === false` catches that race condition and immediately calls `sub.remove()` so the GPS never leaks in the background.",
                "memoryTrick": "Live GPS safety: **`subRef` holds the subscription** + **`useEffect(() => () => stopTracking(), [])` guarantees `sub.remove()` on unmount**.",
                "relatedQuestions": [
                  "Q: Why store the location subscription in `useRef` instead of `useState`? — Storing a handle in `useRef` avoids unnecessary re-renders and guarantees the latest subscription is always readable inside cleanup callbacks.",
                  "Q: What do `timeInterval: 2000` and `distanceInterval: 5` do? — They limit GPS callbacks to roughly every 2 seconds or 5 meters of movement, reducing battery drain.",
                  "Q: What extra permission is needed if live tracking must keep running after the user minimizes the app? — `Location.requestBackgroundPermissionsAsync()` paired with `expo-task-manager`."
                ]
              }
            }
          ]
        },
        {
          "title": "Q.5 — [12]",
          "questions": [
            {
              "id": "rn-sp-2-Q.5-a",
              "label": "Q.5 (a)",
              "marks": 3,
              "question": "Write a React Native program using the expo-network package\nto display the device's current IP address and network connection status on the screen.",
              "answer": "```tsx\nimport { useEffect, useState } from \"react\";\nimport { View, Text } from \"react-native\";\nimport * as Network from \"expo-network\";\n\nexport default function NetworkInfo() {\n  const [ip, setIp] = useState(\"Loading...\");\n  const [online, setOnline] = useState<boolean | null>(null);\n\n  useEffect(() => {\n    async function load() {\n      setIp(await Network.getIpAddressAsync());\n      const s = await Network.getNetworkStateAsync();\n      setOnline(Boolean(s.isConnected));\n    }\n    load();\n  }, []);\n\n  return (\n    <View style={{ flex: 1, justifyContent: \"center\", padding: 20 }}>\n      <Text>IP: {ip}</Text>\n      <Text>Status: {online === null ? \"Checking...\" : online ? \"Connected\" : \"Offline\"}</Text>\n    </View>\n  );\n}\n```",
              "isOrOption": false,
              "studyGuide": {
                "concept": "Because `getIpAddressAsync()` and `getNetworkStateAsync()` talk to native OS networking APIs asynchronously, you cannot call them directly in JSX render. Running an inner `async` function inside `useEffect(..., [])` fetches both values once on mount and stores them in `useState`, while handling the `null` loading state avoids falsely flashing 'Offline' before the Promise resolves.",
                "memoryTrick": "Mount fetch pattern: `useEffect(() => { async function load() { ... } load(); }, []);` — never mark the `useEffect` callback itself `async`!",
                "relatedQuestions": [
                  "Q: Why shouldn't you write `useEffect(async () => { ... }, [])`? — An `async` function returns a Promise, whereas `useEffect` expects either `undefined` or a synchronous cleanup function.",
                  "Q: How can you get live network updates without `useEffect`? — Call the `useNetworkState()` hook from `expo-network` directly inside your component.",
                  "Q: Can you fetch IP and network state in parallel for faster startup? — Yes: `const [ipAddr, state] = await Promise.all([Network.getIpAddressAsync(), Network.getNetworkStateAsync()]);`."
                ]
              }
            },
            {
              "id": "rn-sp-2-Q.5-b",
              "label": "Q.5 (b)",
              "marks": 3,
              "question": "What is the purpose of `File.downloadFileAsync()` in Expo File System?",
              "answer": "**`File.downloadFileAsync(url, destination, options?)`** is an asynchronous static method in the modern `expo-file-system` API used to **download a remote file from a URL** and save it directly into a local `Directory` or `File` destination (`Paths.document` or `Paths.cache`).\n\n```ts\nimport { File, Directory, Paths } from \"expo-file-system\";\n\nconst downloaded = await File.downloadFileAsync(\n  \"https://example.com/syllabus.pdf\",\n  new Directory(Paths.document)\n);\nconsole.log(downloaded.uri);\n```\n\n- Resolves to a `File` instance pointing to the saved local asset and supports cancellation via `AbortController`.",
              "isOrOption": false,
              "studyGuide": {
                "concept": "Downloading a PDF or image with plain `fetch()` loads the entire binary payload into JavaScript RAM, which can crash low-memory phones. `File.downloadFileAsync()` streams bytes straight from the native HTTP stack to local disk inside `Paths.document` or `Paths.cache` and hands back a `File` object whose `.uri` you can render or share immediately.",
                "memoryTrick": "Static class download: **`await File.downloadFileAsync(url, new Directory(Paths.document))`** → returns saved `File` (`downloaded.uri`).",
                "relatedQuestions": [
                  "Q: How can you cancel a large ongoing download started by `File.downloadFileAsync()`? — Use an `AbortController` and call `controller.abort()` to cancel the request.",
                  "Q: Where should you download a temporary preview thumbnail vs a user-saved PDF? — Thumbnail → `Paths.cache`; user-saved PDF → `Paths.document`.",
                  "Q: How can you open the native share sheet for the downloaded file? — Pass `downloaded.uri` into `Sharing.shareAsync(downloaded.uri)` from `expo-sharing`."
                ]
              }
            },
            {
              "id": "rn-sp-2-Q.5-c",
              "label": "Q.5 (c)",
              "marks": 6,
              "question": "Explain how to implement network information functionality in React Native using Expo Network.\nDescribe permission requirements, commonly used methods, and how to display the device's IP address and connection status.",
              "answer": "### Network Information with `expo-network`\n\n**`expo-network`** exposes device connectivity status, network type (Wi-Fi/Cellular), local IP address, and live listeners for offline-aware apps.\n\n```text\nuseNetworkState() / getNetworkStateAsync() ──► isConnected, isInternetReachable, type\ngetIpAddressAsync()                        ──► Local IPv4 Address ──► Display in UI\n```\n\n### 1. Permission Requirements\n- On Android, `ACCESS_NETWORK_STATE` and `ACCESS_WIFI_STATE` are auto-added by Expo in `AndroidManifest.xml`.\n- **No runtime permission popup** is required on Android or iOS.\n\n### 2. Commonly Used Methods & Hooks\n1. **`Network.getNetworkStateAsync()`:** Returns `{ isConnected, isInternetReachable, type }`.\n2. **`Network.getIpAddressAsync()`:** Returns the device's local IPv4 string.\n3. **`useNetworkState()` / `addNetworkStateListener(cb)`:** Reactively tracks Wi-Fi/Cellular/Offline changes.\n4. **`isAirplaneModeEnabledAsync()`:** Checks airplane mode (Android-only).\n\n### 3. Displaying IP & Connection Status\n```tsx\nimport { useEffect, useState } from \"react\";\nimport { View, Text } from \"react-native\";\nimport * as Network from \"expo-network\";\n\nexport default function NetworkDashboard() {\n  const net = Network.useNetworkState();\n  const [ip, setIp] = useState(\"Loading...\");\n\n  useEffect(() => {\n    Network.getIpAddressAsync().then(setIp);\n  }, [net.isConnected]);\n\n  return (\n    <View style={{ flex: 1, justifyContent: \"center\", padding: 20, gap: 8 }}>\n      <Text>IP Address: {ip}</Text>\n      <Text>Status: {net.isConnected ? \"Connected\" : \"Offline\"}</Text>\n      <Text>Type: {net.type ?? \"Unknown\"}</Text>\n    </View>\n  );\n}\n```\n\n### Use Cases\nOffline banners, pausing uploads on cellular data, and auto-retrying failed API calls.",
              "isOrOption": false,
              "studyGuide": {
                "concept": "Pairing `Network.useNetworkState()` for live connectivity with `useEffect([network.isConnected])` to refresh `getIpAddressAsync()` means the displayed IP updates automatically if the user switches from Wi-Fi to 5G. Because reading network status isn't considered sensitive personal data like GPS or Contacts, neither Android nor iOS asks the user with a runtime popup.",
                "memoryTrick": "`expo-network` = **Zero Runtime Prompts** + **3 core APIs** (`getNetworkStateAsync`, `getIpAddressAsync`, `useNetworkState`).",
                "relatedQuestions": [
                  "Q: Why pass `[network.isConnected]` as a dependency to `useEffect` when fetching the IP address? — Switching between Wi-Fi and Cellular changes the device's IP address, so re-running refreshes it automatically.",
                  "Q: What is the difference between `network.isConnected` and `network.isInternetReachable`? — `isConnected` means a local network link exists; `isInternetReachable` confirms actual internet access.",
                  "Q: How do you unsubscribe from `Network.addNetworkStateListener(cb)`? — Store the returned subscription and call `subscription.remove()` in `useEffect` cleanup."
                ]
              }
            },
            {
              "id": "rn-sp-2-Q.5-a-or",
              "label": "Q.5 (a) [OR]",
              "marks": 3,
              "question": "Given the following array of product objects, write a React Native program using FlatList to display the product name and price on the screen.\n\n```javascript\nconst products = [\n  { id: \"1\", name: \"Laptop\", price: 45000 },\n  { id: \"2\", name: \"Mobile\", price: 18000 },\n  { id: \"3\", name: \"Headphones\", price: 2500 },\n  { id: \"4\", name: \"Keyboard\", price: 1200 },\n  { id: \"5\", name: \"Mouse\", price: 700 }\n];\n```\n\n**Requirements:**\n- Use the given array of product objects.\n- Use FlatList to render the data.\n- Display each product name and price inside a View component.",
              "answer": "```tsx\nimport { View, Text, FlatList } from \"react-native\";\n\nconst products = [\n  { id: \"1\", name: \"Laptop\", price: 45000 },\n  { id: \"2\", name: \"Mobile\", price: 18000 },\n  { id: \"3\", name: \"Headphones\", price: 2500 },\n  { id: \"4\", name: \"Keyboard\", price: 1200 },\n  { id: \"5\", name: \"Mouse\", price: 700 },\n];\n\nexport default function ProductList() {\n  return (\n    <FlatList\n      data={products}\n      keyExtractor={(item) => item.id}\n      renderItem={({ item }) => (\n        <View style={{ padding: 12, borderBottomWidth: 1 }}>\n          <Text style={{ fontWeight: \"bold\" }}>{item.name}</Text>\n          <Text>₹{item.price}</Text>\n        </View>\n      )}\n    />\n  );\n}\n```",
              "isOrOption": true,
              "studyGuide": {
                "concept": "In e-commerce lists, `FlatList` renders each product object lazily using `data`, `keyExtractor`, and `renderItem`. Notice every visible piece of text—including the currency symbol and numeric `item.price`—must sit inside `<Text>`, because placing raw text or numbers directly inside `<View>` crashes React Native.",
                "memoryTrick": "Product `FlatList` = **`data={products}`** + **`keyExtractor={(item) => item.id}`** + **`renderItem={({ item }) => <View>...</View>}`**.",
                "relatedQuestions": [
                  "Q: How would you show these products in a 2-column shopping grid? — Add `numColumns={2}` to `<FlatList>` and give each card `flex: 1`.",
                  "Q: What happens if you write `<View>₹{item.price}</View>` without `<Text>`? — React Native throws a runtime invariant error: *Text strings must be rendered within a `<Text>` component*.",
                  "Q: Which `FlatList` prop displays a footer summary below the last product? — `ListFooterComponent`."
                ]
              }
            },
            {
              "id": "rn-sp-2-Q.5-b-or",
              "label": "Q.5 (b) [OR]",
              "marks": 3,
              "question": "Write a React Native program using the Clipboard API to copy a text message when the user clicks a button.\n\n**Requirements:**\n- Display a button labelled **Copy Text**.\n- Use `setStringAsync()` to copy a predefined message.\n- Display a suitable success message after copying the text.",
              "answer": "```tsx\nimport { useState } from \"react\";\nimport { View, Text, Button } from \"react-native\";\nimport * as Clipboard from \"expo-clipboard\";\n\nexport default function CopyTextScreen() {\n  const [message, setMessage] = useState(\"\");\n\n  async function handleCopy() {\n    await Clipboard.setStringAsync(\"Welcome to React Native Exam Prep!\");\n    setMessage(\"Text copied to clipboard!\");\n  }\n\n  return (\n    <View style={{ flex: 1, justifyContent: \"center\", alignItems: \"center\", gap: 12 }}>\n      <Button title=\"Copy Text\" onPress={handleCopy} />\n      {message !== \"\" && <Text>{message}</Text>}\n    </View>\n  );\n}\n```",
              "isOrOption": true,
              "studyGuide": {
                "concept": "Because `Clipboard.setStringAsync()` writes to the native OS clipboard asynchronously, we `await` it inside `handleCopy` before calling `setMessage(...)` so the confirmation text appears only after the copy actually succeeds. Conditional rendering `{message !== \"\" && <Text>...</Text>}` keeps the screen clean before the button is pressed.",
                "memoryTrick": "Copy button pattern: **`await Clipboard.setStringAsync(str)`** → **`setMessage('Copied!')`**.",
                "relatedQuestions": [
                  "Q: How would you add a second 'Paste' button that displays whatever is in the clipboard? — Call `const text = await Clipboard.getStringAsync(); setPasted(text);`.",
                  "Q: Why avoid writing `{message && <Text>{message}</Text>}` if `message` could ever be an empty string or `0`? — In React Native, rendering a falsy string `\"\"` directly inside `<View>` can throw a text-outside-`<Text>` error; `message !== \"\" &&` is strictly boolean-safe!",
                  "Q: Does `Clipboard.setStringAsync()` require a runtime permission prompt? — No, writing to the clipboard works without runtime permission prompts."
                ]
              }
            },
            {
              "id": "rn-sp-2-Q.5-c-or",
              "label": "Q.5 (c) [OR]",
              "marks": 6,
              "question": "Write a React Native program using Expo Contacts to retrieve and display contacts from the device.\n\n**Requirements:**\n- Request contacts permissions from the user.\n- Retrieve contacts using `getContactsAsync()`.\n- Display the contact name and phone number on the screen.\n- Use FlatList to display the contacts.\n- Handle the case where permission is denied or no contacts are available.",
              "answer": "### Device Contacts with `expo-contacts` & `FlatList`\n\n```text\nuseEffect ──► requestPermissionsAsync() ──► getContactsAsync({ fields }) ──► <FlatList />\n                       │\n                    Denied ──► Render Error Message\n```\n\n```tsx\nimport { useEffect, useState } from \"react\";\nimport { View, Text, FlatList, StyleSheet } from \"react-native\";\nimport * as Contacts from \"expo-contacts\";\n\nexport default function ContactsScreen() {\n  const [contacts, setContacts] = useState<Contacts.Contact[]>([]);\n  const [error, setError] = useState(\"\");\n\n  useEffect(() => {\n    async function load() {\n      const { status } = await Contacts.requestPermissionsAsync();\n      if (status !== \"granted\") {\n        setError(\"Contacts permission denied.\");\n        return;\n      }\n      const { data } = await Contacts.getContactsAsync({\n        fields: [Contacts.Fields.Name, Contacts.Fields.PhoneNumbers],\n      });\n      setContacts(data);\n    }\n    load();\n  }, []);\n\n  if (error) return <Text style={styles.msg}>{error}</Text>;\n\n  return (\n    <FlatList\n      data={contacts}\n      keyExtractor={(item, i) => item.id ?? String(i)}\n      ListEmptyComponent={<Text style={styles.msg}>No contacts found.</Text>}\n      renderItem={({ item }) => (\n        <View style={styles.row}>\n          <Text style={styles.name}>{item.name || \"Unnamed\"}</Text>\n          <Text>{item.phoneNumbers?.[0]?.number ?? \"No phone\"}</Text>\n        </View>\n      )}\n    />\n  );\n}\n\nconst styles = StyleSheet.create({\n  msg: { padding: 20 },\n  row: { padding: 12, borderBottomWidth: 1, borderColor: \"#ddd\" },\n  name: { fontWeight: \"bold\" },\n});\n```\n\n- **Key Points:** Filter with `fields` for speed, handle denied permission + `ListEmptyComponent`, and lazily virtualize rows with `FlatList`.",
              "isOrOption": true,
              "studyGuide": {
                "concept": "Real users often store 1,000+ phone contacts, so pairing `expo-contacts` with `FlatList` (never `ScrollView`) prevents frame drops and out-of-memory crashes. Defensive fallbacks like `item.id ?? String(index)`, `item.phoneNumbers?.[0]?.number`, and `ListEmptyComponent` keep the list crash-free on messy real-world phonebooks.",
                "memoryTrick": "Contacts + FlatList safety checklist: **`fields` filter** + **denied `error` UI** + **`ListEmptyComponent`** + **`phoneNumbers?.[0]?.number`**.",
                "relatedQuestions": [
                  "Q: Why use `FlatList` instead of `ScrollView` when displaying device contacts? — Phonebooks often contain hundreds or thousands of entries; `FlatList` lazily renders only visible rows.",
                  "Q: How do you sort fetched contacts alphabetically by first name? — Pass `sort: Contacts.SortTypes.FirstName` inside `getContactsAsync({ fields, sort })`.",
                  "Q: What happens if a contact has an email address but no phone number? — `item.phoneNumbers` may be empty or undefined, so optional chaining (`?.`) safely falls back to `'No phone number'`."
                ]
              }
            }
          ]
        }
      ]
    }
  ]
};
