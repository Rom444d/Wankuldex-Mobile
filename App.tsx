/// <reference types="nativewind/types" />
import { StatusBar } from 'expo-status-bar';
import { Text, View } from 'react-native';


export default function App() {
  return (
    // 'flex-1' occupe tout l'écran, 'bg-slate-900' met un fond gris très foncé
    <View className="flex-1 items-center justify-center bg-slate-900">

      {/* Une carte test style Wankul */}
      <View className="p-6 bg-yellow-400 rounded-3xl border-4 border-yellow-600 shadow-2xl">
        <Text className="text-3xl font-black text-slate-900 text-center">
          WANKULDEX
        </Text>

        <View className="mt-4 bg-slate-900/10 p-2 rounded-lg">
          <Text className="text-slate-800 font-bold text-center">
            NativeWind est bien installé ! 🚀
          </Text>
        </View>

        <Text className="text-slate-700 text-xs mt-4 text-center italic">
          Si tu vois ce fond jaune, le design peut commencer.
        </Text>
      </View>

      <StatusBar style="light" />
    </View>
  );
}