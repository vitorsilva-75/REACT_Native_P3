import {View, Text, TextInput, TouchableOpacity, Image, ImageBackground} from 'react-native';
import {styles} from "./styles"
import { useState } from 'react';

export default function LoginScreen() {
    const [email,setEmail] = useState('');
    
    return (
    <ImageBackground 
            source={require('../../assets/background.png')}
            style={styles.container}
            resizeMode="cover"
    >
    <View style={styles.containerLogo}>
        <Image 
        source={require('../../assets/STRAVA_LOGO.png')}
        style={styles.logoStrava}
        resizeMode="contain"
        />
    </View>

    <View style={styles.containerPrint}>
        <Image 
        source={require('../../assets/print_.png')}
        style={styles.printApp}
        resizeMode="contain"
        />
    </View>
        
        <View style={styles.informacoes}>

            <Text style={styles.mainText}>Acompanhe todas as suas atividades em um só lugar.</Text>

            <TouchableOpacity style={styles.cadastro}>
                <Text style={styles.signInText}>Entrar gratuitamente</Text>
            </TouchableOpacity>

            <TextInput 
                style={styles.input}
                onChangeText={setEmail}
                value={email}
                placeholder='Digite seu e-mail para o login'
            />
            <TouchableOpacity style={styles.login}>
                <Text style={styles.loginText}>Fazer login</Text>
            </TouchableOpacity>
        </View>
    </ImageBackground>
    );
}