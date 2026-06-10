import { Ionicons } from '@expo/vector-icons'
import { StyleSheet, TouchableOpacity } from 'react-native'
import Colors from '../constants/Colors'

const IconButton = ({iconName}) => {

  return (
    <TouchableOpacity style={styles.container}>
      <Ionicons name={iconName} size={23} color={Colors.text.body}/>
    </TouchableOpacity>
  )
}

export default IconButton

const styles = StyleSheet.create({
     container: {
    width: 45,
    height: 45,
    borderRadius: 30,

    justifyContent: 'center',
    alignItems: 'center',

    backgroundColor: Colors.background.card
  }
})