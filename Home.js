import React, { useState, useEffect } from 'react';
import {
    StyleSheet,
    Text,
    View,
    FlatList,
    TouchableOpacity,
    Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@expo/vector-icons';
import { datasource } from './Data';

const Home = ({ navigation }) => {
    const [myData, setMyData] = useState([]);

    const getData = async () => {
        const datastr = await AsyncStorage.getItem('budgetData');
        if (datastr !== null) {
            setMyData(JSON.parse(datastr));
        } else {
            setMyData(datasource);
            await AsyncStorage.setItem('budgetData', JSON.stringify(datasource));
        }
    };

    useEffect(() => {
        const unsubscribe = navigation.addListener('focus', () => {
            getData();
        });
        return unsubscribe;
    }, [navigation]);

    const calculateSummary = () => {
        const totalIncome = myData
            .filter((item) => item.type === 'Income')
            .reduce((sum, item) => sum + (parseFloat(item.amount) || 0), 0);

        const totalExpense = myData
            .filter((item) => item.type !== 'Income')
            .reduce((sum, item) => sum + (parseFloat(item.amount) || 0), 0);

        const net = totalIncome - totalExpense;
        const statusMessage =
            net > 0
                ? `Surplus: +$${net.toFixed(2)}`
                : net < 0
                    ? `Deficit: -$${Math.abs(net).toFixed(2)}`
                    : 'Balanced: $0.00';

        Alert.alert(
            'Financial Summary',
            `Total Income: $${totalIncome.toFixed(2)}\n` +
            `Total Expenses: $${totalExpense.toFixed(2)}\n\n` +
            `${statusMessage}`
        );
    };

    const renderItem = ({ item, index }) => {
        const isIncome = item.type === 'Income';
        return (
            <TouchableOpacity
                style={styles.itemContainer}
                onPress={() =>
                    navigation.navigate('Edit', {
                        index: index,
                        key: item.key,
                        name: item.name,
                        amount: item.amount,
                        type: item.type,
                    })
                }
            >
                <View style={styles.itemTextGroup}>
                    <Text style={styles.itemName}>{item.name}</Text>
                    <Text style={styles.itemType}>{item.type}</Text>
                </View>
                <Text
                    style={[
                        styles.itemAmount,
                        { color: isIncome ? '#2e7d32' : '#c62828' },
                    ]}
                >
                    {isIncome ? '+' : '-'}${parseFloat(item.amount).toFixed(2)}
                </Text>
            </TouchableOpacity>
        );
    };

    return (
        <View style={styles.container}>
            <View style={styles.buttonRow}>
                <TouchableOpacity
                    style={[styles.actionBtn, { backgroundColor: '#1976d2' }]}
                    onPress={() => navigation.navigate('Add')}
                >
                    <Ionicons name="add" size={20} color="#fff" />
                    <Text style={styles.btnText}>Add Item</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.actionBtn, { backgroundColor: '#388e3c' }]}
                    onPress={calculateSummary}
                >
                    <Ionicons name="calculator" size={20} color="#fff" />
                    <Text style={styles.btnText}>Summary</Text>
                </TouchableOpacity>
            </View>

            <FlatList
                data={myData}
                renderItem={renderItem}
                keyExtractor={(item) => item.key}
                contentContainerStyle={styles.listContent}
                ListEmptyComponent={
                    <Text style={styles.emptyText}>No transactions yet. Tap "Add Item" to start.</Text>
                }
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f7fa',
        padding: 16,
    },
    buttonRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 16,
        gap: 12,
    },
    actionBtn: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 12,
        borderRadius: 8,
        gap: 6,
    },
    btnText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 16,
    },
    listContent: {
        paddingBottom: 20,
    },
    itemContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#fff',
        padding: 16,
        borderRadius: 10,
        marginBottom: 10,
        elevation: 2,
        shadowColor: '#000',
        shadowOpacity: 0.08,
        shadowRadius: 4,
        shadowOffset: { width: 0, height: 2 },
    },
    itemTextGroup: {
        justifyContent: 'center',
    },
    itemName: {
        fontSize: 16,
        fontWeight: '600',
        color: '#222',
    },
    itemType: {
        fontSize: 13,
        color: '#666',
        marginTop: 2,
    },
    itemAmount: {
        fontSize: 16,
        fontWeight: 'bold',
    },
    emptyText: {
        textAlign: 'center',
        marginTop: 40,
        color: '#777',
        fontSize: 15,
    },
});

export default Home;
