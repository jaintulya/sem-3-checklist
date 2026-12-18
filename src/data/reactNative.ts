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
      "explanation": "<Text> is the React Native component used to display text (HTML tags like <p> are not used)."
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
      "explanation": "ActivityIndicator renders a native loading spinner."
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
      "explanation": "expo-keep-awake prevents the device screen from dimming or sleeping."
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
      "explanation": "ListFooterComponent renders a component at the bottom/end of a FlatList."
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
      "explanation": "numColumns={2} renders FlatList items in a multi-column grid."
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
      "explanation": "tabBarStyle customizes the background, height, and border of the bottom tab bar."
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
      "explanation": "The `title` option sets the fallback header string (while `headerTitle` accepts either a string override or a custom component)."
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
      "explanation": "Parentheses like (auth) create a route group for layout/organization without affecting the URL."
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
      "explanation": "Location.getCurrentPositionAsync() fetches the device's current GPS coordinates."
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
      "explanation": "useColorScheme() returns the current system appearance ('light' or 'dark')."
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
      "explanation": "LocalAuthentication.authenticateAsync() prompts fingerprint / Face ID / passcode."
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
      "explanation": "FlatList lazily renders only items visible on screen, making it ideal for large lists."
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
      "explanation": "Vibration.vibrate() triggers device vibration in React Native."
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
      "explanation": "Network.isAirplaneModeEnabledAsync() returns a boolean indicating if airplane mode is on."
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
      "explanation": "React Navigation (and Expo Router built on top of it) is the standard navigation library."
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
      "explanation": "Square brackets [userId] define a dynamic route parameter for viewing individual user details."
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
      "explanation": "expo-network provides network connection state, IP address, and airplane mode checks."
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
      "explanation": "expo-sensors provides Accelerometer, Gyroscope, Magnetometer, and Pedometer APIs."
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
      "explanation": "_layout.js (or _layout.tsx) in the app/ root defines the root layout in Expo Router."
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
      "explanation": "keyboardType controls keyboard layout such as 'numeric', 'email-address', or 'phone-pad'."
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
      "explanation": "A folder name in parentheses (group) is an Expo Router route group."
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
      "explanation": "expo-camera provides CameraView and camera permission hooks."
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
      "explanation": "Modal presents content above the current view/screen."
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
      "explanation": "router.replace() replaces the current login screen so pressing Back won't return to login."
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
      "explanation": "TextInput with the multiline prop accepts multi-line text input."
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
      "explanation": "supportedAuthenticationTypesAsync() returns supported biometric types (fingerprint, facial, iris)."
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
      "explanation": "expo-screen-orientation locks or reads screen orientation (portrait/landscape)."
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
      "explanation": "BackHandler listens to the physical Android hardware Back button."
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
      "explanation": "Pressable handles press interactions including onLongPress."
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
      "explanation": "Tab layouts are typically placed in app/(tabs)/_layout.js (or _layout.tsx)."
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
      "explanation": "Stack.Screen configures title, headerShown, and options for individual screens in a Stack."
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
      "explanation": "useNetworkState() is the reactive Hook in expo-network for monitoring connectivity."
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
      "explanation": "StyleSheet.create() defines validated, optimized style objects in React Native."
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
      "explanation": "useRouter() gives access to router.push(), router.replace(), and router.back()."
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
      "explanation": "Platform.OS returns 'ios', 'android', or 'web'."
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
      "explanation": "Network.addNetworkStateListener() subscribes to connectivity changes."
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
      "explanation": "expo-local-authentication handles fingerprint, Face ID, and device biometric unlock."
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
      "explanation": "headerShown: false hides the navigation header bar in Stack options."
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
      "explanation": "onLongPress fires when the user holds down a Pressable."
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
      "explanation": "tabBarLabel sets the text label shown under a tab icon."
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
      "explanation": "The Keyboard module lets you listen to keyboardDidShow / keyboardDidHide and dismiss it."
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
      "explanation": "TouchableHighlight darkens/highlights the background color when pressed."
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
      "explanation": "Platform.OS detects the current OS ('android' or 'ios')."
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
      "explanation": "Contacts.getContactsAsync() retrieves device contacts after permission is granted."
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
      "explanation": "React Native uses onPress (not onClick) for touch events."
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
      "explanation": "Runtime permissions ask the user before accessing sensitive hardware/data like camera or location."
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
      "explanation": "hasHardwareAsync() checks if the device actually has biometric hardware."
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
      "explanation": "AsyncStorage.getItem(key) reads a saved value by key."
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
      "explanation": "FlatList virtualizes items and only renders visible rows, unlike ScrollView."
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
      "explanation": "Network.getIpAddressAsync() returns the device's current IP address."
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
      "explanation": "autoFocus={true} focuses the TextInput automatically on mount."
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
      "explanation": "ScrollView provides a scrollable container (vertical by default, or horizontal)."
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
      "explanation": "ListHeaderComponent renders a header at the top/beginning of a FlatList."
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
      "explanation": "React Native was created and open-sourced by Meta (Facebook)."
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
      "explanation": "Alert.alert(title, message, buttons) displays a native alert dialog."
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
      "explanation": "expo-location handles GPS coordinates, tracking, and geocoding."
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
      "explanation": "AbortController signals cancellation for ongoing fetch/download requests."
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
      "explanation": "AsyncStorage is an unencrypted key-value store that stores string values (use JSON.stringify for objects)."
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
      "explanation": "multiline={true} allows a TextInput to accept multiple lines of text."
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
      "explanation": "useWindowDimensions() automatically updates when screen size or orientation changes."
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
      "explanation": "router.push() adds a new screen onto the stack, keeping the previous screen in history."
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
      "explanation": "getCurrentPositionAsync() fetches current latitude and longitude."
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
      "explanation": "CameraView uses the zoom prop (0 to 1) to control camera zoom."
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
      "explanation": "app/about.js maps directly to the /about route in Expo Router."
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
      "explanation": "KeyboardAvoidingView adjusts padding/position so the software keyboard doesn't cover inputs."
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
      "explanation": "Native modules bridge JavaScript to Android (Kotlin/Java) or iOS (Swift/Obj-C) platform APIs."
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
      "explanation": "onChangeText receives the new text string whenever the user types."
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
      "explanation": "React Native apps are primarily written in JavaScript (and TypeScript)."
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
      "explanation": "ListEmptyComponent renders fallback UI when the FlatList data array is empty."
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
      "explanation": "router.replace() replaces the active route without pushing onto history."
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
      "explanation": "autoCorrect={false} disables automatic spelling correction in TextInput."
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
      "explanation": "AsyncStorage stores small local key-value data persistently on the device."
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
      "explanation": "Tabs from expo-router creates bottom tab navigation."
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
      "explanation": "cancelScheduledNotificationAsync(id) cancels a scheduled notification by its ID."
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
      "explanation": "CameraView enables flash with flash=\"on\" (options: 'off', 'on', 'auto')."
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
      "explanation": "The data prop passes the array of items to FlatList."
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
      "explanation": "TouchableOpacity dims the wrapped view's opacity when pressed."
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
      "explanation": "Image renders local or remote images in React Native."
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
      "explanation": "Drawer Navigation provides a slide-out side menu."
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
      "explanation": "The modern expo-file-system API provides File, Directory, and Paths classes."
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
      "explanation": "router.canGoBack() returns true if there is a previous screen on the navigation stack."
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
      "explanation": "Notifications.scheduleNotificationAsync() schedules local notifications."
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
      "explanation": "usePathname() returns the current active URL path (e.g., '/profile')."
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
      "explanation": "useFocusEffect() runs a side effect whenever the screen comes into focus."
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
      "explanation": "tabBarBadge displays a small badge (number/text) on the tab icon."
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
      "explanation": "expo-notifications handles both local scheduled notifications and push notifications."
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
      "explanation": "index.js (or index.tsx) is the default/home route of a folder in Expo Router."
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
      "explanation": "<View> is the fundamental layout container in React Native (equivalent to <div>)."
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
      "explanation": "initialRouteName sets which screen loads first in a navigator."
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
      "explanation": "expo-contacts reads and manages contacts on the device."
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
      "explanation": "Pressable supports customizable press states (pressed) and events (onPress, onLongPress)."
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
      "explanation": "expo-haptics triggers subtle tactile feedback (impact, notification, selection)."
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
      "explanation": "expo-battery reads battery level, charging state, and low-power mode."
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
      "explanation": "Alert (Alert.alert) shows a native OS alert popup."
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
      "explanation": "useNavigation() gives access to the underlying React Navigation object."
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
      "explanation": "Android 8+ requires Notification Channels (importance, sound) via setNotificationChannelAsync()."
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
      "explanation": "Contacts.presentFormAsync() opens the native OS contact create/edit screen."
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
      "explanation": "Platform (Platform.OS / Platform.select) lets you customize behavior/UI per OS."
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
      "explanation": "Clipboard.setStringAsync(text) copies text to the device clipboard."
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
      "explanation": "<Slot /> renders the currently matched child route inside an Expo Router _layout file."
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
      "explanation": "expo-notifications schedules and handles local and push notifications."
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
      "explanation": "expo-image-picker opens the photo/video gallery or camera to pick media."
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
      "explanation": "expo-local-authentication provides fingerprint and Face ID verification."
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
      "explanation": "Expo Router uses file-based routing where files in app/ define screens automatically."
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
      "explanation": "FlatList efficiently displays scrollable lists of data items."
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
      "explanation": "SafeAreaView keeps UI clear of notches, status bars, and home indicators."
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
      "explanation": "expo-clipboard reads from and writes to the system clipboard."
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
      "explanation": "react-native-maps displays interactive Apple/Google Maps."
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
      "explanation": "Image uses source={{ uri: 'https://...' }} to load remote images."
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
      "explanation": "tabBarIcon={({ focused, color, size }) => ...} uses focused to check if the tab is active."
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
      "explanation": "Expo Router supports nesting Stack and Tabs layouts inside each other."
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
      "explanation": "reverseGeocodeAsync({ latitude, longitude }) turns coordinates into a readable street/city address."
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
      "explanation": "AppState detects whether the app is 'active', 'background', or 'inactive'."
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
      "explanation": "expo-contacts accesses the user's phone contacts."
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
      "explanation": "ImageBackground renders an image behind nested child components."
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
      "explanation": "CameraView from expo-camera displays the live camera preview."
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
      "explanation": "StatusBar controls the appearance (light/dark/hidden) of the top system status bar."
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
      "explanation": "Dimensions.get('window') returns screen width and height."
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
      "explanation": "AsyncStorage.setItem(key, value) saves a string value under a key."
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
      "explanation": "Linking.openURL(url) opens external websites, phone dialers, or email links."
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
      "explanation": "Paths.cache stores temporary/re-creatable files that the OS may clear when low on space."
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
      "explanation": "Setting href: null on a Tabs.Screen hides that route button from the tab bar."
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
      "explanation": "Drawer from expo-router/drawer creates drawer navigation."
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
      "explanation": "Stack from expo-router creates stack-based navigation."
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
      "explanation": "horizontal={true} makes a ScrollView scroll sideways."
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
      "explanation": "Button renders a basic native button with title and onPress."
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
      "explanation": "headerBackTitleVisible: false hides the previous screen's title next to the iOS back arrow."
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
      "explanation": "In the modern Expo FileSystem API, file.exists is a boolean checking if the file exists."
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
      "explanation": "File.downloadFileAsync(url, destination) downloads a remote file from a URL."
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
      "explanation": "presentation: 'modal' slides the screen up as a modal dialog."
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
      "explanation": "cameraRef.current.takePictureAsync() captures a photo from CameraView."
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
      "explanation": "LocalAuthentication.isEnrolledAsync() checks if the user has registered a fingerprint or Face ID."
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
      "explanation": "expo-media-library accesses and saves photos/videos in the device media library."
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
      "explanation": "<Link href=\"/route\"> navigates declaratively between screens in Expo Router."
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
      "explanation": "expo-device provides brand, modelName, osVersion, and device type info."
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
      "explanation": "_layout.js (or _layout.tsx) defines shared navigation/UI for all routes in that folder."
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
      "explanation": "expo-document-picker opens the native file picker for PDFs, docs, etc."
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
      "explanation": "Share.share({ message, url }) opens the native OS share sheet."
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
      "explanation": "keyExtractor={(item) => item.id} assigns a unique key to each FlatList item."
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
      "explanation": "renderItem={({ item }) => ...} defines how each list row is rendered."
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
      "explanation": "expo-file-system provides File, Directory, and Paths for local file operations."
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
      "explanation": "useLocalSearchParams() reads dynamic route params (like id) and query params."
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
      "explanation": "router.back() navigates back to the previous screen in the stack."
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
      "explanation": "Notifications.setNotificationHandler() configures foreground alert/sound/badge behavior."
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
      "explanation": "secureTextEntry={true} masks characters with dots for password fields."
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
      "explanation": "[id] is a dynamic route parameter matching values like /products/42."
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
      "explanation": "disabled={true} disables touch events on Pressable."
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
      "explanation": "tabBarIcon renders the icon inside each bottom tab button."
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
      "explanation": "animation controls transition style (e.g., 'slide_from_right', 'fade')."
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
      "explanation": "facing=\"front\" or \"back\" switches between front and rear cameras in CameraView."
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
      "explanation": "Location.watchPositionAsync() streams continuous location updates as the device moves."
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
      "explanation": "React Native is a framework for building cross-platform native mobile apps using React."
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
      "explanation": "Paths.document stores persistent user documents that should not be cleared automatically."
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
      "explanation": "router.dismiss() closes the active modal screen in Expo Router."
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
      "explanation": "Tabs.Screen configures title, icon, and options for each tab inside <Tabs>."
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
      "explanation": "Drawer is imported from 'expo-router/drawer'."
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
      "explanation": "<Link href={{ pathname: '/user/[id]', params: { id: '5' } }}> passes route parameters."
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
      "explanation": "expo-sharing shares local files (PDFs, images) from the device to other apps."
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
      "explanation": "<Redirect href=\"/login\" /> redirects automatically when rendered."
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
      "explanation": "React Native components accept a style prop (object or StyleSheet reference)."
    }
  ],
  "threeMarks": [
    {
      "id": "rn-3m-1",
      "number": 1,
      "marks": 3,
      "topic": "React Native Theory & Code",
      "question": "What is the purpose of the `expo-network` package in React Native? Write any two methods provided by this package.",
      "answer": "**`expo-network`** is an Expo package used to check the device's network connectivity, IP address, and airplane mode status.\n\n**Two Commonly Used Methods:**\n1. **`Network.getNetworkStateAsync()`:** Returns an object with `isConnected`, `isInternetReachable`, and `type` (Wi-Fi/Cellular).\n2. **`Network.getIpAddressAsync()`:** Returns the device's current IPv4/IPv6 address."
    },
    {
      "id": "rn-3m-2",
      "number": 2,
      "marks": 3,
      "topic": "React Native Theory & Code",
      "question": "Differentiate between `ScrollView` and `FlatList` in React Native. Write at least two differences.",
      "answer": "| Feature | `ScrollView` | `FlatList` |\n|---|---|---|\n| **Rendering** | Renders **all child items at once** | **Lazy rendering** — renders only items visible on screen |\n| **Performance** | Slow & high memory for large data | Fast & memory-efficient for hundreds/thousands of items |\n| **Best For** | Small fixed content (forms, short pages) | Dynamic or large data lists (`data` + `renderItem`) |"
    },
    {
      "id": "rn-3m-3",
      "number": 3,
      "marks": 3,
      "topic": "React Native Theory & Code",
      "question": "What is Expo? Write any three advantages of using Expo in React Native development.",
      "answer": "**Expo** is a framework and platform built around React Native that provides ready-to-use tools, native APIs, and build services so you can create Android, iOS, and web apps quickly.\n\n**Three Advantages:**\n1. **Zero Native Setup Needed:** Test apps instantly on your phone using **Expo Go** without configuring Xcode or Android Studio initially.\n2. **Rich Built-in SDK:** Easy packages for Camera, Location, Notifications, Contacts, and FileSystem.\n3. **File-Based Routing & OTA Updates:** Supports **Expo Router** and fast cloud builds/updates (EAS)."
    },
    {
      "id": "rn-3m-4",
      "number": 4,
      "marks": 3,
      "topic": "React Native Theory & Code",
      "question": "Write the names of any three methods used in Expo Clipboard.",
      "answer": "Three commonly used methods in **`expo-clipboard`**:\n\n1. **`Clipboard.setStringAsync(text)`:** Copies a plain text string onto the device clipboard.\n2. **`Clipboard.getStringAsync()`:** Reads the current text stored in the clipboard.\n3. **`Clipboard.hasStringAsync()`:** Checks whether the clipboard currently contains any text (`true`/`false`)."
    },
    {
      "id": "rn-3m-5",
      "number": 5,
      "marks": 3,
      "topic": "React Native Theory & Code",
      "question": "What is the difference between `View` and `SafeAreaView` in React Native? Write at least two differences.",
      "answer": "| Feature | `View` | `SafeAreaView` |\n|---|---|---|\n| **Purpose** | Basic layout container (like `<div>`) | Container that automatically adds padding to avoid system UI |\n| **System Overlap** | Can overlap status bar, notch, or home bar | Keeps content safely inside visible bounds (no notch overlap) |\n| **Use Case** | Inner cards, rows, boxes | Top-level screen wrapper |"
    },
    {
      "id": "rn-3m-6",
      "number": 6,
      "marks": 3,
      "topic": "React Native Theory & Code",
      "question": "What is the purpose of Permissions in Expo? Give two examples of features that require permissions.",
      "answer": "**Purpose of Permissions in Expo:**\nMobile OSs (Android/iOS) protect sensitive hardware and user data. Expo's permission APIs ask the user's explicit consent at runtime before accessing private device features (`granted` / `denied`).\n\n**Two Examples Requiring Permissions:**\n1. **Camera (`expo-camera`):** `useCameraPermissions()` before taking photos/videos.\n2. **Location (`expo-location`):** `requestForegroundPermissionsAsync()` before reading GPS coordinates."
    },
    {
      "id": "rn-3m-7",
      "number": 7,
      "marks": 3,
      "topic": "React Native Theory & Code",
      "question": "Write the names of any three methods used to perform file operations in Expo File System.",
      "answer": "Using the modern **`expo-file-system`** API (`File`, `Directory`, `Paths`):\n\n1. **`file.write(content)`:** Writes text/data into a `File` inside `Paths.document` or `Paths.cache`.\n2. **`await file.text()`:** Reads the contents of a file as a string.\n3. **`file.delete()`** *(or `File.downloadFileAsync(url, dest)`)*: Deletes a file (or downloads a file from a remote URL)."
    },
    {
      "id": "rn-3m-8",
      "number": 8,
      "marks": 3,
      "topic": "React Native Theory & Code",
      "question": "What is the purpose of the `expo-location` package in React Native? Write any three commonly used methods.",
      "answer": "**`expo-location`** allows a React Native app to read GPS coordinates, track live movement, and convert between coordinates and street addresses.\n\n**Three Commonly Used Methods:**\n1. **`requestForegroundPermissionsAsync()`:** Asks the user for location permission while the app is open.\n2. **`getCurrentPositionAsync()`:** Fetches the device's current latitude and longitude once.\n3. **`watchPositionAsync()`:** Continuously listens for location updates as the user moves."
    },
    {
      "id": "rn-3m-9",
      "number": 9,
      "marks": 3,
      "topic": "React Native Theory & Code",
      "question": "What is the purpose of `watchPositionAsync()`? Explain its use with one real-life example.",
      "answer": "**Purpose:** `Location.watchPositionAsync(options, callback)` continuously tracks the device's live location and runs a callback whenever the user moves past a time or distance threshold (`timeInterval`, `distanceInterval`). It returns a subscription that you can stop with `.remove()`.\n\n**Real-Life Example:**\nIn a **food delivery or cab app (Uber/Zomato)**, `watchPositionAsync()` updates the driver's moving pin on the map in real time."
    },
    {
      "id": "rn-3m-10",
      "number": 10,
      "marks": 3,
      "topic": "React Native Theory & Code",
      "question": "Given the following array of fruits, write a React Native program using the `FlatList` component to display all the fruits on the screen.\n\n**Requirements:**\n- Use the given array of fruits.\n- Use `FlatList` to render the data.\n- Display each fruit name inside a `View` component.\n\n```javascript\nconst fruits = [\n  { id: \"1\", name: \"Apple\" },\n  { id: \"2\", name: \"Banana\" },\n  { id: \"3\", name: \"Mango\" },\n  { id: \"4\", name: \"Orange\" },\n  { id: \"5\", name: \"Grapes\" }\n];\n```",
      "answer": "```jsx\nimport { View, Text, FlatList } from \"react-native\";\n\nconst fruits = [\n  { id: \"1\", name: \"Apple\" },\n  { id: \"2\", name: \"Banana\" },\n  { id: \"3\", name: \"Mango\" },\n  { id: \"4\", name: \"Orange\" },\n  { id: \"5\", name: \"Grapes\" },\n];\n\nexport default function FruitList() {\n  return (\n    <FlatList\n      data={fruits}\n      keyExtractor={(item) => item.id}\n      renderItem={({ item }) => (\n        <View style={{ padding: 12, borderBottomWidth: 1 }}>\n          <Text>{item.name}</Text>\n        </View>\n      )}\n    />\n  );\n}\n```"
    },
    {
      "id": "rn-3m-11",
      "number": 11,
      "marks": 3,
      "topic": "React Native Theory & Code",
      "question": "Write a React Native program using the `expo-network` package to display the device's current IP address and network connection status on the screen.\n\n**Requirements:**\n- Fetch the device's IP address using `getIpAddressAsync()`.\n- Fetch network information using `getNetworkStateAsync()`.\n- Display the IP address and connection status on the UI.",
      "answer": "```jsx\nimport { useEffect, useState } from \"react\";\nimport { View, Text } from \"react-native\";\nimport * as Network from \"expo-network\";\n\nexport default function NetworkInfoScreen() {\n  const [ip, setIp] = useState(\"Loading...\");\n  const [connected, setConnected] = useState<boolean | null>(null);\n\n  useEffect(() => {\n    async function loadNetwork() {\n      const ipAddr = await Network.getIpAddressAsync();\n      const state = await Network.getNetworkStateAsync();\n      setIp(ipAddr);\n      setConnected(Boolean(state.isConnected));\n    }\n    loadNetwork();\n  }, []);\n\n  return (\n    <View style={{ flex: 1, justifyContent: \"center\", padding: 20 }}>\n      <Text>IP Address: {ip}</Text>\n      <Text>Status: {connected ? \"Connected\" : \"Offline\"}</Text>\n    </View>\n  );\n}\n```"
    },
    {
      "id": "rn-3m-12",
      "number": 12,
      "marks": 3,
      "topic": "React Native Theory & Code",
      "question": "What is AsyncStorage in React Native? Write any two commonly used methods of AsyncStorage.",
      "answer": "**AsyncStorage** (`@react-native-async-storage/async-storage`) is a simple, asynchronous, persistent **key-value storage** system for saving small string data locally on the device (like user preferences, theme, or tokens).\n\n**Two Commonly Used Methods:**\n1. **`AsyncStorage.setItem(key, value)`:** Saves a string value under a key.\n2. **`AsyncStorage.getItem(key)`:** Retrieves the stored string value for a key (or `null` if missing)."
    },
    {
      "id": "rn-3m-13",
      "number": 13,
      "marks": 3,
      "topic": "React Native Theory & Code",
      "question": "What is the difference between local notifications and push notifications?",
      "answer": "| Feature | Local Notifications | Push Notifications |\n|---|---|---|\n| **Origin** | Scheduled and triggered **on the device itself** (no server needed) | Sent from a **remote backend server** via Expo Push / FCM / APNs |\n| **Internet Needed?** | **No** (works offline) | **Yes** (requires internet + device push token) |\n| **Examples** | Daily 8 AM alarm, pill reminder | WhatsApp message alert, order shipped update |"
    },
    {
      "id": "rn-3m-14",
      "number": 14,
      "marks": 3,
      "topic": "React Native Theory & Code",
      "question": "What is Expo Router? Write any three advantages of using Expo Router.",
      "answer": "**Expo Router** is a **file-based navigation framework** for React Native (similar to Next.js App Router), where files inside the `app/` folder automatically become app screens.\n\n**Three Advantages:**\n1. **Automatic File-Based Routes:** No manual route registration—`app/about.js` automatically becomes `/about`.\n2. **Built-in Deep Linking:** Every screen automatically gets a shareable URL link.\n3. **Easy Layouts & Typed Navigation:** Supports `_layout.js` for Stack, Tabs, and Drawer, plus `<Link>` and `useRouter()`."
    },
    {
      "id": "rn-3m-15",
      "number": 15,
      "marks": 3,
      "topic": "React Native Theory & Code",
      "question": "Explain the purpose of the `getCurrentPositionAsync()` method in Expo Location.",
      "answer": "**`Location.getCurrentPositionAsync(options)`** is an asynchronous method in `expo-location` that fetches a **single, up-to-date GPS reading** of the device's current location (after foreground permission is granted).\n\n- It returns a location object containing `coords.latitude`, `coords.longitude`, `coords.altitude`, and `coords.speed`.\n- *Use case:* Pinning a user's current address once during checkout or weather lookup."
    },
    {
      "id": "rn-3m-16",
      "number": 16,
      "marks": 3,
      "topic": "React Native Theory & Code",
      "question": "What is biometric authentication? Name any two biometric authentication types supported by mobile devices.",
      "answer": "**Biometric Authentication** verifies a user's identity using unique physical traits instead of typing a password (implemented via `expo-local-authentication`).\n\n**Two Supported Biometric Types:**\n1. **Fingerprint Recognition** (Touch ID / Android Fingerprint)\n2. **Facial Recognition** (Face ID / Android Face Unlock)"
    },
    {
      "id": "rn-3m-17",
      "number": 17,
      "marks": 3,
      "topic": "React Native Theory & Code",
      "question": "Write any three commonly used methods of the Expo Camera package.",
      "answer": "Three commonly used methods in **`expo-camera`**:\n\n1. **`useCameraPermissions()`:** Hook returning `[permission, requestPermission]` to check and ask camera access.\n2. **`cameraRef.current.takePictureAsync()`:** Captures a photo and returns its image `uri` (plus width/height).\n3. **`cameraRef.current.recordAsync()` / `stopRecording()`:** Starts and stops video recording."
    },
    {
      "id": "rn-3m-18",
      "number": 18,
      "marks": 3,
      "topic": "React Native Theory & Code",
      "question": "Differentiate between geocoding and reverse geocoding with one example of each.",
      "answer": "| Feature | Geocoding (`geocodeAsync`) | Reverse Geocoding (`reverseGeocodeAsync`) |\n|---|---|---|\n| **Input → Output** | Human address → Latitude & Longitude | Latitude & Longitude → Human address |\n| **Example** | `\"Taj Mahal, Agra\"` → `{ latitude: 27.1751, longitude: 78.0421 }` | `{ latitude: 27.1751, longitude: 78.0421 }` → `\"Agra, Uttar Pradesh, India\"` |"
    },
    {
      "id": "rn-3m-19",
      "number": 19,
      "marks": 3,
      "topic": "React Native Theory & Code",
      "question": "What is the purpose of `getLastKnownPositionAsync()` in Expo Location?",
      "answer": "**`Location.getLastKnownPositionAsync()`** quickly returns the **most recently cached GPS location** already stored on the device, without turning on the GPS hardware for a fresh scan.\n\n- **Benefit:** Much **faster** and uses **less battery** than `getCurrentPositionAsync()`.\n- **Note:** Returns `null` if no previous location is cached."
    },
    {
      "id": "rn-3m-20",
      "number": 20,
      "marks": 3,
      "topic": "React Native Theory & Code",
      "question": "What is the purpose of the `expo-clipboard` package in React Native?",
      "answer": "**`expo-clipboard`** lets a React Native app **read from and write to the device's system clipboard** (copy/paste).\n\n- Common uses: Copying referral codes, OTPs, links, or pasting text into inputs using `setStringAsync()` and `getStringAsync()`."
    },
    {
      "id": "rn-3m-21",
      "number": 21,
      "marks": 3,
      "topic": "React Native Theory & Code",
      "question": "Differentiate between synchronous and asynchronous operations in React Native with one example.",
      "answer": "| Feature | Synchronous Operation | Asynchronous Operation |\n|---|---|---|\n| **Execution** | Runs line-by-line and **blocks** until finished | Runs in background (`Promise` / `async-await`) without freezing the UI |\n| **Example** | `const sum = 2 + 3;` or `StyleSheet.create({...})` | `await AsyncStorage.getItem(\"user\")` or `await fetch(url)` |"
    },
    {
      "id": "rn-3m-22",
      "number": 22,
      "marks": 3,
      "topic": "React Native Theory & Code",
      "question": "What is the purpose of the `Share` API in React Native?",
      "answer": "The **`Share` API** (from `react-native`) opens the device's **native OS share sheet** (WhatsApp, Email, Messages, Copy, etc.) so users can easily share text messages or URLs from your app.\n\n- **Method:** `await Share.share({ message: \"Check this out!\", url: \"https://example.com\" })`."
    }
  ],
  "sixMarks": [
    {
      "id": "rn-6m-1",
      "number": 1,
      "marks": 6,
      "topic": "React Native Apps & APIs",
      "question": "Explain how to implement Contacts functionality in React Native using `expo-contacts`. Describe the process of requesting contact permissions and explain any four important contact properties.",
      "answer": "### Implementing Contacts with `expo-contacts`\n\n`expo-contacts` lets an app read and manage the user's phone address book safely after getting permission.\n\n```text\nRequest Permission ──► Granted? ──(Yes)──► getContactsAsync({ fields }) ──► Render in UI\n                           │\n                         (No) ──► Show \"Permission Denied\" message\n```\n\n### 1. Requesting Contact Permissions\nBefore reading contacts, always call `Contacts.requestPermissionsAsync()`:\n```tsx\nimport * as Contacts from \"expo-contacts\";\n\nconst { status } = await Contacts.requestPermissionsAsync();\nif (status === \"granted\") {\n  const { data } = await Contacts.getContactsAsync({\n    fields: [Contacts.Fields.Name, Contacts.Fields.PhoneNumbers, Contacts.Fields.Emails],\n  });\n}\n```\n- You can pass `fields` to request only the properties you need (faster and lighter).\n\n### 2. Four Important Contact Properties\n1. **`id`:** Unique string identifier for each contact (ideal for `FlatList` `keyExtractor`).\n2. **`name`:** Full display name of the contact (e.g., `\"Aarav Patel\"`).\n3. **`phoneNumbers`:** An array of phone objects (`contact.phoneNumbers?.[0]?.number`), since one person can have mobile, home, and work numbers.\n4. **`emails`:** An array of email objects (`contact.emails?.[0]?.email`), along with optional `image` (avatar URI) and `birthday`."
    },
    {
      "id": "rn-6m-2",
      "number": 2,
      "marks": 6,
      "topic": "React Native Apps & APIs",
      "question": "Write a React Native program using the Share API to share a text message and a URL when the user clicks a button.\n\n**Requirements:**\n- Display a button labeled **Share**.\n- When the button is pressed, open the native sharing interface.\n- Share a suitable text message and URL.",
      "answer": "```jsx\nimport { View, Button, Alert, Share } from \"react-native\";\n\nexport default function ShareExample() {\n  async function handleShare() {\n    try {\n      await Share.share({\n        message: \"Check out our Semester 3 Exam Prep Notes: https://github.com/jaintulya\",\n        url: \"https://github.com/jaintulya\",\n      });\n    } catch (err) {\n      Alert.alert(\"Error\", \"Could not open share dialog\");\n    }\n  }\n\n  return (\n    <View style={{ flex: 1, justifyContent: \"center\", alignItems: \"center\" }}>\n      <Button title=\"Share\" onPress={handleShare} />\n    </View>\n  );\n}\n```"
    },
    {
      "id": "rn-6m-3",
      "number": 3,
      "marks": 6,
      "topic": "React Native Apps & APIs",
      "question": "Explain Local Authentication in React Native using Expo Local Authentication. Describe biometric authentication, its types, and the steps involved in implementing it.",
      "answer": "### Local Authentication (`expo-local-authentication`)\n\n**Biometric Authentication** verifies a user's identity using physical traits (fingerprint, face, or iris) instead of typing passwords.\n\n```text\n1. hasHardwareAsync() ──► 2. isEnrolledAsync() ──► 3. authenticateAsync() ──► Result (success/fail)\n```\n\n### Supported Biometric Types\nChecked via `LocalAuthentication.supportedAuthenticationTypesAsync()`:\n1. **Fingerprint (`FINGERPRINT`):** Touch ID / Android Fingerprint sensor.\n2. **Facial Recognition (`FACIAL_RECOGNITION`):** Face ID / Android Face Unlock.\n3. **Iris (`IRIS`):** Iris scanner on supported Android devices.\n\n### Steps to Implement Local Authentication\n1. **Check Hardware Support:**\n   ```ts\n   const hasHardware = await LocalAuthentication.hasHardwareAsync();\n   ```\n2. **Check Enrollment (User registered a finger/face in OS Settings):**\n   ```ts\n   const isEnrolled = await LocalAuthentication.isEnrolledAsync();\n   ```\n3. **Trigger Authentication Prompt:**\n   ```ts\n   const result = await LocalAuthentication.authenticateAsync({\n     promptMessage: \"Unlock Secret Notes\",\n     fallbackLabel: \"Use Passcode\",\n   });\n   if (result.success) {\n     // Grant access\n   }\n   ```\n4. **Handle Fallback:** If biometrics aren't set up or fail, fall back to device PIN or app password."
    },
    {
      "id": "rn-6m-4",
      "number": 4,
      "marks": 6,
      "topic": "React Native Apps & APIs",
      "question": "Create a Camera Application using Expo Camera.\n\n**Requirements:**\n- Request camera permissions from the user.\n- Display the camera preview using `CameraView`.\n- Switch between Front Camera and Back Camera.\n- Capture a picture using the camera.\n- Display the captured picture below the camera preview.\n- Use React Native State to manage camera properties and the captured image URI.",
      "answer": "```jsx\nimport { useRef, useState } from \"react\";\nimport { View, Text, Button, Image, StyleSheet } from \"react-native\";\nimport { CameraView, useCameraPermissions } from \"expo-camera\";\n\nexport default function CameraApp() {\n  const [permission, requestPermission] = useCameraPermissions();\n  const [facing, setFacing] = useState(\"back\");\n  const [photoUri, setPhotoUri] = useState(null);\n  const cameraRef = useRef(null);\n\n  if (!permission) return <View />;\n  if (!permission.granted) {\n    return (\n      <View style={styles.center}>\n        <Text>Camera permission is required</Text>\n        <Button title=\"Grant Permission\" onPress={requestPermission} />\n      </View>\n    );\n  }\n\n  async function takePicture() {\n    if (cameraRef.current) {\n      const photo = await cameraRef.current.takePictureAsync();\n      setPhotoUri(photo.uri);\n    }\n  }\n\n  return (\n    <View style={styles.container}>\n      <CameraView ref={cameraRef} style={styles.camera} facing={facing} />\n      <View style={styles.row}>\n        <Button\n          title=\"Flip Camera\"\n          onPress={() => setFacing((f) => (f === \"back\" ? \"front\" : \"back\"))}\n        />\n        <Button title=\"Capture\" onPress={takePicture} />\n      </View>\n      {photoUri && <Image source={{ uri: photoUri }} style={styles.preview} />}\n    </View>\n  );\n}\n\nconst styles = StyleSheet.create({\n  container: { flex: 1, padding: 12, gap: 10 },\n  center: { flex: 1, justifyContent: \"center\", alignItems: \"center\" },\n  camera: { flex: 1, borderRadius: 10, overflow: \"hidden\" },\n  row: { flexDirection: \"row\", justifyContent: \"space-around\" },\n  preview: { height: 180, borderRadius: 10 },\n});\n```"
    },
    {
      "id": "rn-6m-5",
      "number": 5,
      "marks": 6,
      "topic": "React Native Apps & APIs",
      "question": "Explain navigation in React Native. Describe Stack Navigation, Tab Navigation, and Drawer Navigation with their differences.",
      "answer": "### Navigation in React Native (Expo Router)\n\nNavigation allows users to move cleanly between screens while managing screen history and shared UI chrome.\n\n### 1. Stack Navigation (`<Stack />`)\n- Works like a **stack of cards**: pushing a new screen places it on top; pressing Back pops it off.\n- Best for drill-down flows (List → Details, Login → OTP).\n\n### 2. Tab Navigation (`<Tabs />`)\n- Displays a persistent **bottom tab bar** for switching directly between top-level sections (Home, Search, Profile).\n- Each tab keeps its own state when you switch tabs.\n\n### 3. Drawer Navigation (`<Drawer />`)\n- Displays a **slide-out side menu** from the left/right edge (hamburger icon or swipe).\n- Best when an app has many categories or settings links (e.g., Gmail).\n\n```text\nSTACK (Push / Pop)          TABS (Bottom Bar)          DRAWER (Side Menu)\n[ Details ]                 ┌──────────────────┐       ┌────────┬──────────┐\n    ▲                       │  Active Screen   │       │ Menu   │  Screen  │\n[ Home    ]                 ├────┬──────┬──────┤       │ • Home │          │\n                            │Home│Search│Profle│       │ • Sett │          │\n                            └────┴──────┴──────┘       └────────┴──────────┘\n```\n\n### Comparison Table\n\n| Feature | Stack Navigation | Tab Navigation | Drawer Navigation |\n|---|---|---|---|\n| **UI Pattern** | Top header + Back arrow | Bottom tab bar | Slide-out side menu |\n| **Expo Router Import** | `expo-router` (`Stack`) | `expo-router` (`Tabs`) | `expo-router/drawer` (`Drawer`) |\n| **Best Use Case** | Step-by-step / detail pages | 3–5 main app sections | 6+ links, filters, settings |"
    },
    {
      "id": "rn-6m-6",
      "number": 6,
      "marks": 6,
      "topic": "React Native Apps & APIs",
      "question": "Write a React Native program using `expo-notifications` to schedule a daily local notification at 8:00 AM. The notification should automatically appear every day at the scheduled time.\n\n**Requirements:**\n- Request notification permissions from the user.\n- Schedule a daily notification at 8:00 AM.\n- Display a suitable notification title and message.\n- Use `useState` to manage the notification scheduling status.\n- Display a success message when the notification is scheduled successfully.",
      "answer": "```jsx\nimport { useState } from \"react\";\nimport { View, Text, Button } from \"react-native\";\nimport * as Notifications from \"expo-notifications\";\n\nNotifications.setNotificationHandler({\n  handleNotification: async () => ({\n    shouldShowAlert: true,\n    shouldPlaySound: true,\n    shouldSetBadge: false,\n  }),\n});\n\nexport default function DailyReminderScreen() {\n  const [status, setStatus] = useState(\"\");\n\n  async function scheduleDaily() {\n    const { status: perm } = await Notifications.requestPermissionsAsync();\n    if (perm !== \"granted\") {\n      setStatus(\"Notification permission denied.\");\n      return;\n    }\n\n    await Notifications.scheduleNotificationAsync({\n      content: {\n        title: \"Good Morning!\",\n        body: \"Time for your 8:00 AM daily study check-in.\",\n      },\n      trigger: {\n        type: Notifications.SchedulableTriggerInputTypes.DAILY,\n        hour: 8,\n        minute: 0,\n      },\n    });\n    setStatus(\"Daily notification scheduled for 8:00 AM!\");\n  }\n\n  return (\n    <View style={{ flex: 1, justifyContent: \"center\", padding: 20, gap: 12 }}>\n      <Button title=\"Schedule 8:00 AM Reminder\" onPress={scheduleDaily} />\n      {status !== \"\" && <Text>{status}</Text>}\n    </View>\n  );\n}\n```"
    },
    {
      "id": "rn-6m-7",
      "number": 7,
      "marks": 6,
      "topic": "React Native Apps & APIs",
      "question": "Explain the Expo Location package in React Native. Describe its permission handling, commonly used methods, and the difference between geocoding and reverse geocoding with examples.",
      "answer": "### `expo-location` Package Overview\n\n`expo-location` lets React Native apps read GPS coordinates, track movement, and convert coordinates to addresses.\n\n### 1. Permission Handling\n- **Foreground Permission:** Needed while the app is open on screen:\n  ```ts\n  const { status } = await Location.requestForegroundPermissionsAsync();\n  if (status !== \"granted\") return; // Handle denied safely\n  ```\n- **Background Permission:** `requestBackgroundPermissionsAsync()` if tracking continues when minimized.\n\n### 2. Commonly Used Methods\n1. **`getCurrentPositionAsync()`:** Fetches current latitude and longitude once.\n2. **`getLastKnownPositionAsync()`:** Quickly reads the cached last GPS fix (saves battery).\n3. **`watchPositionAsync(options, callback)`:** Streams live location updates as the user moves (returns a subscription with `.remove()`).\n\n### 3. Geocoding vs. Reverse Geocoding\n\n| Operation | Method | Input → Output | Example |\n|---|---|---|---|\n| **Geocoding** | `Location.geocodeAsync(addr)` | Address string → Coordinates | `\"Mumbai\"` → `{ latitude: 19.076, longitude: 72.877 }` |\n| **Reverse Geocoding** | `Location.reverseGeocodeAsync(coords)` | Coordinates → Address fields | `{ lat: 19.076, lng: 72.877 }` → `{ city: \"Mumbai\", country: \"India\" }` |"
    },
    {
      "id": "rn-6m-8",
      "number": 8,
      "marks": 6,
      "topic": "React Native Apps & APIs",
      "question": "Explain how to implement Camera functionality in React Native using Expo Camera. Describe camera permissions and any four important camera properties.",
      "answer": "### Implementing Camera with `expo-camera`\n\n```text\nuseCameraPermissions() ──► Grant? ──► Render <CameraView ref={cameraRef} />\n                                              │\n                                  takePictureAsync() / recordAsync()\n```\n\n### 1. Camera Permission Handling\nUse the `useCameraPermissions()` hook from `expo-camera`:\n```tsx\nconst [permission, requestPermission] = useCameraPermissions();\nif (!permission?.granted) {\n  return <Button title=\"Allow Camera\" onPress={requestPermission} />;\n}\n```\n\n### 2. Four Important Camera Props & Methods (`<CameraView>`)\n1. **`facing` (`\"back\"` | `\"front\"`):** Switches between the rear camera and selfie camera.\n2. **`flash` (`\"off\"` | `\"on\"` | `\"auto\"`):** Controls camera flash during photo capture.\n3. **`zoom` (`0` to `1`):** Controls digital zoom level (`0` = normal, `1` = max zoom).\n4. **`takePictureAsync()`** *(method on `cameraRef.current`)*: Captures a photo and returns `{ uri, width, height }` (along with `enableTorch` boolean prop for flashlight)."
    },
    {
      "id": "rn-6m-9",
      "number": 9,
      "marks": 6,
      "topic": "React Native Apps & APIs",
      "question": "Explain how to implement file handling in React Native using Expo File System. Describe the purpose of the document directory and cache directory, and explain any four commonly used file operations.",
      "answer": "### File Handling in Expo (`expo-file-system`)\n\nThe modern `expo-file-system` API uses `Paths`, `File`, and `Directory` classes to manage local storage cleanly.\n\n### Document Directory vs. Cache Directory\n\n| Directory | Purpose | When Cleared? |\n|---|---|---|\n| **`Paths.document`** | Stores **permanent user files** (saved notes, PDFs, downloads) | Never deleted automatically by OS |\n| **`Paths.cache`** | Stores **temporary/re-creatable files** (image thumbnails, temp API cache) | OS may auto-delete when storage is low |\n\n### Four Commonly Used File Operations\n\n```ts\nimport { File, Directory, Paths } from \"expo-file-system\";\n\nconst file = new File(Paths.document, \"notes.txt\");\n```\n\n1. **Write to a File (`file.write`):**\n   ```ts\n   file.write(\"Hello React Native!\");\n   ```\n2. **Read from a File (`file.text()`):**\n   ```ts\n   if (file.exists) {\n     const content = await file.text();\n   }\n   ```\n3. **Delete a File (`file.delete()`):**\n   ```ts\n   if (file.exists) file.delete();\n   ```\n4. **Download a Remote File (`File.downloadFileAsync()`):**\n   ```ts\n   const downloaded = await File.downloadFileAsync(\n     \"https://example.com/sample.pdf\",\n     new Directory(Paths.document)\n   );\n   ```"
    },
    {
      "id": "rn-6m-10",
      "number": 10,
      "marks": 6,
      "topic": "React Native Apps & APIs",
      "question": "Write a React Native program using AsyncStorage to store a user's name and email address. Retrieve the saved information and display it on the screen.\n\n**Requirements:**\n- Provide TextInput fields for name and email.\n- Store the entered information using AsyncStorage.\n- Retrieve the stored information when the screen loads.\n- Display the saved name and email on the screen.\n- Use suitable AsyncStorage methods.",
      "answer": "```jsx\nimport { useEffect, useState } from \"react\";\nimport { View, Text, TextInput, Button, StyleSheet } from \"react-native\";\nimport AsyncStorage from \"@react-native-async-storage/async-storage\";\n\nexport default function ProfileStorageScreen() {\n  const [name, setName] = useState(\"\");\n  const [email, setEmail] = useState(\"\");\n  const [saved, setSaved] = useState({ name: \"\", email: \"\" });\n\n  useEffect(() => {\n    async function loadSaved() {\n      const n = await AsyncStorage.getItem(\"user_name\");\n      const e = await AsyncStorage.getItem(\"user_email\");\n      if (n || e) setSaved({ name: n || \"\", email: e || \"\" });\n    }\n    loadSaved();\n  }, []);\n\n  async function saveData() {\n    await AsyncStorage.setItem(\"user_name\", name);\n    await AsyncStorage.setItem(\"user_email\", email);\n    setSaved({ name, email });\n  }\n\n  return (\n    <View style={styles.container}>\n      <TextInput style={styles.input} placeholder=\"Enter Name\" value={name} onChangeText={setName} />\n      <TextInput style={styles.input} placeholder=\"Enter Email\" value={email} onChangeText={setEmail} />\n      <Button title=\"Save Details\" onPress={saveData} />\n      <Text style={styles.result}>Saved Name: {saved.name}</Text>\n      <Text style={styles.result}>Saved Email: {saved.email}</Text>\n    </View>\n  );\n}\n\nconst styles = StyleSheet.create({\n  container: { flex: 1, padding: 20, justifyContent: \"center\", gap: 10 },\n  input: { borderWidth: 1, borderColor: \"#ccc\", padding: 10, borderRadius: 6 },\n  result: { fontSize: 16, marginTop: 6 },\n});\n```"
    },
    {
      "id": "rn-6m-11",
      "number": 11,
      "marks": 6,
      "topic": "React Native Apps & APIs",
      "question": "Explain how to implement push notifications in React Native using Expo Notifications. Describe the permission process, notification token, and the basic steps required to receive a push notification.",
      "answer": "### Implementing Push Notifications with `expo-notifications`\n\n```text\n1. Ask Permission ──► 2. Get Expo Push Token ──► 3. Send Token to Backend\n                                                         │\n5. App Listener Receives ◄── 4. Backend Sends via Expo Push / FCM / APNs\n```\n\n### 1. Permission Process (and Android Channel)\n- On Android 8+, create a notification channel first (`setNotificationChannelAsync`).\n- Request permission using `Notifications.requestPermissionsAsync()`:\n  ```ts\n  const { status } = await Notifications.requestPermissionsAsync();\n  if (status !== \"granted\") return;\n  ```\n\n### 2. Getting the Notification Push Token\nEvery physical device gets a unique **Expo Push Token** (does not work on simulators/emulators):\n```ts\nconst tokenData = await Notifications.getExpoPushTokenAsync({ projectId: \"YOUR_PROJECT_ID\" });\nconst pushToken = tokenData.data; // ExponentPushToken[xxxxxx]\n```\nSend `pushToken` to your backend server and save it in the database against the user.\n\n### 3. Receiving & Handling Push Notifications\n1. **Configure foreground display** with `Notifications.setNotificationHandler(...)`.\n2. **Listen for incoming notifications** while app is open:\n   ```ts\n   Notifications.addNotificationReceivedListener((notification) => {\n     console.log(\"Received:\", notification.request.content.title);\n   });\n   ```\n3. **Listen for user taps** with `addNotificationResponseReceivedListener(...)` to navigate to the relevant screen."
    },
    {
      "id": "rn-6m-12",
      "number": 12,
      "marks": 6,
      "topic": "React Native Apps & APIs",
      "question": "Write a React Native program that allows a user to select an image from the device gallery using Expo ImagePicker and display the selected image on the screen.\n\n**Requirements:**\n- Request media library permissions where required.\n- Open the device gallery when the user presses a button.\n- Allow the user to select an image.\n- Store the selected image URI using `useState`.\n- Display the selected image on the screen.",
      "answer": "```jsx\nimport { useState } from \"react\";\nimport { View, Button, Image, Alert, StyleSheet } from \"react-native\";\nimport * as ImagePicker from \"expo-image-picker\";\n\nexport default function GalleryPickerScreen() {\n  const [imageUri, setImageUri] = useState(null);\n\n  async function pickImage() {\n    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();\n    if (status !== \"granted\") {\n      Alert.alert(\"Permission Denied\", \"Gallery access is required.\");\n      return;\n    }\n\n    const result = await ImagePicker.launchImageLibraryAsync({\n      mediaTypes: [\"images\"],\n      allowsEditing: true,\n      quality: 1,\n    });\n\n    if (!result.canceled) {\n      setImageUri(result.assets[0].uri);\n    }\n  }\n\n  return (\n    <View style={styles.container}>\n      <Button title=\"Pick Image from Gallery\" onPress={pickImage} />\n      {imageUri && <Image source={{ uri: imageUri }} style={styles.image} />}\n    </View>\n  );\n}\n\nconst styles = StyleSheet.create({\n  container: { flex: 1, justifyContent: \"center\", alignItems: \"center\", gap: 16 },\n  image: { width: 240, height: 240, borderRadius: 12 },\n});\n```"
    },
    {
      "id": "rn-6m-13",
      "number": 13,
      "marks": 6,
      "topic": "React Native Apps & APIs",
      "question": "Explain how to implement device contacts in React Native using Expo Contacts. Describe how to fetch contacts, display them using `FlatList`, and handle the required permissions.",
      "answer": "### Fetching & Displaying Device Contacts (`expo-contacts` + `FlatList`)\n\n1. **Request Permission:** Call `Contacts.requestPermissionsAsync()`. Handle `\"denied\"` gracefully with a message.\n2. **Fetch Contacts:** Call `Contacts.getContactsAsync({ fields: [Contacts.Fields.Name, Contacts.Fields.PhoneNumbers] })`.\n3. **Render with `FlatList`:** Pass the returned `data` array to `FlatList` with `keyExtractor={(item) => item.id}`.\n\n### Clean Complete Example\n```jsx\nimport { useEffect, useState } from \"react\";\nimport { View, Text, FlatList } from \"react-native\";\nimport * as Contacts from \"expo-contacts\";\n\nexport default function ContactsScreen() {\n  const [contacts, setContacts] = useState([]);\n  const [error, setError] = useState(\"\");\n\n  useEffect(() => {\n    async function loadContacts() {\n      const { status } = await Contacts.requestPermissionsAsync();\n      if (status !== \"granted\") {\n        setError(\"Contacts permission denied.\");\n        return;\n      }\n      const { data } = await Contacts.getContactsAsync({\n        fields: [Contacts.Fields.Name, Contacts.Fields.PhoneNumbers],\n      });\n      setContacts(data);\n    }\n    loadContacts();\n  }, []);\n\n  if (error) return <Text style={{ padding: 20 }}>{error}</Text>;\n\n  return (\n    <FlatList\n      data={contacts}\n      keyExtractor={(item) => item.id}\n      ListEmptyComponent={<Text style={{ padding: 20 }}>No contacts found.</Text>}\n      renderItem={({ item }) => (\n        <View style={{ padding: 12, borderBottomWidth: 1 }}>\n          <Text style={{ fontWeight: \"bold\" }}>{item.name}</Text>\n          <Text>{item.phoneNumbers?.[0]?.number || \"No phone number\"}</Text>\n        </View>\n      )}\n    />\n  );\n}\n```"
    },
    {
      "id": "rn-6m-14",
      "number": 14,
      "marks": 6,
      "topic": "React Native Apps & APIs",
      "question": "Write a React Native program using `expo-location` to fetch and display the device's current latitude and longitude.\n\n**Requirements:**\n- Request foreground location permissions.\n- Fetch the current location using `getCurrentPositionAsync()`.\n- Store latitude and longitude using `useState`.\n- Display both coordinates on the screen.\n- Display a suitable message if permission is denied.",
      "answer": "```jsx\nimport { useState } from \"react\";\nimport { View, Text, Button, StyleSheet } from \"react-native\";\nimport * as Location from \"expo-location\";\n\nexport default function CurrentLocationScreen() {\n  const [coords, setCoords] = useState(null);\n  const [statusMsg, setStatusMsg] = useState(\"\");\n\n  async function fetchLocation() {\n    setStatusMsg(\"Requesting location...\");\n    const { status } = await Location.requestForegroundPermissionsAsync();\n    if (status !== \"granted\") {\n      setStatusMsg(\"Permission to access location was denied.\");\n      return;\n    }\n\n    const location = await Location.getCurrentPositionAsync({});\n    setCoords(location.coords);\n    setStatusMsg(\"Location fetched successfully.\");\n  }\n\n  return (\n    <View style={styles.container}>\n      <Button title=\"Get Current Location\" onPress={fetchLocation} />\n      {statusMsg !== \"\" && <Text>{statusMsg}</Text>}\n      {coords && (\n        <View>\n          <Text>Latitude: {coords.latitude}</Text>\n          <Text>Longitude: {coords.longitude}</Text>\n        </View>\n      )}\n    </View>\n  );\n}\n\nconst styles = StyleSheet.create({\n  container: { flex: 1, justifyContent: \"center\", alignItems: \"center\", padding: 20, gap: 12 },\n});\n```"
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
              "explanation": "TextInput with the multiline prop accepts multi-line text input."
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
              "explanation": "LocalAuthentication.authenticateAsync() prompts fingerprint / Face ID / passcode."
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
              "explanation": "expo-network provides network connection state, IP address, and airplane mode checks."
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
              "explanation": "onLongPress fires when the user holds down a Pressable."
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
              "explanation": "AsyncStorage.setItem(key, value) saves a string value under a key."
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
              "explanation": "expo-location handles GPS coordinates, tracking, and geocoding."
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
              "explanation": "router.replace() replaces the current login screen so pressing Back won't return to login."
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
              "explanation": "Tabs from expo-router creates bottom tab navigation."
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
              "explanation": "Contacts.getContactsAsync() retrieves device contacts after permission is granted."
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
              "explanation": "expo-file-system provides File, Directory, and Paths for local file operations."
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
              "explanation": "CameraView from expo-camera displays the live camera preview."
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
              "explanation": "reverseGeocodeAsync({ latitude, longitude }) turns coordinates into a readable street/city address."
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
              "answer": "| Feature | `ScrollView` | `FlatList` |\n|---|---|---|\n| **Rendering** | Renders **all child items at once** | **Lazy rendering** — renders only items visible on screen |\n| **Performance** | Slow & high memory for large data | Fast & memory-efficient for hundreds/thousands of items |\n| **Best For** | Small fixed content (forms, short pages) | Dynamic or large data lists (`data` + `renderItem`) |",
              "isOrOption": false
            },
            {
              "id": "rn-sp-1-Q.2-b",
              "label": "Q.2 (b)",
              "marks": 3,
              "question": "What is the purpose of the `keyExtractor` prop in FlatList?\nExplain with a suitable example.",
              "answer": "The **`keyExtractor`** prop tells `FlatList` how to extract a **unique string key** for every item in the `data` array so React can track added, updated, or deleted rows efficiently without re-rendering the entire list.\n\n```jsx\n<FlatList\n  data={users}\n  keyExtractor={(item) => item.id}\n  renderItem={({ item }) => <Text>{item.name}</Text>}\n/>\n```",
              "isOrOption": false
            },
            {
              "id": "rn-sp-1-Q.2-c",
              "label": "Q.2 (c)",
              "marks": 6,
              "question": "Explain how to implement Contacts functionality in React Native using Expo Contacts.\nDescribe permission handling and explain any four commonly used contact properties or methods.",
              "answer": "### Implementing Contacts with `expo-contacts`\n\n`expo-contacts` lets an app read and manage the user's phone address book safely after getting permission.\n\n```text\nRequest Permission ──► Granted? ──(Yes)──► getContactsAsync({ fields }) ──► Render in UI\n                           │\n                         (No) ──► Show \"Permission Denied\" message\n```\n\n### 1. Requesting Contact Permissions\nBefore reading contacts, always call `Contacts.requestPermissionsAsync()`:\n```tsx\nimport * as Contacts from \"expo-contacts\";\n\nconst { status } = await Contacts.requestPermissionsAsync();\nif (status === \"granted\") {\n  const { data } = await Contacts.getContactsAsync({\n    fields: [Contacts.Fields.Name, Contacts.Fields.PhoneNumbers, Contacts.Fields.Emails],\n  });\n}\n```\n- You can pass `fields` to request only the properties you need (faster and lighter).\n\n### 2. Four Important Contact Properties\n1. **`id`:** Unique string identifier for each contact (ideal for `FlatList` `keyExtractor`).\n2. **`name`:** Full display name of the contact (e.g., `\"Aarav Patel\"`).\n3. **`phoneNumbers`:** An array of phone objects (`contact.phoneNumbers?.[0]?.number`), since one person can have mobile, home, and work numbers.\n4. **`emails`:** An array of email objects (`contact.emails?.[0]?.email`), along with optional `image` (avatar URI) and `birthday`.",
              "isOrOption": false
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
              "answer": "**AsyncStorage** (`@react-native-async-storage/async-storage`) is a simple, asynchronous, persistent **key-value storage** system for saving small string data locally on the device (like user preferences, theme, or tokens).\n\n**Three Commonly Used Methods:**\n1. **`AsyncStorage.setItem(key, value)`:** Saves a string value under a key.\n2. **`AsyncStorage.getItem(key)`:** Retrieves the stored string value for a key (or `null` if missing).\n3. **`AsyncStorage.removeItem(key)`:** Deletes the stored entry for the given key.",
              "isOrOption": false
            },
            {
              "id": "rn-sp-1-Q.3-b",
              "label": "Q.3 (b)",
              "marks": 3,
              "question": "Explain the purpose of `KeyboardAvoidingView` in React Native.\nWhen is it useful in a mobile application?",
              "answer": "**`KeyboardAvoidingView`** is a container component that automatically adjusts its height, position, or bottom padding when the device's on-screen keyboard opens.\n\n**When it is useful:**\n- On **Login, Signup, Chat, or Checkout forms** where `TextInput` fields near the bottom of the screen would otherwise be hidden behind the virtual keyboard.",
              "isOrOption": false
            },
            {
              "id": "rn-sp-1-Q.3-c",
              "label": "Q.3 (c)",
              "marks": 6,
              "question": "Explain navigation in React Native.\nDescribe Stack Navigation, Tab Navigation, and Drawer Navigation with their differences.",
              "answer": "### Navigation in React Native (Expo Router)\n\nNavigation allows users to move cleanly between screens while managing screen history and shared UI chrome.\n\n### 1. Stack Navigation (`<Stack />`)\n- Works like a **stack of cards**: pushing a new screen places it on top; pressing Back pops it off.\n- Best for drill-down flows (List → Details, Login → OTP).\n\n### 2. Tab Navigation (`<Tabs />`)\n- Displays a persistent **bottom tab bar** for switching directly between top-level sections (Home, Search, Profile).\n- Each tab keeps its own state when you switch tabs.\n\n### 3. Drawer Navigation (`<Drawer />`)\n- Displays a **slide-out side menu** from the left/right edge (hamburger icon or swipe).\n- Best when an app has many categories or settings links (e.g., Gmail).\n\n```text\nSTACK (Push / Pop)          TABS (Bottom Bar)          DRAWER (Side Menu)\n[ Details ]                 ┌──────────────────┐       ┌────────┬──────────┐\n    ▲                       │  Active Screen   │       │ Menu   │  Screen  │\n[ Home    ]                 ├────┬──────┬──────┤       │ • Home │          │\n                            │Home│Search│Profle│       │ • Sett │          │\n                            └────┴──────┴──────┘       └────────┴──────────┘\n```\n\n### Comparison Table\n\n| Feature | Stack Navigation | Tab Navigation | Drawer Navigation |\n|---|---|---|---|\n| **UI Pattern** | Top header + Back arrow | Bottom tab bar | Slide-out side menu |\n| **Expo Router Import** | `expo-router` (`Stack`) | `expo-router` (`Tabs`) | `expo-router/drawer` (`Drawer`) |\n| **Best Use Case** | Step-by-step / detail pages | 3–5 main app sections | 6+ links, filters, settings |",
              "isOrOption": false
            },
            {
              "id": "rn-sp-1-Q.3-c-or",
              "label": "Q.3 (c) [OR]",
              "marks": 6,
              "question": "Create a Local Notes Application using Expo File System.\n\n**Requirements:**\n- Allow the user to enter a note using a TextInput.\n- Save the note as a text file in the application's document directory.\n- Read and display the saved note on the screen.\n- Provide a button to delete the saved note.\n- Use React Native state to manage the note text and status messages.",
              "answer": "```jsx\nimport { useState } from \"react\";\nimport { View, Text, TextInput, Button, StyleSheet } from \"react-native\";\nimport { File, Paths } from \"expo-file-system\";\n\nconst noteFile = new File(Paths.document, \"my_note.txt\");\n\nexport default function LocalNotesApp() {\n  const [noteInput, setNoteInput] = useState(\"\");\n  const [savedNote, setSavedNote] = useState(\"\");\n  const [status, setStatus] = useState(\"\");\n\n  function saveNote() {\n    noteFile.write(noteInput);\n    setStatus(\"Note saved!\");\n  }\n\n  async function readNote() {\n    if (!noteFile.exists) {\n      setStatus(\"No saved note found.\");\n      setSavedNote(\"\");\n      return;\n    }\n    const text = await noteFile.text();\n    setSavedNote(text);\n    setStatus(\"Note loaded!\");\n  }\n\n  function deleteNote() {\n    if (noteFile.exists) {\n      noteFile.delete();\n      setSavedNote(\"\");\n      setStatus(\"Note deleted.\");\n    }\n  }\n\n  return (\n    <View style={styles.container}>\n      <TextInput\n        style={styles.input}\n        placeholder=\"Write your note...\"\n        value={noteInput}\n        onChangeText={setNoteInput}\n      />\n      <View style={styles.row}>\n        <Button title=\"Save\" onPress={saveNote} />\n        <Button title=\"Read\" onPress={readNote} />\n        <Button title=\"Delete\" onPress={deleteNote} />\n      </View>\n      {status !== \"\" && <Text>{status}</Text>}\n      {savedNote !== \"\" && <Text style={styles.box}>Saved: {savedNote}</Text>}\n    </View>\n  );\n}\n\nconst styles = StyleSheet.create({\n  container: { flex: 1, padding: 20, justifyContent: \"center\", gap: 12 },\n  input: { borderWidth: 1, borderColor: \"#ccc\", padding: 10, borderRadius: 6 },\n  row: { flexDirection: \"row\", justifyContent: \"space-around\" },\n  box: { padding: 10, backgroundColor: \"#f1f5f9\", borderRadius: 6 },\n});\n```",
              "isOrOption": true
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
              "answer": "Using the modern **`expo-file-system`** API (`File`, `Directory`, `Paths`):\n\n1. **`file.write(content)`:** Writes text/data into a `File` inside `Paths.document` or `Paths.cache`.\n2. **`await file.text()`:** Reads the contents of a file as a string.\n3. **`file.delete()`** *(or `File.downloadFileAsync(url, dest)`)*: Deletes a file (or downloads a file from a remote URL).",
              "isOrOption": false
            },
            {
              "id": "rn-sp-1-Q.4-b",
              "label": "Q.4 (b)",
              "marks": 3,
              "question": "What is the difference between Stack Navigation and Tab Navigation?\nWrite at least three points.",
              "answer": "| Feature | Stack Navigation | Tab Navigation |\n|---|---|---|\n| **Pattern** | Hierarchical screens pushed onto a stack (`push` / `back`) | Parallel top-level sections switched via bottom bar |\n| **Header & Back** | Automatically shows header + Back button | Switches directly without Back button history |\n| **Best For** | Login → Home → Product Details | Home, Search, Orders, Profile tabs |",
              "isOrOption": false
            },
            {
              "id": "rn-sp-1-Q.4-c",
              "label": "Q.4 (c)",
              "marks": 6,
              "question": "Explain how to implement local notifications in React Native using Expo Notifications.\nDescribe permission handling, notification scheduling, and the purpose of a notification handler.",
              "answer": "### Local Notifications with `expo-notifications`\n\n**Local Notifications** are scheduled directly inside the app on the user's device without needing a backend server.\n\n### 1. Permission Handling\nAlways request permission before scheduling:\n```ts\nconst { status } = await Notifications.requestPermissionsAsync();\nif (status !== \"granted\") return;\n```\n\n### 2. Purpose of the Notification Handler (`setNotificationHandler`)\nBy default, notifications received while the app is open in the **foreground** are hidden silently. Setting a handler tells Expo how to display them:\n```ts\nNotifications.setNotificationHandler({\n  handleNotification: async () => ({\n    shouldShowAlert: true,\n    shouldPlaySound: true,\n    shouldSetBadge: false,\n  }),\n});\n```\n\n### 3. Scheduling a Notification (`scheduleNotificationAsync`)\n```ts\nawait Notifications.scheduleNotificationAsync({\n  content: { title: \"Study Reminder\", body: \"Revise React Native hooks!\" },\n  trigger: { type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL, seconds: 10 },\n});\n```",
              "isOrOption": false
            },
            {
              "id": "rn-sp-1-Q.4-b-or",
              "label": "Q.4 (b) [OR]",
              "marks": 3,
              "question": "What is the purpose of `useRouter()` in Expo Router?\nWrite any three navigation methods available through the router object.",
              "answer": "**`useRouter()`** is an Expo Router hook used inside components to navigate **programmatically** (e.g., after button press, form validation, or API response).\n\n**Three Navigation Methods:**\n1. **`router.push(\"/details\")`:** Navigates to a new screen and adds it to history.\n2. **`router.replace(\"/home\")`:** Replaces current screen (no going back—ideal after login).\n3. **`router.back()`:** Returns to the previous screen on the stack.",
              "isOrOption": true
            },
            {
              "id": "rn-sp-1-Q.4-c-or",
              "label": "Q.4 (c) [OR]",
              "marks": 6,
              "question": "Write a React Native program using Expo Notifications to schedule a notification after 10 seconds when the user presses a button.\n\n**Requirements:**\n- Request notification permissions from the user.\n- Schedule a notification with a suitable title and message.\n- Use `scheduleNotificationAsync()` to schedule the notification.\n- Use `useState` to manage the scheduling status.\n- Display a success message after the notification is scheduled.",
              "answer": "```jsx\nimport { useState } from \"react\";\nimport { View, Text, Button } from \"react-native\";\nimport * as Notifications from \"expo-notifications\";\n\nNotifications.setNotificationHandler({\n  handleNotification: async () => ({\n    shouldShowAlert: true,\n    shouldPlaySound: true,\n    shouldSetBadge: false,\n  }),\n});\n\nexport default function DelayedNotificationScreen() {\n  const [status, setStatus] = useState(\"\");\n\n  async function scheduleIn10Sec() {\n    const { status: perm } = await Notifications.requestPermissionsAsync();\n    if (perm !== \"granted\") {\n      setStatus(\"Permission denied.\");\n      return;\n    }\n\n    await Notifications.scheduleNotificationAsync({\n      content: {\n        title: \"Reminder\",\n        body: \"10 seconds have passed!\",\n      },\n      trigger: {\n        type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,\n        seconds: 10,\n      },\n    });\n    setStatus(\"Notification scheduled for 10 seconds from now!\");\n  }\n\n  return (\n    <View style={{ flex: 1, justifyContent: \"center\", alignItems: \"center\", gap: 12 }}>\n      <Button title=\"Notify in 10s\" onPress={scheduleIn10Sec} />\n      {status !== \"\" && <Text>{status}</Text>}\n    </View>\n  );\n}\n```",
              "isOrOption": true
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
              "answer": "**`expo-sharing`** allows an app to **share local files** (PDFs, saved images, exported CSVs) stored on the device with other installed apps (WhatsApp, Gmail, Drive).\n\n**Two Common Methods:**\n1. **`Sharing.isAvailableAsync()`:** Checks whether file sharing is supported on the current device.\n2. **`Sharing.shareAsync(fileUri)`:** Opens the native OS share dialog for the given local file URI.",
              "isOrOption": false
            },
            {
              "id": "rn-sp-1-Q.5-b",
              "label": "Q.5 (b)",
              "marks": 3,
              "question": "Explain the purpose of `getNetworkStateAsync()` in Expo Network.\nName any two details that can be obtained from the returned network information.",
              "answer": "**`Network.getNetworkStateAsync()`** asynchronously checks and returns an object describing the device's current network connectivity.\n\n**Details Obtained:**\n1. **`isConnected` (`boolean`):** Whether the device is connected to a network.\n2. **`isInternetReachable` (`boolean`):** Whether the network actually has internet access (plus `type` like `WIFI` or `CELLULAR`).",
              "isOrOption": false
            },
            {
              "id": "rn-sp-1-Q.5-c",
              "label": "Q.5 (c)",
              "marks": 6,
              "question": "Explain the Expo Camera package in React Native.\nDescribe camera permission handling, the purpose of `CameraView`, and any three commonly used camera properties or methods.",
              "answer": "### Implementing Camera with `expo-camera`\n\n```text\nuseCameraPermissions() ──► Grant? ──► Render <CameraView ref={cameraRef} />\n                                              │\n                                  takePictureAsync() / recordAsync()\n```\n\n### 1. Camera Permission Handling\nUse the `useCameraPermissions()` hook from `expo-camera`:\n```tsx\nconst [permission, requestPermission] = useCameraPermissions();\nif (!permission?.granted) {\n  return <Button title=\"Allow Camera\" onPress={requestPermission} />;\n}\n```\n\n### 2. Four Important Camera Props & Methods (`<CameraView>`)\n1. **`facing` (`\"back\"` | `\"front\"`):** Switches between the rear camera and selfie camera.\n2. **`flash` (`\"off\"` | `\"on\"` | `\"auto\"`):** Controls camera flash during photo capture.\n3. **`zoom` (`0` to `1`):** Controls digital zoom level (`0` = normal, `1` = max zoom).\n4. **`takePictureAsync()`** *(method on `cameraRef.current`)*: Captures a photo and returns `{ uri, width, height }` (along with `enableTorch` boolean prop for flashlight).",
              "isOrOption": false
            },
            {
              "id": "rn-sp-1-Q.5-a-or",
              "label": "Q.5 (a) [OR]",
              "marks": 3,
              "question": "Given the following array of student objects, write a React Native program using FlatList to display the student names and email addresses on the screen.\n\n```javascript\nconst students = [\n  { id: \"1\", name: \"Aarav\", email: \"aarav@example.com\" },\n  { id: \"2\", name: \"Diya\", email: \"diya@example.com\" },\n  { id: \"3\", name: \"Kabir\", email: \"kabir@example.com\" },\n  { id: \"4\", name: \"Meera\", email: \"meera@example.com\" }\n];\n```\n\n**Requirements:**\n- Use the given array of student objects.\n- Use FlatList to render the data.\n- Display each student's name and email inside a View component.",
              "answer": "```jsx\nimport { View, Text, FlatList } from \"react-native\";\n\nconst students = [\n  { id: \"1\", name: \"Aarav\", email: \"aarav@example.com\" },\n  { id: \"2\", name: \"Diya\", email: \"diya@example.com\" },\n  { id: \"3\", name: \"Kabir\", email: \"kabir@example.com\" },\n  { id: \"4\", name: \"Meera\", email: \"meera@example.com\" },\n];\n\nexport default function StudentList() {\n  return (\n    <FlatList\n      data={students}\n      keyExtractor={(item) => item.id}\n      renderItem={({ item }) => (\n        <View style={{ padding: 12, borderBottomWidth: 1 }}>\n          <Text style={{ fontWeight: \"bold\" }}>{item.name}</Text>\n          <Text>{item.email}</Text>\n        </View>\n      )}\n    />\n  );\n}\n```",
              "isOrOption": true
            },
            {
              "id": "rn-sp-1-Q.5-b-or",
              "label": "Q.5 (b) [OR]",
              "marks": 3,
              "question": "Write a React Native program using the Share API to share a text message and a URL when the user clicks a button.\n\n**Requirements:**\n- Display a button labelled **Share**.\n- Share a suitable text message and URL using the Share API.",
              "answer": "```jsx\nimport { View, Button, Alert, Share } from \"react-native\";\n\nexport default function ShareExample() {\n  async function handleShare() {\n    try {\n      await Share.share({\n        message: \"Check out our Semester 3 Exam Prep Notes: https://github.com/jaintulya\",\n        url: \"https://github.com/jaintulya\",\n      });\n    } catch (err) {\n      Alert.alert(\"Error\", \"Could not open share dialog\");\n    }\n  }\n\n  return (\n    <View style={{ flex: 1, justifyContent: \"center\", alignItems: \"center\" }}>\n      <Button title=\"Share\" onPress={handleShare} />\n    </View>\n  );\n}\n```",
              "isOrOption": true
            },
            {
              "id": "rn-sp-1-Q.5-c-or",
              "label": "Q.5 (c) [OR]",
              "marks": 6,
              "question": "Write a React Native program using Expo Location to get and display the device's current latitude and longitude.\n\n**Requirements:**\n- Request location permissions from the user.\n- Fetch the current location using `getCurrentPositionAsync()`.\n- Display the latitude and longitude on the screen.\n- Handle the case where permission is denied.\n- Use `useState` to manage the location data and loading/status message.",
              "answer": "```jsx\nimport { useState } from \"react\";\nimport { View, Text, Button, StyleSheet } from \"react-native\";\nimport * as Location from \"expo-location\";\n\nexport default function CurrentLocationScreen() {\n  const [coords, setCoords] = useState(null);\n  const [statusMsg, setStatusMsg] = useState(\"\");\n\n  async function fetchLocation() {\n    setStatusMsg(\"Requesting location...\");\n    const { status } = await Location.requestForegroundPermissionsAsync();\n    if (status !== \"granted\") {\n      setStatusMsg(\"Permission to access location was denied.\");\n      return;\n    }\n\n    const location = await Location.getCurrentPositionAsync({});\n    setCoords(location.coords);\n    setStatusMsg(\"Location fetched successfully.\");\n  }\n\n  return (\n    <View style={styles.container}>\n      <Button title=\"Get Current Location\" onPress={fetchLocation} />\n      {statusMsg !== \"\" && <Text>{statusMsg}</Text>}\n      {coords && (\n        <View>\n          <Text>Latitude: {coords.latitude}</Text>\n          <Text>Longitude: {coords.longitude}</Text>\n        </View>\n      )}\n    </View>\n  );\n}\n\nconst styles = StyleSheet.create({\n  container: { flex: 1, justifyContent: \"center\", alignItems: \"center\", padding: 20, gap: 12 },\n});\n```",
              "isOrOption": true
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
              "explanation": "ListHeaderComponent renders a header at the top/beginning of a FlatList."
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
              "explanation": "hasHardwareAsync() checks if the device actually has biometric hardware."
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
              "explanation": "expo-clipboard reads from and writes to the system clipboard."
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
              "explanation": "TouchableOpacity dims the wrapped view's opacity when pressed."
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
              "explanation": "Network.addNetworkStateListener() subscribes to connectivity changes."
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
              "explanation": "expo-contacts reads and manages contacts on the device."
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
              "explanation": "secureTextEntry={true} masks characters with dots for password fields."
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
              "explanation": "Drawer from expo-router/drawer creates drawer navigation."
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
              "explanation": "AbortController signals cancellation for ongoing fetch/download requests."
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
              "explanation": "AppState detects whether the app is 'active', 'background', or 'inactive'."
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
              "explanation": "Contacts.presentFormAsync() opens the native OS contact create/edit screen."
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
              "explanation": "expo-haptics triggers subtle tactile feedback (impact, notification, selection)."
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
              "answer": "**Purpose of Permissions in Expo:**\nMobile OSs (Android/iOS) protect sensitive hardware and user data. Expo's permission APIs ask the user's explicit consent at runtime before accessing private device features (`granted` / `denied`).\n\n**Two Examples Requiring Permissions:**\n1. **Camera (`expo-camera`):** `useCameraPermissions()` before taking photos/videos.\n2. **Location (`expo-location`):** `requestForegroundPermissionsAsync()` before reading GPS coordinates.",
              "isOrOption": false
            },
            {
              "id": "rn-sp-2-Q.2-b",
              "label": "Q.2 (b)",
              "marks": 3,
              "question": "What is the purpose of the `expo-clipboard` package in React Native?\nWrite the names of any three commonly used methods.",
              "answer": "**`expo-clipboard`** lets a React Native app **read from and write to the device's system clipboard** (copy/paste).\n\n- Common uses: Copying referral codes, OTPs, links, or pasting text into inputs using `setStringAsync()` and `getStringAsync()`.\n\n**Three Commonly Used Methods:**\n1. `Clipboard.setStringAsync(text)`\n2. `Clipboard.getStringAsync()`\n3. `Clipboard.hasStringAsync()`",
              "isOrOption": false
            },
            {
              "id": "rn-sp-2-Q.2-c",
              "label": "Q.2 (c)",
              "marks": 6,
              "question": "Explain how to implement Camera functionality in React Native using Expo Camera.\nDescribe the process of requesting camera permissions and explain any four important camera properties or methods.",
              "answer": "### Implementing Camera with `expo-camera`\n\n```text\nuseCameraPermissions() ──► Grant? ──► Render <CameraView ref={cameraRef} />\n                                              │\n                                  takePictureAsync() / recordAsync()\n```\n\n### 1. Camera Permission Handling\nUse the `useCameraPermissions()` hook from `expo-camera`:\n```tsx\nconst [permission, requestPermission] = useCameraPermissions();\nif (!permission?.granted) {\n  return <Button title=\"Allow Camera\" onPress={requestPermission} />;\n}\n```\n\n### 2. Four Important Camera Props & Methods (`<CameraView>`)\n1. **`facing` (`\"back\"` | `\"front\"`):** Switches between the rear camera and selfie camera.\n2. **`flash` (`\"off\"` | `\"on\"` | `\"auto\"`):** Controls camera flash during photo capture.\n3. **`zoom` (`0` to `1`):** Controls digital zoom level (`0` = normal, `1` = max zoom).\n4. **`takePictureAsync()`** *(method on `cameraRef.current`)*: Captures a photo and returns `{ uri, width, height }` (along with `enableTorch` boolean prop for flashlight).",
              "isOrOption": false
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
              "answer": "**Purpose of Permissions in Expo:**\nMobile OSs (Android/iOS) protect sensitive hardware and user data. Expo's permission APIs ask the user's explicit consent at runtime before accessing private device features (`granted` / `denied`).\n\n**Two Examples Requiring Permissions:**\n1. **Camera (`expo-camera`):** `useCameraPermissions()` before taking photos/videos.\n2. **Location (`expo-location`):** `requestForegroundPermissionsAsync()` before reading GPS coordinates.",
              "isOrOption": false
            },
            {
              "id": "rn-sp-2-Q.3-b",
              "label": "Q.3 (b)",
              "marks": 3,
              "question": "What is the purpose of `isEnrolledAsync()` in Expo Local Authentication?",
              "answer": "**`LocalAuthentication.isEnrolledAsync()`** checks whether the user has **actually saved/enrolled** at least one biometric credential (fingerprint or Face ID) in their device settings.\n\n- Returns `true` if enrolled, or `false` if the user never set up fingerprint/Face ID (so the app should fall back to password/PIN login).",
              "isOrOption": false
            },
            {
              "id": "rn-sp-2-Q.3-c",
              "label": "Q.3 (c)",
              "marks": 6,
              "question": "Explain how to implement biometric authentication in React Native using Expo Local Authentication.\nDescribe the steps involved in checking biometric hardware, checking enrollment, and authenticating the user.",
              "answer": "### Local Authentication (`expo-local-authentication`)\n\n**Biometric Authentication** verifies a user's identity using physical traits (fingerprint, face, or iris) instead of typing passwords.\n\n```text\n1. hasHardwareAsync() ──► 2. isEnrolledAsync() ──► 3. authenticateAsync() ──► Result (success/fail)\n```\n\n### Supported Biometric Types\nChecked via `LocalAuthentication.supportedAuthenticationTypesAsync()`:\n1. **Fingerprint (`FINGERPRINT`):** Touch ID / Android Fingerprint sensor.\n2. **Facial Recognition (`FACIAL_RECOGNITION`):** Face ID / Android Face Unlock.\n3. **Iris (`IRIS`):** Iris scanner on supported Android devices.\n\n### Steps to Implement Local Authentication\n1. **Check Hardware Support:**\n   ```ts\n   const hasHardware = await LocalAuthentication.hasHardwareAsync();\n   ```\n2. **Check Enrollment (User registered a finger/face in OS Settings):**\n   ```ts\n   const isEnrolled = await LocalAuthentication.isEnrolledAsync();\n   ```\n3. **Trigger Authentication Prompt:**\n   ```ts\n   const result = await LocalAuthentication.authenticateAsync({\n     promptMessage: \"Unlock Secret Notes\",\n     fallbackLabel: \"Use Passcode\",\n   });\n   if (result.success) {\n     // Grant access\n   }\n   ```\n4. **Handle Fallback:** If biometrics aren't set up or fail, fall back to device PIN or app password.",
              "isOrOption": false
            },
            {
              "id": "rn-sp-2-Q.3-c-or",
              "label": "Q.3 (c) [OR]",
              "marks": 6,
              "question": "Create a Biometric Authentication screen using Expo Local Authentication.\n\n**Requirements:**\n- Check whether biometric hardware is available on the device.\n- Check whether the user has enrolled a fingerprint or Face ID.\n- Display an **Unlock** button on the screen.\n- Use `authenticateAsync()` when the user presses the button.\n- Display a suitable success or failure message based on the authentication result.\n- Use React Native State to manage the authentication status.",
              "answer": "```jsx\nimport { useState } from \"react\";\nimport { View, Text, Button } from \"react-native\";\nimport * as LocalAuthentication from \"expo-local-authentication\";\n\nexport default function BiometricUnlockScreen() {\n  const [status, setStatus] = useState(\"Locked\");\n\n  async function handleUnlock() {\n    const hasHardware = await LocalAuthentication.hasHardwareAsync();\n    if (!hasHardware) {\n      setStatus(\"Biometric hardware not supported on this device.\");\n      return;\n    }\n\n    const isEnrolled = await LocalAuthentication.isEnrolledAsync();\n    if (!isEnrolled) {\n      setStatus(\"No fingerprint or Face ID enrolled.\");\n      return;\n    }\n\n    const result = await LocalAuthentication.authenticateAsync({\n      promptMessage: \"Authenticate to Unlock\",\n    });\n\n    setStatus(result.success ? \"Unlocked successfully!\" : \"Authentication failed.\");\n  }\n\n  return (\n    <View style={{ flex: 1, justifyContent: \"center\", alignItems: \"center\", gap: 12 }}>\n      <Button title=\"Unlock\" onPress={handleUnlock} />\n      <Text>{status}</Text>\n    </View>\n  );\n}\n```",
              "isOrOption": true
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
              "answer": "Using the modern **`expo-file-system`** API (`File`, `Directory`, `Paths`):\n\n1. **`file.write(content)`:** Writes text/data into a `File` inside `Paths.document` or `Paths.cache`.\n2. **`await file.text()`:** Reads the contents of a file as a string.\n3. **`file.delete()`** *(or `File.downloadFileAsync(url, dest)`)*: Deletes a file (or downloads a file from a remote URL).",
              "isOrOption": false
            },
            {
              "id": "rn-sp-2-Q.4-b",
              "label": "Q.4 (b)",
              "marks": 3,
              "question": "What is the purpose of the `expo-file-system` package in React Native?",
              "answer": "**`expo-file-system`** gives a React Native app direct access to the device's local file storage (`Paths.document` and `Paths.cache`) so it can create, read, write, delete, and download/upload files offline.",
              "isOrOption": false
            },
            {
              "id": "rn-sp-2-Q.4-c",
              "label": "Q.4 (c)",
              "marks": 6,
              "question": "Explain navigation in React Native using Expo Router.\nDescribe file-based routing, Stack Navigation, and Tab Navigation with suitable examples.",
              "answer": "### Navigation in React Native Using Expo Router\n\n**Expo Router** provides file-based routing built on React Navigation, where every file inside `app/` automatically becomes a screen URL.\n\n### 1. File-Based Routing Structure\n```text\napp/\n├── _layout.tsx        # Root Stack\n├── index.tsx          # / (Home)\n├── profile/[id].tsx   # /profile/42 (Dynamic)\n└── (tabs)/\n    ├── _layout.tsx    # Bottom Tabs\n    ├── feed.tsx       # /feed\n    └── settings.tsx   # /settings\n```\n\n### 2. Stack Navigation (`app/_layout.tsx`)\nScreens push onto a card stack with a header & Back button:\n```tsx\nimport { Stack } from \"expo-router\";\nexport default function RootLayout() {\n  return (\n    <Stack>\n      <Stack.Screen name=\"index\" options={{ title: \"Home\" }} />\n    </Stack>\n  );\n}\n```\n\n### 3. Tab Navigation (`app/(tabs)/_layout.tsx`)\nDisplays a bottom tab bar to switch between main app views:\n```tsx\nimport { Tabs } from \"expo-router\";\nexport default function TabLayout() {\n  return (\n    <Tabs>\n      <Tabs.Screen name=\"feed\" options={{ title: \"Feed\" }} />\n      <Tabs.Screen name=\"settings\" options={{ title: \"Settings\" }} />\n    </Tabs>\n  );\n}\n```",
              "isOrOption": false
            },
            {
              "id": "rn-sp-2-Q.4-b-or",
              "label": "Q.4 (b) [OR]",
              "marks": 3,
              "question": "Write the names of any three commonly used methods of the Expo Location package.",
              "answer": "**`expo-location`** allows a React Native app to read GPS coordinates, track live movement, and convert between coordinates and street addresses.\n\n**Three Commonly Used Methods:**\n1. **`requestForegroundPermissionsAsync()`:** Asks the user for location permission while the app is open.\n2. **`getCurrentPositionAsync()`:** Fetches the device's current latitude and longitude once.\n3. **`watchPositionAsync()`:** Continuously listens for location updates as the user moves.",
              "isOrOption": true
            },
            {
              "id": "rn-sp-2-Q.4-c-or",
              "label": "Q.4 (c) [OR]",
              "marks": 6,
              "question": "Write a React Native program using `expo-location` to continuously track the device's current location using `watchPositionAsync()`.\n\n**Requirements:**\n- Request foreground location permissions from the user.\n- Start watching the device's location using `watchPositionAsync()`.\n- Display the updated latitude and longitude on the screen.\n- Use React Native State to update the location information.\n- Stop location tracking when it is no longer required by removing the location subscription.",
              "answer": "```jsx\nimport { useEffect, useRef, useState } from \"react\";\nimport { View, Text, Button, StyleSheet } from \"react-native\";\nimport * as Location from \"expo-location\";\n\nexport default function LiveTrackerScreen() {\n  const [coords, setCoords] = useState(null);\n  const [tracking, setTracking] = useState(false);\n  const subRef = useRef(null);\n  const activeRef = useRef(false);\n\n  async function startTracking() {\n    activeRef.current = true;\n    const { status } = await Location.requestForegroundPermissionsAsync();\n    if (!activeRef.current || status !== \"granted\") {\n      activeRef.current = false;\n      return;\n    }\n\n    setTracking(true);\n    const sub = await Location.watchPositionAsync(\n      { accuracy: Location.Accuracy.High, timeInterval: 2000, distanceInterval: 5 },\n      (loc) => setCoords(loc.coords)\n    );\n    if (!activeRef.current) {\n      sub.remove();\n      return;\n    }\n    subRef.current?.remove();\n    subRef.current = sub;\n  }\n\n  function stopTracking() {\n    activeRef.current = false;\n    subRef.current?.remove();\n    subRef.current = null;\n    setTracking(false);\n  }\n\n  useEffect(() => () => stopTracking(), []);\n\n  return (\n    <View style={styles.container}>\n      <Button\n        title={tracking ? \"Stop Tracking\" : \"Start Live Tracking\"}\n        onPress={tracking ? stopTracking : startTracking}\n      />\n      {coords && (\n        <Text>\n          Lat: {coords.latitude.toFixed(5)} | Lng: {coords.longitude.toFixed(5)}\n        </Text>\n      )}\n    </View>\n  );\n}\n\nconst styles = StyleSheet.create({\n  container: { flex: 1, justifyContent: \"center\", alignItems: \"center\", gap: 14 },\n});\n```",
              "isOrOption": true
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
              "answer": "```jsx\nimport { useEffect, useState } from \"react\";\nimport { View, Text } from \"react-native\";\nimport * as Network from \"expo-network\";\n\nexport default function NetworkInfoScreen() {\n  const [ip, setIp] = useState(\"Loading...\");\n  const [connected, setConnected] = useState<boolean | null>(null);\n\n  useEffect(() => {\n    async function loadNetwork() {\n      const ipAddr = await Network.getIpAddressAsync();\n      const state = await Network.getNetworkStateAsync();\n      setIp(ipAddr);\n      setConnected(Boolean(state.isConnected));\n    }\n    loadNetwork();\n  }, []);\n\n  return (\n    <View style={{ flex: 1, justifyContent: \"center\", padding: 20 }}>\n      <Text>IP Address: {ip}</Text>\n      <Text>Status: {connected ? \"Connected\" : \"Offline\"}</Text>\n    </View>\n  );\n}\n```",
              "isOrOption": false
            },
            {
              "id": "rn-sp-2-Q.5-b",
              "label": "Q.5 (b)",
              "marks": 3,
              "question": "What is the purpose of `File.downloadFileAsync()` in Expo File System?",
              "answer": "**`File.downloadFileAsync(url, destination)`** is a static method in the modern `expo-file-system` API used to **download a file directly from a remote URL** and save it into a local directory (`Paths.document` or `Paths.cache`).",
              "isOrOption": false
            },
            {
              "id": "rn-sp-2-Q.5-c",
              "label": "Q.5 (c)",
              "marks": 6,
              "question": "Explain how to implement network information functionality in React Native using Expo Network.\nDescribe permission requirements, commonly used methods, and how to display the device's IP address and connection status.",
              "answer": "### Network Information with `expo-network`\n\n**`expo-network`** provides an easy API to inspect internet reachability, connection type, IP address, and live network changes.\n\n### 1. Permissions\n- On Android, `ACCESS_NETWORK_STATE` / `ACCESS_WIFI_STATE` are handled automatically by Expo in `AndroidManifest.xml`—**no runtime permission popup** is needed from the user.\n\n### 2. Commonly Used Methods & Hooks\n- **`Network.getNetworkStateAsync()`:** Returns `{ isConnected, isInternetReachable, type }`.\n- **`Network.getIpAddressAsync()`:** Returns the device's IP address string.\n- **`Network.addNetworkStateListener(cb)` / `useNetworkState()`:** Listens for real-time Wi-Fi/Cellular switches.\n\n### 3. Displaying IP & Status Example\n```jsx\nconst ip = await Network.getIpAddressAsync();\nconst state = await Network.getNetworkStateAsync();\n// Render: <Text>IP: {ip} — {state.isConnected ? \"Online\" : \"Offline\"}</Text>\n```",
              "isOrOption": false
            },
            {
              "id": "rn-sp-2-Q.5-a-or",
              "label": "Q.5 (a) [OR]",
              "marks": 3,
              "question": "Given the following array of product objects, write a React Native program using FlatList to display the product name and price on the screen.\n\n```javascript\nconst products = [\n  { id: \"1\", name: \"Laptop\", price: 45000 },\n  { id: \"2\", name: \"Mobile\", price: 18000 },\n  { id: \"3\", name: \"Headphones\", price: 2500 },\n  { id: \"4\", name: \"Keyboard\", price: 1200 },\n  { id: \"5\", name: \"Mouse\", price: 700 }\n];\n```\n\n**Requirements:**\n- Use the given array of product objects.\n- Use FlatList to render the data.\n- Display each product name and price inside a View component.",
              "answer": "```jsx\nimport { View, Text, FlatList } from \"react-native\";\n\nconst products = [\n  { id: \"1\", name: \"Laptop\", price: 45000 },\n  { id: \"2\", name: \"Mobile\", price: 18000 },\n  { id: \"3\", name: \"Headphones\", price: 2500 },\n  { id: \"4\", name: \"Keyboard\", price: 1200 },\n  { id: \"5\", name: \"Mouse\", price: 700 },\n];\n\nexport default function ProductList() {\n  return (\n    <FlatList\n      data={products}\n      keyExtractor={(item) => item.id}\n      renderItem={({ item }) => (\n        <View style={{ padding: 12, borderBottomWidth: 1 }}>\n          <Text style={{ fontWeight: \"bold\" }}>{item.name}</Text>\n          <Text>₹{item.price}</Text>\n        </View>\n      )}\n    />\n  );\n}\n```",
              "isOrOption": true
            },
            {
              "id": "rn-sp-2-Q.5-b-or",
              "label": "Q.5 (b) [OR]",
              "marks": 3,
              "question": "Write a React Native program using the Clipboard API to copy a text message when the user clicks a button.\n\n**Requirements:**\n- Display a button labelled **Copy Text**.\n- Use `setStringAsync()` to copy a predefined message.\n- Display a suitable success message after copying the text.",
              "answer": "```jsx\nimport { useState } from \"react\";\nimport { View, Text, Button } from \"react-native\";\nimport * as Clipboard from \"expo-clipboard\";\n\nexport default function CopyTextScreen() {\n  const [message, setMessage] = useState(\"\");\n\n  async function handleCopy() {\n    await Clipboard.setStringAsync(\"Welcome to React Native Exam Prep!\");\n    setMessage(\"Text copied to clipboard!\");\n  }\n\n  return (\n    <View style={{ flex: 1, justifyContent: \"center\", alignItems: \"center\", gap: 12 }}>\n      <Button title=\"Copy Text\" onPress={handleCopy} />\n      {message !== \"\" && <Text>{message}</Text>}\n    </View>\n  );\n}\n```",
              "isOrOption": true
            },
            {
              "id": "rn-sp-2-Q.5-c-or",
              "label": "Q.5 (c) [OR]",
              "marks": 6,
              "question": "Write a React Native program using Expo Contacts to retrieve and display contacts from the device.\n\n**Requirements:**\n- Request contacts permissions from the user.\n- Retrieve contacts using `getContactsAsync()`.\n- Display the contact name and phone number on the screen.\n- Use FlatList to display the contacts.\n- Handle the case where permission is denied or no contacts are available.",
              "answer": "### Fetching & Displaying Device Contacts (`expo-contacts` + `FlatList`)\n\n1. **Request Permission:** Call `Contacts.requestPermissionsAsync()`. Handle `\"denied\"` gracefully with a message.\n2. **Fetch Contacts:** Call `Contacts.getContactsAsync({ fields: [Contacts.Fields.Name, Contacts.Fields.PhoneNumbers] })`.\n3. **Render with `FlatList`:** Pass the returned `data` array to `FlatList` with `keyExtractor={(item) => item.id}`.\n\n### Clean Complete Example\n```jsx\nimport { useEffect, useState } from \"react\";\nimport { View, Text, FlatList } from \"react-native\";\nimport * as Contacts from \"expo-contacts\";\n\nexport default function ContactsScreen() {\n  const [contacts, setContacts] = useState([]);\n  const [error, setError] = useState(\"\");\n\n  useEffect(() => {\n    async function loadContacts() {\n      const { status } = await Contacts.requestPermissionsAsync();\n      if (status !== \"granted\") {\n        setError(\"Contacts permission denied.\");\n        return;\n      }\n      const { data } = await Contacts.getContactsAsync({\n        fields: [Contacts.Fields.Name, Contacts.Fields.PhoneNumbers],\n      });\n      setContacts(data);\n    }\n    loadContacts();\n  }, []);\n\n  if (error) return <Text style={{ padding: 20 }}>{error}</Text>;\n\n  return (\n    <FlatList\n      data={contacts}\n      keyExtractor={(item) => item.id}\n      ListEmptyComponent={<Text style={{ padding: 20 }}>No contacts found.</Text>}\n      renderItem={({ item }) => (\n        <View style={{ padding: 12, borderBottomWidth: 1 }}>\n          <Text style={{ fontWeight: \"bold\" }}>{item.name}</Text>\n          <Text>{item.phoneNumbers?.[0]?.number || \"No phone number\"}</Text>\n        </View>\n      )}\n    />\n  );\n}\n```",
              "isOrOption": true
            }
          ]
        }
      ]
    }
  ]
};
