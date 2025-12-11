import React, { useState, useEffect } from 'react';
import { 
Modal, 
View, 
TextInput, 
TouchableOpacity, 
Text, 
StyleSheet, 
SafeAreaView,
KeyboardAvoidingView,
Platform 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from './styles';

export default function Editor({ visible, onClose, onSave, initialData }) {
const [title, setTitle] = useState('');
const [content, setContent] = useState('');

useEffect(() => {
    if (visible) {
    setTitle(initialData ? initialData.title : '');
    setContent(initialData ? initialData.content : '');
    }
}, [visible, initialData]);

const handleCalculate = () => {
    // оно ищет последовательности типа: 100 + 200
    const mathRegex = /(\d+(?:\.\d+)?\s*[\+\-\*\/]\s*\d+(?:\.\d+)?(?:\s*[\+\-\*\/]\s*\d+(?:\.\d+)?)*)/g;

    const newContent = content.replace(mathRegex, (match) => {
    try {
        //пропускаем если это уже решенное выражение (чтобы не дублировать "=")
        //есть ли рядом знак "="??????? ( не работает да и хуй с ним )
        const result = new Function('return ' + match)();
        if (Number.isFinite(result)) {
        const formattedResult = Number.isInteger(result) ? result : result.toFixed(2);
        return `${match} = ${formattedResult}`; 
        }
        return match;
    } catch (e) {
        return match;
    }
    });

    setContent(newContent);
};

const handleDone = () => {
    onSave(title, content);
    onClose();
};

return (
    <Modal visible={visible} animationType="slide" presentationStyle="pageSheet">
    <KeyboardAvoidingView 
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
    >
        <SafeAreaView style={styles.wrap}>
        <View style={styles.topBar}>
            <TouchableOpacity onPress={onClose} style={styles.cancelBtn}>
            <Text style={styles.btnText}>Отмена</Text>
            </TouchableOpacity>
            <View style={styles.rightButtons}>
            <TouchableOpacity onPress={handleCalculate} style={styles.calcBtn}>
                <Ionicons name="calculator-outline" size={24} color={colors.blue} />
                <Text style={styles.calcText}>Посчитать</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={handleDone}>
                <Text style={[styles.btnText, { fontWeight: 'bold' }]}>Готово</Text>
            </TouchableOpacity>
            </View>
        </View>

        <TextInput
            style={styles.inputTitle}
            placeholder="Заголовок"
            value={title}
            onChangeText={setTitle}
            placeholderTextColor="#C7C7CC"
        />
        <TextInput
            style={styles.inputContent}
            placeholder="Пиши здесь. Например: хлеб 50 + 20..."
            value={content}
            onChangeText={setContent}
            multiline
            textAlignVertical="top"
            placeholderTextColor="#C7C7CC"
        />

        </SafeAreaView>
    </KeyboardAvoidingView>
    </Modal>
);
}

const styles = StyleSheet.create({
wrap: {
    flex: 1,
    backgroundColor: colors.card,
},
topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
},
rightButtons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
},
cancelBtn: {
    padding: 5,
},
btnText: {
    color: colors.blue,
    fontSize: 17,
},

calcBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E1F5FE',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    marginRight: 10,
},
calcText: {
    color: colors.blue,
    marginLeft: 5,
    fontSize: 14,
    fontWeight: '600',
},
inputTitle: {
    fontSize: 24,
    fontWeight: '700',
    padding: 16,
    color: colors.text,
},
inputContent: {
    flex: 1,
    fontSize: 17,
    padding: 16,
    paddingTop: 0,
    color: colors.text,
    lineHeight: 24,
},
});