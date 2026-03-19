import {View, StyleSheet, Text } from 'react-native'
import {Link, Stack } from 'expo-router'

export default function NotFound(){
    return(
        <>
        <Stack.Screen options={{ title: 'Oops page not found.'}}/>
        <View style={styles.container}>
            <Link href="/(tabs)" style={styles.button}>Go back to home page</Link>
        </View>
        </>
    );
}
const styles = StyleSheet.create({
    container:{
        flex:1,
        backgroundColor:'#25292e',
        justifyContent:'center',
        alignItems: 'center'
    },
    button:{
        fontSize:20,
        textDecorationLine:'underline',
        color:'#fff'
    }
})