import React, { useState } from 'react';
import {
    StyleSheet,
    Text,
    View,
    TextInput,
    TouchableOpacity,
    Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Picker } from '@react-native-picker/picker';

const Edit = ({ navigation, route }) => {
    const { index, key, name: initialName, amount: initialAmount, type: initialType } = route.params;

    const [name, setName] = useState(initialName);
    const [amount, setAmount] = useState(String(initialAmount));
    const [type, setType] = useState(initialType);

    const handleUpdate = async () => {
        const parsedAmount = parseFloat(amount);
        if (!name.trim() || isNaN(parsedAmount) || parsedAmount <= 0) {
            Alert.alert('Invalid Input', 'Please enter a valid description and positive dollar amount.');
            return;
        }

        const existingDataStr = await AsyncStorage.getItem('budgetData');
        const existingData = existingDataStr ? JSON.parse(existingDataStr) : [];

        existingData[index] = {
            key: key,
            name: name.trim(),
            amount: parsedAmount,
            type: type,
        };

        await AsyncStorage.setItem('budgetData', JSON.stringify(existingData));
        navigation.goBack();
    };

    const handleDelete = () => {
        Alert.alert('Confirm Delete', 'Are you sure you want to remove this entry?', [
            { text: 'Cancel', style: 'cancel' },
            {
                text: 'Delete',
                onPress: async () => {
                    const existingDataStr = await AsyncStorage.getItem('budgetData');
                    const existingData = existingDataStr ? JSON.parse(existingDataStr) : [];

                    existingData.splice(index, 1);

                    await AsyncStorage.setItem('budgetData', JSON.stringify(existingData));
                    navigation.goBack();
                },
            },
        ]);
    };

    return (
        <View style={styles.container}>
            <Text style={styles.label}>Description</Text>
            <TextInput
                style={styles.input}
                value={name}
                onChangeText={setName}
            />

            <Text style={styles.label}>Dollar Amount ($)</Text>
            <TextInput
                style={styles.input}
                keyboardType="numeric"
                value={amount}
                onChangeText={setAmount}
            />

            <Text style={styles.label}>Type</Text>
            <View style={styles.pickerWrapper}>
                <Picker
                    selectedValue={type}
                    onValueChange={(itemValue) => setType(itemValue)}
                >
                    <Picker.Item label="Expense" value="Expense" />
                    <Picker.Item label="Income" value="Income" />
                </Picker>
            </View>

            <View style={styles.buttonRow}>
                <TouchableOpacity
                    style={[styles.btn, { backgroundColor: '#1976d2' }]}
                    onPress={handleUpdate}
                >
                    <Text style={styles.btnText}>Save</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.btn, { backgroundColor: '#d32f2f' }]}
                    onPress={handleDelete}
                >
                    <Text style={styles.btnText}>Delete</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f7fa',
        padding: 20,
    },
    label: {
        fontSize: 15,
        fontWeight: '600',
        color: '#333',
        marginBottom: 6,
        marginTop: 12,
    },
    input: {
        backgroundColor: '#fff',
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 8,
        padding: 12,
        fontSize: 16,
    },
    pickerWrapper: {
        backgroundColor: '#fff',
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 8,
        overflow: 'hidden',
    },
    buttonRow: {
        flexDirection: 'row',
        gap: 12,
        marginTop: 28,
    },
    btn: {
        flex: 1,
        padding: 15,
        borderRadius: 8,
        alignItems: 'center',
    },
    btnText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 16,
    },
});

export default Edit;
