import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, Alert, StatusBar, Share, ActionSheetIOS, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Clipboard from 'expo-clipboard';

import { globalStyles, colors } from './src/src/styles';
import * as Storage from './src/src/storage';
import Note from './src/src/Note';
import Editor from './src/src/Editor';

export default function App() {
  const [notes, setNotes] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedNote, setSelectedNote] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const data = await Storage.load();
    setNotes(data);
  };

  const exportAllNotes = async () => {
    try {
      const jsonStats = JSON.stringify(notes, null, 2);
      await Share.share({
        message: jsonStats,
        title: 'Резервная копия заметок'
      });
    } catch (error) {
      Alert.alert('Ошибка', error.message);
    }
  };

  const importNotesFromClipboard = async () => {
    try {
      const content = await Clipboard.getStringAsync();

      if (!content) {
        Alert.alert('Ошибка', 'Буфер обмена пуст. Скопируйте JSON с заметками.');
        return;
      }

      let newData;
      try {
        newData = JSON.parse(content);
      } catch (e) {
        Alert.alert('Ошибка формата', 'В буфере обмена не валидный JSON. Скопируйте текст корректно.');
        return;
      }

      if (!Array.isArray(newData)) {
        if (typeof newData === 'object' && newData.title) {
          newData = [newData];
        } else {
          Alert.alert('Ошибка', 'Данные не похожи на заметки.');
          return;
        }
      }
      const notesToAdd = newData.map(note => ({
        ...note,
        id: Date.now().toString() + Math.random().toString().substr(2, 5),
        title: note.title + ' (Импорт)'
      }));

      const mergedNotes = [...notesToAdd, ...notes];
      setNotes(mergedNotes);
      Storage.save(mergedNotes);
      
      Alert.alert('Успех', `Добавлено заметок: ${notesToAdd.length}`);

    } catch (error) {
      Alert.alert('Критическая ошибка', error.message);
    }
  };

  const showMenu = () => {
    Alert.alert(
      "Управление данными",
      "Выберите действие",
      [
        { text: "Отмена", style: "cancel" },
        { text: "📤 Отправить другу (Экспорт)", onPress: exportAllNotes },
        { text: "📥 Вставить из буфера (Импорт)", onPress: importNotesFromClipboard }
      ]
    );
  };

  const handleSave = (title, content) => {
    if (!title.trim() && !content.trim()) return;
    let newNotes;
    const now = new Date().toLocaleDateString();

    if (selectedNote) {
      newNotes = notes.map(n => n.id === selectedNote.id 
        ? { ...n, title, content, date: now } 
        : n
      );
    } else {
      const item = {
        id: Date.now().toString(),
        title: title || 'Без названия',
        content,
        date: now
      };
      newNotes = [item, ...notes];
    }
    setNotes(newNotes);
    Storage.save(newNotes);
  };

  const askDelete = (id) => {
    Alert.alert('Удалить?', null, [
      { text: 'Отмена', style: 'cancel' },
      { 
        text: 'Удалить', 
        style: 'destructive', 
        onPress: () => {
          const clean = notes.filter(n => n.id !== id);
          setNotes(clean);
          Storage.save(clean);
        }
      }
    ]);
  };

  const openEditor = (note = null) => {
    setSelectedNote(note);
    setModalVisible(true);
  };

  return (
    <View style={globalStyles.container}>
      <StatusBar barStyle="dark-content" />
      
      <View style={[globalStyles.header, { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }]}>
        <Text style={globalStyles.title}>Заметки</Text>

        <TouchableOpacity onPress={showMenu} style={{ padding: 5 }}>
          <Ionicons name="settings-outline" size={28} color={colors.blue} />
        </TouchableOpacity>
      </View>

      <FlatList
        data={notes}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <Note 
            item={item} 
            onPress={() => openEditor(item)}
            onLongPress={() => askDelete(item.id)}
          />
        )}
      />

      <TouchableOpacity style={globalStyles.fab} onPress={() => openEditor()}>
        <Ionicons name="add" size={32} color="white" />
      </TouchableOpacity>

      <Editor 
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onSave={handleSave}
        initialData={selectedNote}
      />
    </View>
  );
}