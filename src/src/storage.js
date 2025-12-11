import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = '@notes_data';

//загрузка массивов
export const load = async () => {
try {
    const json = await AsyncStorage.getItem(KEY);
    return json != null ? JSON.parse(json) : [];
} catch (e) {
    console.error(e);
    return [];
}
};

//массив заметок
export const save = async (notes) => {
try {
    const json = JSON.stringify(notes);
    await AsyncStorage.setItem(KEY, json);
} catch (e) {
    console.error(e);
}
};