import { StatusBar } from 'expo-status-bar';
import { Image, Text, TextInput, View } from "react-native";
import style from '../components/Styles'
import { useState } from 'react';
import FormView from '../components/FormView';


export default function Home() {
    const logo = require('../../assets/batman-logo.png')
    const [isActivated, setActivated] = useState(false)

    function changeState() {
        setActivated(!isActivated)
    }

    return (
        <View style={style.container}>
            <StatusBar style="auto" />
            {
                !isActivated ? (
                    <>
                        <Image source={logo} style={style.logo} />
                        <Text style={style.button} onPress={changeState}>
                            Ativar Bat Sinal
                        </Text>
                    </>
                ) : <FormView />
            }
        </View>
    )
}