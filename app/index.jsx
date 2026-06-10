import Colors from "@/constants/Colors.js";
import { StyleSheet } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import HomeScreen from "../screens/HomeScreen.jsx";

export default function Index() {
  return (
    <SafeAreaView style={styles.container}>
      <HomeScreen/>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
    container:{
      flex:1,
        backgroundColor:Colors.background.mainLayout
    }
})
