import React, {useEffect, useState} from 'react';
import { View, Text, Button, TouchableOpacity, StyleSheet } from "react-native";

export default function index(){

    const [numero, setNumero] = useState<number[]>([]);
    const [valor, setValor] = useState<number>(4);

    const sortearnums = () => {
        let sorteados: number[]= [];
        while(sorteados.length < 6){
            let numero = Math.floor(Math.random()*60) + 1;
            if(!sorteados.includes(numero)){
                sorteados.push(numero)
            }
        }
        setNumero(sorteados);
    };

    return( 
    <View>
        <Text style={tilte}>Pitacos para megasena</Text>
        <Text>Esses são os meus pitacos</Text>
        <View style={{flexDirection: 'row'}}>
            numero.slice(0, 3).map((num, index) =>{})
        </View>
    </View>
    );
}

title:{
    color: "#800080"
};