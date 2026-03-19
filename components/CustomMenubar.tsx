import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface CustomMenubarProps {
  state: any;
  descriptors: any;
  navigation: any;
}

const CustomMenubar: React.FC<CustomMenubarProps> = ({ state, descriptors, navigation }) => {
  return (
    <View style={styles.menubar}>
      {state.routes.map((route: any, index: number) => {
        const { options } = descriptors[route.key];
        const label =
          options.tabBarLabel !== undefined
            ? options.tabBarLabel
            : options.title !== undefined
            ? options.title
            : route.name;

        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        const onLongPress = () => {
          navigation.emit({
            type: 'tabLongPress',
            target: route.key,
          });
        };

        // Get icon based on route name
        const getIcon = () => {
          const iconColor = isFocused ? '#4CAF50' : '#888';
          const iconSize = 24;

          switch (route.name) {
            case 'index':
              return <Ionicons name="home-outline" size={iconSize} color={iconColor} />;
            case 'HistoryScreen':
              return <Ionicons name="search-outline" size={iconSize} color={iconColor} />;
            case 'support':
              return <Ionicons name="help-circle-outline" size={iconSize} color={iconColor} />;
            case 'profile':
              return <Ionicons name="person-outline" size={iconSize} color={iconColor} />;
            default:
              return <Ionicons name="home-outline" size={iconSize} color={iconColor} />;
          }
        };

        return (
          <TouchableOpacity
            key={route.key}
            accessibilityRole="button"
            accessibilityState={isFocused ? { selected: true } : {}}
            accessibilityLabel={options.tabBarAccessibilityLabel}
            testID={options.tabBarTestID}
            onPress={onPress}
            onLongPress={onLongPress}
            style={styles.tabItem}
          >
            {getIcon()}
            <Text
              style={[
                styles.tabLabel,
                { color: isFocused ? '#4CAF50' : '#888' },
              ]}
            >
              {label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  menubar: {
    flexDirection: 'row',
    backgroundColor: '#1a1a1a',
    borderTopWidth: 0,
    paddingBottom: Platform.OS === 'ios' ? 20 : 10,
    paddingTop: 10,
    height: Platform.OS === 'ios' ? 85 : 65,
    elevation: 0,
    shadowOpacity: 0,
    borderTopColor: 'transparent',
  },
  tabItem: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 8,
  },
  tabLabel: {
    fontSize: 11,
    marginTop: 4,
    fontWeight: '500',
  },
});

export default CustomMenubar;
