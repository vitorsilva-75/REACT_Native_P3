import { Platform, StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container:{
        flex: 1,
        justifyContent: 'flex-end',
    },
    containerLogo: {
        alignItems: 'center',
        marginTop: 60,
    },
    logoStrava: {
        width: 140,
        height: 100,
        tintColor: '#ffffff'
    },
    containerPrint: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 40,
    },
    printApp: {
        width: '100%',
        height: '80%',
    },
    informacoes: {
        backgroundColor: '#ffffff',
        paddingHorizontal: 24,
        paddingTop: 40,
        paddingBottom: 50,
        alignItems: 'center',
    },
    mainText: {
        color: '#000000',
        fontSize: 24,
        fontWeight: '600',
        textAlign: 'center',
        marginBottom: 24,
        lineHeight: 32,
    },
    cadastro: {
        backgroundColor: '#FF5722',
        width: '100%',
        paddingVertical: 16,
        borderRadius: 8,
        alignItems: 'center',
        marginBottom: 16,
    },
    signInText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold',
    },
    login: {
        backgroundColor: 'transparent',
        borderWidth: 2,
        borderColor: '#FBFFFF',
        width: '100%',
        paddingVertical: 16,
        borderRadius: 8,
        alignItems: 'center',
    },
    loginText: {
        color: '#FF5722',
        fontSize: 16,
        fontWeight: 'bold',
    },
    input: {
        height: 40,
        borderColor: '#FF5722',
        borderWidth: 1,
        marginTop: 10,
        marginBottom: 10,
        paddingHorizontal: 10,
        borderRadius: 5,
    }
})