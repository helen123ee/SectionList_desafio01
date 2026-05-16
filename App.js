import React from 'react';
import {
    View, Text, SectionList, TouchableOpacity,
    Alert, Platform, SafeAreaView, StyleSheet
} from 'react-native';

import dados_Alunos from './src/dados/dados_alunos.json'; 
import { estilos } from './src/styleSheet/estilos';

export default function App() {
    
    
    function mostrarDetalhes(aluno) {
        const mensagem = 
            `CPF: ${aluno.cpf}\n` +
            `Nascimento: ${aluno.nascimento}\n` +
            `Ano: ${aluno.ano}`;

        if (Platform.OS === 'web') {
            alert(aluno.nome + '\n\n' + mensagem);
        } else {
            Alert.alert(aluno.nome, mensagem);
        }
    }

    
    function mostraItem({ item }) {
        return (
            <TouchableOpacity
                style={estilos.item}
                onPress={() => mostrarDetalhes(item)}
                activeOpacity={0.2}
            >
                <Text style={estilos.nome}>{item.nome}</Text>
            </TouchableOpacity>
        );
    }

    
    function mostraCabecalhoSecao({ section: { title } }) {
        return (
            <View style={estilos.containerCabecalhoSecao}>
                <Text style={estilos.tituloSecao}>{title}</Text>
            </View>
        );
    }

    
    return (
        <SafeAreaView style={styles.containerGeral}>
            <SectionList
                sections={dados_Alunos}
                keyExtractor={(item) => item.id}
                renderItem={mostraItem}
                renderSectionHeader={mostraCabecalhoSecao}
                contentContainerStyle={{ paddingBottom: 20 }}
            />
        </SafeAreaView>
    );
}


const styles = StyleSheet.create({
    containerGeral: {
        flex: 1,
        backgroundColor: '#020202',
        paddingTop: Platform.OS === 'android' ? 40 : 0,
    },
});