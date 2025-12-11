import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { colors } from './styles';

export default function Note({ item, onPress, onLongPress }) {
return (
    <TouchableOpacity 
    style={styles.card} 
    onPress={onPress}
    onLongPress={onLongPress}
    activeOpacity={0.7}
    >
    <Text style={styles.title} numberOfLines={1}>{item.title}</Text>
    <Text style={styles.content} numberOfLines={2}>{item.content}</Text>
    <Text style={styles.date}>{item.date}</Text>
    </TouchableOpacity>
);
}

const styles = StyleSheet.create({
card: {
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    marginHorizontal: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
},
title: {
    fontSize: 17,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 4,
},
content: {
    fontSize: 15,
    color: colors.sub,
    marginBottom: 8,
    lineHeight: 20,
},
date: {
    fontSize: 12,
    color: '#C7C7CC',
    textAlign: 'right',
}
});