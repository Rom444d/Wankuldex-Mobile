/// <reference types="nativewind/types" />
import { StatusBar } from 'expo-status-bar';
import CollectionScreen from './src/screens/CollectionScreen';

export default function App() {
  return (
    <>
      {/* On appelle ta toute nouvelle page ici ! */}
      <CollectionScreen />

      {/* La StatusBar gère la couleur de l'heure et de la batterie en haut du téléphone */}
      <StatusBar style="auto" />
    </>
  );
}