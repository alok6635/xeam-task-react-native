import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import DatePicker from 'react-native-date-picker';
import DocumentPicker from 'react-native-document-picker';

const ReusableInput = ({ type, label, value, onChange, name, placeholder, options = [], error }) => {
  const [showDropdown, setShowDropdown] = useState({});

  const handleCheckboxGroup = (item) => {
    const updated = value.includes(item) ? value.filter(i => i !== item) : [...value, item];
    onChange(name, updated);
  };
  
  // method for browse file-
  const handleFilePick = async () => {
    try {
      const res = await DocumentPicker.pick({
        type: [DocumentPicker.types.allFiles],
      });
      const file = res[0];
      onChange(name, file.name || file.uri);
    } catch (err) {
      if (!DocumentPicker.isCancel(err)) console.log(err);
    }
  };

  const formatDate = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

  const renderInput = () => {
    switch (type) {
      case 'text':
      case 'email':
      case 'password':
        return (
          <TextInput
            style={[styles.input, error && styles.errorBorder]}
            value={value}
            placeholder={placeholder}
            secureTextEntry={type === 'password'}
            keyboardType={type === 'email' ? 'email-address' : 'default'}
            onChangeText={text => onChange(name, text)}
          />
        );
      case 'text-multiline':
        return (
          <TextInput
            style={[styles.input, styles.multilineInput, error && styles.errorBorder]}
            value={value}
            placeholder={placeholder}
            multiline
            numberOfLines={3}
            onChangeText={text => onChange(name, text)}
          />
        );
      case 'dropdown':
        const [searchText, setSearchText] = useState('');
        const filteredOptions = options.filter(opt =>
          opt.toLowerCase().includes(searchText.toLowerCase())
        );

        return (
          <View style={styles.dropdownContainer}>
            <TouchableOpacity
              style={[styles.dropdownSelector, error && styles.errorBorder]}
              onPress={() => setShowDropdown(prev => ({ ...prev, [name]: !prev[name] }))}
            >
              <Text style={styles.dropdownSelectorText}>
                {value || placeholder || 'Select an option'}
              </Text>
            </TouchableOpacity>
            {showDropdown[name] && (
              <View style={styles.dropdownOptions}>
                <TextInput
                  placeholder="Search..."
                  style={styles.dropdownSearch}
                  value={searchText}
                  onChangeText={setSearchText}
                />
                {filteredOptions.map(opt => (
                  <TouchableOpacity
                    key={opt}
                    onPress={() => {
                      onChange(name, opt);
                      setSearchText('');
                      setShowDropdown(prev => ({ ...prev, [name]: false }));
                    }}
                    style={[
                      styles.dropdownOption,
                      value === opt && styles.dropdownOptionActive,
                    ]}
                  >
                    <Text style={styles.dropdownOptionText}>{opt}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>
        );
      case 'radio':
        return (
          <View style={styles.optionGroup}>
            {options.map(opt => (
              <TouchableOpacity
                key={opt}
                onPress={() => onChange(name, opt)}
                style={styles.optionItem}
              >
                <Text style={styles.optionText}>{value === opt ? '🔘' : '⚪'} {opt}</Text>
              </TouchableOpacity>
            ))}
          </View>
        );
      case 'checkbox':
        return (
          <TouchableOpacity
            onPress={() => onChange(name, !value)}
            style={styles.checkboxOption}
          >
            <Text style={styles.optionText}>{value ? '☑' : '☐'} {label}</Text>
          </TouchableOpacity>
        );
      case 'checkbox-group':
        return (
          <View style={styles.optionGroup}>
            {options.map(opt => (
              <TouchableOpacity
                key={opt}
                onPress={() => handleCheckboxGroup(opt)}
                style={styles.optionItem}
              >
                <Text style={styles.optionText}>{value.includes(opt) ? '☑' : '☐'} {opt}</Text>
              </TouchableOpacity>
            ))}
          </View>
        );
      case 'date':
        return (
          <View>
            <TouchableOpacity
              onPress={() => setShowDropdown(prev => ({ ...prev, [name]: true }))}
              style={[styles.input, error && styles.errorBorder]}
            >
              <Text>
                {value
                  ? (() => {
                    const date = new Date(value);
                    const year = date.getFullYear();
                    const month = String(date.getMonth() + 1).padStart(2, '0');
                    const day = String(date.getDate()).padStart(2, '0');
                    return `${year}-${month}-${day}`;
                  })()
                  : 'Select Date'}
              </Text>
            </TouchableOpacity>
            {showDropdown[name] && (
              <DatePicker
                modal
                open={showDropdown[name]}
                date={value ? new Date(value) : new Date()}
                mode="date"
                onConfirm={(selectedDate) => {
                  setShowDropdown(prev => ({ ...prev, [name]: false }));
                  onChange(name, formatDate(selectedDate))
                }}
                onCancel={() => {
                  setShowDropdown(prev => ({ ...prev, [name]: false }));
                }}
              />
            )}
          </View>
        );
      case 'file':
        return (
          <TouchableOpacity
            onPress={handleFilePick}
            style={[styles.input, error && styles.errorBorder]}
          >
            <Text>{value || 'Browse File'}</Text>
          </TouchableOpacity>
        );
      default:
        return null;
    }
  };

  return (
    <View style={styles.inputGroup}>
      {label && type !== 'checkbox' && <Text style={styles.label}>{label}</Text>}
      {renderInput()}
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  inputGroup: {
    marginBottom: 15
  },
  label: {
    marginBottom: 6,
    fontWeight: '600',
    fontSize: 15,
    color: '#333'
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    paddingHorizontal: 5,
    paddingVertical: 5,
    fontSize: 16,
    justifyContent: 'center'
  },
  multilineInput: {
    height: 60,
    textAlignVertical: 'top'
  },
  errorBorder: {
    borderColor: '#ff3b30'
  },
  errorText: {
    color: '#ff3b30',
    marginTop: 4,
    fontSize: 13
  },
  dropdownContainer: {
    position: 'relative'
  },
  dropdownSelector: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    padding: 12,
    backgroundColor: '#fff',
  },
  dropdownSelectorText: {
    fontSize: 16
  },
  dropdownOptions: {
    position: 'absolute',
    top: 50,
    width: '100%',
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    zIndex: 10,
    maxHeight: 150,
  },
  dropdownOption: {
    padding: 12
  },
  dropdownOptionActive: {
    backgroundColor: '#007BFF'
  },
  dropdownOptionText: {
    fontSize: 16
  },
  optionGroup: {
    marginTop: 4
  },
  optionItem: {
    marginVertical: 4
  },
  optionText: {
    fontSize: 16
  },
  checkboxOption: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  dropdownContainer: {
    position: 'relative',
    zIndex: 10,
  },

  dropdownSelector: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    padding: 12,
    backgroundColor: '#fff',
  },

  dropdownSelectorText: {
    fontSize: 16,
    color: '#333',
  },

  dropdownOptions: {
    position: 'absolute',
    top: 55,
    width: '100%',
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    maxHeight: 180,
    overflow: 'hidden',
  },

  dropdownSearch: {
    borderBottomWidth: 1,
    borderColor: '#ccc',
    paddingHorizontal: 10,
    paddingVertical: 8,
    fontSize: 16,
    backgroundColor: '#f9f9f9',
  },

  dropdownOption: {
    paddingVertical: 10,
    paddingHorizontal: 12,
  },

  dropdownOptionActive: {
    backgroundColor: '#007BFF20',
  },
  dropdownOptionText: {
    fontSize: 16,
    color: '#333',
  },
});



export default ReusableInput;
