import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    StatusBar,
    Image
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
const logo = require('../../assets/images/logo.png');

const WelcomeScreen = () => {
    const router = useRouter();

    const handleGetStarted = () => {
        router.push('/auth/mobile');
    };

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" />

            {/* Logo */}
            <View style={styles.logoContainer}>
                <Image
                    source={logo}
                    style={styles.logo}
                    resizeMode="contain"
                />
                <Text style={styles.poweredBy}>Powered by Your Local Bank</Text>
            </View>

            {/* Welcome Text */}
            <View style={styles.welcomeContainer}>
                <Text style={styles.welcomeText}>Welcome to</Text>
                <Text style={styles.appName}>NexGenPay eWallet</Text>
            </View>

            {/* Features */}
            <View style={styles.featuresContainer}>
                <View style={styles.feature}>
                    <View style={styles.featureIcon}>
                        <Ionicons name="arrow-up" size={24} color="#4CAF50" />
                    </View>
                    <Text style={styles.featureText}>Send & Receive{'\n'}Money</Text>
                </View>

                <View style={styles.feature}>
                    <View style={styles.featureIcon}>
                        <Ionicons name="cash-outline" size={24} color="#4CAF50" />
                    </View>
                    <Text style={styles.featureText}>Instant Cash{'\n'}Access</Text>
                </View>

                <View style={styles.feature}>
                    <View style={styles.featureIcon}>
                        <Ionicons name="card-outline" size={24} color="#4CAF50" />
                    </View>
                    <Text style={styles.featureText}>Pay Merchants{'\n'}Easily</Text>
                </View>
            </View>

            {/* Get Started Button */}
            <TouchableOpacity
                style={styles.getStartedButton}
                onPress={handleGetStarted}
            >
                <LinearGradient
                    colors={['#4CAF50', '#45a049']}
                    style={styles.buttonGradient}
                >
                    <Text style={styles.buttonText}>Get Started</Text>
                </LinearGradient>
            </TouchableOpacity>

            <Text style={styles.noBankAccount}>No Bank Account Needed</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#1a1a1a',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 60,
    },
    logoContainer: {
        alignItems: 'center',
        marginTop: 40,
        marginBottom: 15,
    },
    // logoContainer: {
    //   alignItems: 'center',
    //   marginTop: 50,
    //   marginBottom: 20,
    // },
    logo: {
        width: 280,
        height: 120,
    },
    logoWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    poweredBy: {
        color: '#888',
        fontSize: 12,
        marginTop: 5,
        textDecorationLine: 'underline',
    },
    welcomeContainer: {
        alignItems: 'center',
        marginTop: -20,
    },
    welcomeText: {
        color: '#fff',
        fontSize: 20,
        marginBottom: 10,
    },
    appName: {
        color: '#4CAF50',
        fontSize: 28,
        fontWeight: 'bold',
    },
    featuresContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        width: '90%',
        marginTop: 20,
    },
    feature: {
        alignItems: 'center',
        width: 100,
    },
    featureIcon: {
        width: 60,
        height: 60,
        borderRadius: 10,
        backgroundColor: 'rgba(76, 175, 80, 0.2)',
        borderWidth: 2,
        borderColor: '#4CAF50',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 10,
    },
    featureIconText: {
        color: '#4CAF50',
        fontSize: 30,
        fontWeight: 'bold',
    },
    featureText: {
        color: '#fff',
        fontSize: 12,
        textAlign: 'center',
        lineHeight: 18,
    },
    getStartedButton: {
        width: '80%',
        height: 55,
        borderRadius: 30,
        overflow: 'hidden',
        marginTop: 40,
    },
    buttonGradient: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    buttonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
    noBankAccount: {
        color: '#888',
        fontSize: 14,
        marginTop: 15,
    },
});

export default WelcomeScreen;