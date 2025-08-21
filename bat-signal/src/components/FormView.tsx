import { Image, Text, TextInput, View } from "react-native";
import style from './Styles'

export default function FormView() {
    const logo = require('../../assets/batman-logo.png')

    return (
        <View style={style.inputContainer}>
            <Image source={logo} style={style.logoForm} />

            <Text style={style.label}>Nome</Text>
            <TextInput style={style.input} placeholder="Digite aqui..."></TextInput>

            <Text style={style.label}>Telefone</Text>
            <TextInput style={style.input} inputMode="tel" placeholder="Digite aqui..."></TextInput>

            <Text style={style.label}>Localização</Text>
            <TextInput style={style.input2} placeholder="Digite aqui..."></TextInput>

            <Text style={style.label}>Observação</Text>
            <TextInput style={style.input2} inputMode="text" placeholder="Digite aqui..."></TextInput>

            <Text style={style.buttonForm}>
                Ativar Bat Sinal
            </Text>
        </View>
    )
}