import { StyleSheet } from 'react-native';

export const colors = {
  bg: '#191622',      //фон
  card: '#2c263dff',    //карточки
  text: '#cececeff',    //текст
  sub: '#8E8E93',     //текст для дат
  blue: '#690031ff',    //акцент
  red: '#910700ff',     //ошибки/удаления
  border: '#310033ff',  //границы
};

export const globalStyles = StyleSheet.create({
container: {
    flex: 1,
    backgroundColor: colors.bg,
},
header: {
    paddingTop: 60,
    paddingBottom: 15,
    paddingHorizontal: 20,
    backgroundColor: colors.bg,
},
title: {
    fontSize: 32,
    fontWeight: '700',
    color: colors.text,
},
fab: { 
    position: 'absolute',
    bottom: 40,
    right: 30,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.blue,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
},
});