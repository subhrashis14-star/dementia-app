import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Linking } from 'react-native';
import { useNavigation } from '@react-navigation/native';

// Simple Custom Header Component with Back Button
const CustomHeader = () => {
    const navigation = useNavigation();

    // Critical Logic: Handle navigation back
    const handleGoBack = () => {
        if (navigation.canGoBack()) {
            navigation.goBack();
        } else {
            // Fallback if the user somehow lands here without a history
            navigation.navigate('Home'); 
        }
    };

    return (
        <View style={headerStyles.container}>
            <TouchableOpacity onPress={handleGoBack} style={headerStyles.backButton}>
                {/* Ensure the back arrow is wrapped in Text! */}
                <Text style={headerStyles.backButtonText}>{"< Back"}</Text> 
            </TouchableOpacity>
            <Text style={headerStyles.title}>Support & Resources</Text>
            {/* Filler to align title */}
            <View style={headerStyles.backButton} /> 
        </View>
    );
};

// Data for Support Groups
const supportResources = [
    { name: "Alzheimer's & Dementia Helpline (National, India)", link: "tel:1800-22-0066", description: "All-India Toll-Free Helpline" },
    { name: "Dementia India Foundation", link: "https://www.dementia-india.org/", description: "Connect with local support groups and experts." },
    { name: "Alzheimer's Society UK (International Resource)", link: "https://www.alzheimers.org.uk/", description: "Excellent international resources and educational content." },
    { name: "National Institute of Mental Health and Neuro Sciences (NIMHANS)", link: "http://www.nimhans.ac.in/", description: "Premier institute for neurological care and research." },
];

export default function SupportScreen() {
    // This wrapper is needed because this file seems to be using a custom header
    return (
        <View style={styles.mainContainer}>
            <CustomHeader />
            <ScrollView contentContainerStyle={styles.contentContainer}>
                
                <Text style={styles.sectionTitle}>Mental Health and Dementia Support</Text>
                <Text style={styles.sectionSubtitle}>These organizations provide information, helplines, and community resources.</Text>

                {supportResources.map((res, index) => (
                    <View key={index} style={styles.card}>
                        <Text style={styles.cardTitle}>{res.name}</Text>
                        <Text style={styles.cardDescription}>{res.description}</Text>
                        <TouchableOpacity 
                            onPress={() => Linking.openURL(res.link)} 
                            style={styles.linkButton}
                        >
                             {/* Ensure all action text is wrapped in Text! */}
                            <Text style={styles.linkButtonText}>Visit Website / Call</Text>
                        </TouchableOpacity>
                    </View>
                ))}

                 <Text style={styles.footerText}>
                    Disclaimer: This app provides educational awareness only and is not a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of a qualified health provider with any questions you may have regarding a medical condition.
                </Text>

            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        backgroundColor: '#F3F4F6',
    },
    contentContainer: {
        padding: 20,
        alignItems: 'center',
    },
    sectionTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#1F2937',
        marginTop: 10,
        marginBottom: 5,
        textAlign: 'center',
    },
    sectionSubtitle: {
        fontSize: 16,
        color: '#6B7280',
        marginBottom: 20,
        textAlign: 'center',
    },
    card: {
        backgroundColor: '#FFFFFF',
        padding: 15,
        borderRadius: 10,
        width: '100%',
        marginBottom: 15,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 2,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#4F46E5',
        marginBottom: 5,
    },
    cardDescription: {
        fontSize: 14,
        color: '#374151',
        marginBottom: 10,
    },
    linkButton: {
        backgroundColor: '#059669',
        padding: 10,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 5,
    },
    linkButtonText: {
        color: '#FFFFFF',
        fontWeight: '600',
        fontSize: 15,
    },
    footerText: {
        fontSize: 12,
        color: '#9CA3AF',
        marginTop: 20,
        textAlign: 'center',
        paddingHorizontal: 10,
    }
});

const headerStyles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 10,
        paddingTop: 40, 
        paddingBottom: 10,
        backgroundColor: '#4F46E5', // Primary color for header
        borderBottomWidth: 1,
        borderBottomColor: '#374151',
    },
    backButton: {
        padding: 10,
    },
    backButtonText: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
    },
    title: {
        color: 'white',
        fontSize: 20,
        fontWeight: 'bold',
    },
});
