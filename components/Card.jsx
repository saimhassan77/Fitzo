import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Colors from '../constants/Colors.js';

const Card = ({ title, price }) => {
    return (
        <TouchableOpacity style={styles.card}>
            <View style={styles.capsule}>
                <Text style={styles.text}>Bestseller</Text>
            </View>
            <View>
                <Image source={{ uri: 'https://5.imimg.com/data5/SELLER/Default/2025/1/477866330/II/SJ/YO/54499586/rosemary-hair-oil-500x500.jpg' }}
                    style={styles.image} />
            </View>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.price}>${price}</Text>
        </TouchableOpacity>
    )
}

export default Card

const styles = StyleSheet.create({
    card: {
        backgroundColor: Colors.background.card,
        width: 160,
        height: 220,
        borderRadius: 60,
        justifyContent: "center",
        alignItems: "center"

    },
    image: {
        width: 90,
        height: 90
    },
    capsule: {
        height: 25,
        width: 80,
        borderRadius: 20,
        marginTop: 5,
        marginBottom: 10,
        backgroundColor: Colors.primary.sageGreen,
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: 15
    },
    text: {
        color: Colors.background.card,
        fontSize: 10,
        fontWeight: 500
    },
    title: {
        marginTop: 5,
        color: Colors.text.body,
        fontSize: 13,
        fontWeight: 500
    },
    price: {
        fontSize: 20,
        fontWeight: 700
    }
})