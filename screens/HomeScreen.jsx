import Colors from '@/constants/Colors.js';
import { useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Card from '../components/Card.jsx';
import IconButton from "../components/IconButton.jsx";
import PremiumCard from "../components/PremiumCard.jsx";

const HomeScreen = () => {
    const [activeTab, setActiveTab] = useState('All Medicines');
    return (
        <ScrollView style={{ flex: 1 }}>

            {/* Navbar */}
            <View style={styles.container}>
                <View style={styles.profile}>
                    <Image source={{uri:"https://static.vecteezy.com/system/resources/thumbnails/008/442/086/small/illustration-of-human-icon-user-symbol-icon-modern-design-on-blank-background-free-vector.jpg"}} style={{width:30, height:30}}/>
                </View>
                <View style={styles.view2}>
                    <IconButton iconName='search' />
                    <IconButton iconName='notifications-outline' />
                </View>
            </View>

            {/* Header */}
            <View style={styles.header}>
                <View>
                    <Text style={styles.Heading}>Your Daily {"\n"}Health Partner</Text>
                </View>
                <ScrollView horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={{
                        gap: 20,
                        paddingTop: 20,
                    }}>
                    <TouchableOpacity
                        onPress={() => setActiveTab('All Medicines')}
                        style={[
                            styles.capsule,
                            activeTab === 'All Medicines' && styles.activeCapsule
                        ]}>
                        <Text style={[
                            styles.text,
                            activeTab === 'All Medicines' && styles.activeText
                        ]}>All Medicines</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        onPress={() => setActiveTab('Nutrition')}
                        style={[
                            styles.capsule,
                            activeTab === 'Nutrition' && styles.activeCapsule
                        ]}>
                        <Text style={[
                            styles.text,
                            activeTab === 'Nutrition' && styles.activeText
                        ]}>Nutrition</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        onPress={() => setActiveTab('Vitamins')}
                        style={[styles.capsule,
                        activeTab === 'Vitamins' && styles.activeCapsule
                        ]}>
                        <Text style={[
                            styles.text,
                            activeTab === 'Vitamins' && styles.activeText
                        ]}>Vitamins</Text>
                    </TouchableOpacity>
                </ScrollView>
            </View>

            {/* Body */}
            <View style={styles.body}>
                <Card title='Grow Hair Kit' price='29.08' />
                <Card title='Grow Hair Kit' price='39.79' />
            </View>
            <View style={styles.premiumCard}>
                <PremiumCard title={'  Weight Loss\nTreatment Kits' } price='69.00'/>
            </View>
        </ScrollView>
    )
}

export default HomeScreen

const styles = StyleSheet.create({
    // Navbar
    container: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingHorizontal: 15,
        paddingTop: 12,
        paddingBottom: 12,
    },
    profile: {
        width: 45,
        height: 45,
        borderRadius: 30,

        justifyContent: 'center',
        alignItems: 'center',

        backgroundColor: Colors.background.card
    },
    view2: {
        flexDirection: "row",
        gap: 5
    },

    // Header
    header: {
        paddingHorizontal: 15,
        paddingTop: 12,
        paddingBottom: 12,
        paddingRight: 0,
    },
    Heading: {
        fontSize: 35,
        fontWeight: 700,
        color: Colors.text.heading
    },
    capsule: {
        height: 40,
        width: 120,
        borderRadius: 20,
        marginTop: 20,
        backgroundColor: Colors.background.card,
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: 15
    },
    text: {
        color: Colors.text.heading,
        fontWeight: 500
    },
    activeCapsule: {
        backgroundColor: Colors.primary.sageGreen,
    },
    activeText: {
        color: Colors.background.card
    },
    // Body
    body: {
        flexDirection: "row",
        gap: 10,
        paddingHorizontal: 15,
        flexWrap:"wrap"
    },
    premiumCard:{
        paddingHorizontal:15
    }

})