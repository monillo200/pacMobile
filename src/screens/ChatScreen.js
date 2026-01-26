import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import io from 'socket.io-client';

// ⚠️ IMPORTANTE: Reemplaza esta IP con la IP de tu computadora (cmd -> ipconfig)
// Ejemplo: 'http://192.168.0.15:4050'
const SOCKET_URL = 'http://192.168.1.39:4050';

export default function ChatScreen() {
    const [message, setMessage] = useState('');
    const [messages, setMessages] = useState([]);
    const [socket, setSocket] = useState(null);
    const [isConnected, setIsConnected] = useState(false); // Estado para UI

    useEffect(() => {
        const newSocket = io(SOCKET_URL);
        setSocket(newSocket);
        console.log("Intentando conectar a:", SOCKET_URL);

        newSocket.on('connect', () => {
            console.log('✅ CONECTADO. ID:', newSocket.id);
            setIsConnected(true);
        });

        newSocket.on('disconnect', () => {
            console.log('⚠️ DESCONECTADO');
            setIsConnected(false);
        });

        newSocket.on('connect_error', (err) => {
            console.log('❌ ERROR:', err.message);
            setIsConnected(false);
        });

        newSocket.on('chat message', (msg) => {
            console.log('📩 Mensaje recibido en cliente:', msg);
            setMessages(prevMessages => [...prevMessages, msg]);
        });

        return () => newSocket.disconnect();
    }, []);

    const sendMessage = () => {
        if (message.trim() && socket) {
            const payload = {
                text: message,
                id: Date.now().toString(),
                user: 'Usuario'
            };

            console.log("📤 Enviando:", payload); // Log para verificar
            socket.emit('chat message', payload);
            setMessage('');
        } else {
            console.log("❌ No se pudo enviar. Socket:", !!socket, "Mensaje:", message);
        }
    };

    const renderItem = ({ item }) => (
        <View style={styles.msgContainer}>
            <Text style={styles.msgText}>{item.text}</Text>
        </View>
    );

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            keyboardVerticalOffset={90}
        >
            <View style={[styles.header, { backgroundColor: isConnected ? '#10b981' : '#ef4444' }]}>
                <Text style={styles.title}>Chat Soporte</Text>
                <Text style={styles.subtitle}>
                    {isConnected ? '🟢 CONECTADO' : '🔴 DESCONECTADO'} ({SOCKET_URL})
                </Text>
            </View>

            <FlatList
                data={messages}
                renderItem={renderItem}
                keyExtractor={item => item.id}
                contentContainerStyle={styles.listContent}
            />

            <View style={styles.inputContainer}>
                <TextInput
                    style={styles.input}
                    value={message}
                    onChangeText={setMessage}
                    placeholder="Escribe un mensaje..."
                />
                <TouchableOpacity onPress={sendMessage} style={styles.sendButton}>
                    <Text style={styles.sendText}>Enviar</Text>
                </TouchableOpacity>
            </View>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    header: {
        padding: 20,
        paddingTop: 50,
        backgroundColor: '#0047BB',
        alignItems: 'center'
    },
    title: {
        color: 'white',
        fontSize: 20,
        fontWeight: 'bold'
    },
    subtitle: {
        color: '#e0e0e0',
        fontSize: 12
    },
    listContent: {
        padding: 20,
    },
    msgContainer: {
        backgroundColor: 'white',
        padding: 15,
        borderRadius: 10,
        marginBottom: 10,
        alignSelf: 'flex-start',
        maxWidth: '80%',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2
    },
    msgText: {
        fontSize: 16,
        color: '#333'
    },
    inputContainer: {
        flexDirection: 'row',
        padding: 15,
        backgroundColor: 'white',
        alignItems: 'center',
        borderTopWidth: 1,
        borderTopColor: '#eee'
    },
    input: {
        flex: 1,
        backgroundColor: '#f9f9f9',
        padding: 10,
        borderRadius: 20,
        marginRight: 10,
        borderWidth: 1,
        borderColor: '#ddd'
    },
    sendButton: {
        padding: 10,
        backgroundColor: '#0047BB',
        borderRadius: 20,
        paddingHorizontal: 20
    },
    sendText: {
        color: 'white',
        fontWeight: 'bold'
    }
});
