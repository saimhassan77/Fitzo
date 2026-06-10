import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import IconButton from '../components/IconButton.jsx';
import Colors from '../constants/Colors.js';

const PremiumCard = ({ title, price }) => {
    return (
        <TouchableOpacity style={styles.card

        }>
            <View style={styles.capsule}>
                <Text style={styles.text}>Premium</Text>
            </View>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.price}>${price}</Text>
            <View>
                <Image source={{ uri: 'https://5.imimg.com/data5/SELLER/Default/2025/1/477866330/II/SJ/YO/54499586/rosemary-hair-oil-500x500.jpg' }}
                    style={styles.image} />
            </View>
            <View style={styles.container}>
                <IconButton iconName={'cart-outline'} />
                <Text style={styles.pText}>Go To Cart</Text>
                <IconButton iconName='chevron-forward' />
            </View>

        </TouchableOpacity>
    )
}

export default PremiumCard

const styles = StyleSheet.create({
    card: {
        backgroundColor: Colors.background.card,
        width: 330,
        height: 300,
        borderRadius: 60,
        justifyContent: "center",
        alignItems: "center",
        marginTop: 10
    },
    image: {
        width: 100,
        height: 100
    },
    capsule: {
        height: 25,
        width: 80,
        borderRadius: 20,
        marginBottom: 10,
        backgroundColor: Colors.primary.sageGreen,
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: 15,
    },
    text: {
        color: Colors.background.card,
        fontSize: 10,
        fontWeight: 500,
    },
    title: {
        marginTop: 3,
        marginBottom: 7,
        color: Colors.text.body,
        fontSize: 13,
        fontWeight: 500
    },
    price: {
        fontSize: 25,
        fontWeight: 700
    },
    container: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingHorizontal: 5,
        paddingTop: 12,
        paddingBottom: 12,
        backgroundColor: Colors.primary.sageGreen,
        width: 250,
        height: 50,
        borderRadius: 30
    },
    pText: {
        fontSize: 15,
        fontWeight: 500,
        color: Colors.background.card
    }
})