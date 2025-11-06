import React from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet } from 'react-native';

const SearchBar = ({ searchQuery, onSearchChange, statusFilter, onStatusFilterChange, onClearFilters }) => {
  return (
    <View style={styles.searchContainer}>
      {/* Search Input */}
      <TextInput
        style={styles.searchInput}
        placeholder="Search tasks by title..."
        value={searchQuery}
        onChangeText={onSearchChange}
      />
      
      {/* Status Filter Buttons */}
      <View style={styles.filterContainer}>
        <TouchableOpacity
          style={[
            styles.filterButton,
            statusFilter === 'pending' && styles.filterButtonActive
          ]}
          onPress={() => onStatusFilterChange('pending')}
        >
          <Text style={[
            styles.filterButtonText,
            statusFilter === 'pending' && styles.filterButtonTextActive
          ]}>
            Pending
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[
            styles.filterButton,
            statusFilter === 'completed' && styles.filterButtonActive
          ]}
          onPress={() => onStatusFilterChange('completed')}
        >
          <Text style={[
            styles.filterButtonText,
            statusFilter === 'completed' && styles.filterButtonTextActive
          ]}>
            Completed
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={styles.clearButton}
          onPress={onClearFilters}
        >
          <Text style={styles.clearButtonText}>Clear</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  searchContainer: {
    backgroundColor: '#fff',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  searchInput: {
    backgroundColor: '#f5f5f5',
    padding: 12,
    borderRadius: 8,
    fontSize: 16,
    marginBottom: 12,
  },
  filterContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  filterButton: {
    flex: 1,
    padding: 10,
    borderRadius: 6,
    backgroundColor: '#f5f5f5',
    alignItems: 'center',
    marginHorizontal: 4,
  },
  filterButtonActive: {
    backgroundColor: '#2196F3',
  },
  filterButtonText: {
    color: '#666',
    fontWeight: '500',
  },
  filterButtonTextActive: {
    color: '#fff',
  },
  clearButton: {
    padding: 10,
    borderRadius: 6,
    backgroundColor: '#ffebee',
    alignItems: 'center',
    marginHorizontal: 4,
  },
  clearButtonText: {
    color: '#f44336',
    fontWeight: '500',
  },
});

export default SearchBar;