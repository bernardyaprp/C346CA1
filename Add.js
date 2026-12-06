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

const Add = ({ navigation }) => {
    const [name, setName] = useState('');
    const [amount, setAmount] = useState('');
    const [type, setType] = useState('Expense');

    const handleSave = async () => {
        const parsedAmount = parseFloat(amount);
        if (!name.trim() || isNaN(parsedAmount) || parsedAmount <= 0) {
            Alert.alert('Invalid Input', 'Please enter a valid description and positive dollar amount.');
            return;
        }

        const existingDataStr = await AsyncStorage.getItem('budgetData');
        const existingData = existingDataStr ? JSON.parse(existingDataStr) : [];

        const newItem = {
            key: Date.now().toString(),
            name: name.trim(),
            amount: parsedAmount,
            type: type,
        };

        const updatedData = [newItem, ...existingData];
        await AsyncStorage.setItem('budgetData', JSON.stringify(updatedData));
        navigation.goBack();

    };

    return (
        <View style={styles.container}>
            <Text style={styles.label}>Description</Text>
            <TextInput
                style={styles.input}
                placeholder="e.g., Salary, Coffee, Rent"
                value={name}
                onChangeText={setName}
            />

            <Text style={styles.label}>Dollar Amount ($)</Text>
            <TextInput
                style={styles.input}
                placeholder="0.00"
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

            <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
                <Text style={styles.saveBtnText}>Save Transaction</Text>
            </TouchableOpacity>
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
    saveBtn: {
        backgroundColor: '#1976d2',
        padding: 15,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 28,
    },
    saveBtnText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 16,
    },
});

export default Add;
