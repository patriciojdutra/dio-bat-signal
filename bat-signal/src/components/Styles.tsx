import { StyleSheet, Text, View } from 'react-native';

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 24,
    },
    logo: {
        resizeMode: 'contain',
        height: 150
    },
    button: {
        backgroundColor: 'black',
        color: 'white',
        borderRadius: 8,
        padding: 16,
        width: '100%',
        textAlign: 'center',
        fontWeight: 'bold',
        marginTop: 100
    },
    inputContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'flex-start',
        width: '100%',
        paddingTop: 48
    },
    logoForm: {
        resizeMode: 'contain',
        height: 80,
    },
    label: {
        color: 'black',
        fontSize: 16,
        alignSelf: 'flex-start',
        marginBottom: 8
    },
    input: {
        borderWidth: 2,
        color: 'black',
        borderRadius: 8,
        padding: 10,
        width: '100%',
        textAlign: 'left',
        fontWeight: 'bold',
        marginBottom: 24,
    },
    input2: {
        borderWidth: 2,
        color: 'black',
        borderRadius: 8,
        padding: 12,
        width: '100%',
        textAlign: 'left',
        fontWeight: 'bold',
        marginBottom: 24,
        height: 100
    },
    buttonForm: {
        backgroundColor: 'black',
        color: 'white',
        borderRadius: 8,
        padding: 16,
        width: '100%',
        textAlign: 'center',
        fontWeight: 'bold',
        marginTop: 8
    },
});

export default styles