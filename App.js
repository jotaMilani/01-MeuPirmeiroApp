//importa os modos necessarios do react e react native

import { StyleSheet, Text, View } from "react-native";

//define o componente principal da aplicação "app"
//A palavra export default o torna disponivel para ser usado em outras partes do app

export default function App(){
    //o componente retorna uma estrutura de UI (Interface do Usuario) em JSX

    return(
        //view é um container flexivel equivalente a uma <div>
        <View style={styles.container}>
            {/* (text é um component utilizado para texto) */}
            <Text style={styles.title}>Meu Primeiro Hello World</Text>

            {/* outro compinent de texto */}
            <Text style={styles.subtitle}> Bem-Vindo ao React-native </Text>
        </View>

    );
}
//cria um objeto de estilos usando a api 'styleSheet'
//Isso otimiza o desempenho e facilita a organização aos estilos
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#1e93ab",
        alignItems: "center",
        justifyContent: "center",
    },
    title: {
        fontSize: 24,
        fontWeight: "bold",
        color: "#dcdcdc",
        marginBottom: 20,
    },
    subtitle: {
        fontSize: 16,
        color: "#d9d9d9",
    }
})