import React, { useLayoutEffect } from 'react';
import { View, StyleSheet, ActivityIndicator, Text, Platform } from 'react-native';
import { WebView } from 'react-native-webview';

export default function PdfViewerScreen({ route, navigation }) {
    // Recibimos la URL y flags. isPdf determina si usamos el hack de Google Docs (Android)
    const { url, title, isPdf = true } = route.params || {};

    useLayoutEffect(() => {
        navigation.setOptions({
            title: title || 'Visor de Documentos',
            headerBackTitle: 'Volver'
        });
    }, [navigation, title]);

    if (!url) {
        return (
            <View style={styles.center}>
                <Text style={styles.errorText}>No se proporcionó una URL válida.</Text>
            </View>
        );
    }

    // LOGICA IMPORTANTE:
    // - Si es PDF en Android -> Usamos Google Docs Viewer (WebView no abre PDF directo).
    // - Si es DICOM/Web o iOS -> Usamos la URL directa.
    const viewerUrl = (Platform.OS === 'android' && isPdf)
        ? `https://docs.google.com/gview?embedded=true&url=${encodeURIComponent(url)}`
        : url;

    return (
        <View style={styles.container}>
            <WebView
                source={{ uri: viewerUrl }}
                style={{ flex: 1 }}
                startInLoadingState={true}
                renderLoading={() => (
                    <View style={styles.loadingContainer}>
                        <ActivityIndicator size="large" color="#0047BB" />
                        <Text style={{ marginTop: 10, color: '#0047BB' }}>Cargando documento...</Text>
                    </View>
                )}
                onError={(err) => console.log("WebView Error:", err)}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#fff' },
    center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
    loadingContainer: {
        position: 'absolute',
        top: 0, left: 0, right: 0, bottom: 0,
        justifyContent: 'center', alignItems: 'center',
        backgroundColor: '#fff'
    },
    errorText: { color: 'red', fontSize: 16 }
});
