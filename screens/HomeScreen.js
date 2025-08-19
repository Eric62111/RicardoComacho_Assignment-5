import React, { useContext, useState } from 'react';
import { ScrollView } from 'react-native';
import SearchBar from '../components/SearchBar';
import MenuCategories from '../components/MenuCategories';
import MenuItem from '../components/MenuItem';
import { AppContext } from '../context/Appcontext';
import { menuData } from '../data/menuData';
import Hero from '../components/Hero';

export default function HomeScreen({ navigation }) {
  const { profile } = useContext(AppContext);
  const [query, setQuery] = useState('');

  const filteredMenu = menuData.filter(item =>
    item.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <ScrollView style={{ padding: 10 }}>
      <Hero />

      <SearchBar value={query} onChange={setQuery} />
      <MenuCategories />
      {filteredMenu.map((item, index) => (
        <MenuItem key={index} item={item} />
      ))}
    </ScrollView>
  );
}
