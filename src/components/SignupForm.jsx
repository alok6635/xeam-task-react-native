import React, { useState } from 'react';
import { ScrollView, Text, TouchableOpacity, StyleSheet, View, KeyboardAvoidingView, Platform } from 'react-native';
import ReusableInput from './ReusableInput';
import Toast from './Toast';

const initialState = {
  name: '',
  email: '',
  password: '',
  bio: '',
  gender: '',
  hobbies: [],
  terms: false,
  dob: '',
  resume: '',
  country: ''
};

const SignupForm = () => {
  const [formData, setFormData] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [toast, setToast] = useState(null);

  const validateField = (name, value) => {
    let error = '';
    switch (name) {
      case 'name':
        if (!value) error = 'Name is required';
        break;
      case 'email':
        if (!value) {
          error = 'Email is required';
        } else {
          const emailRegex = /^[^\s@]+@[^\s@.]+\.[^\s@.]+(\.[^\s@.]+)?$/;
          if (!emailRegex.test(value)) {
            error = 'Invalid email format';
          }
        }
        break;
      case 'password':
        if (!value || value.length < 6) error = 'Min 6 characters required';
        break;
      case 'bio':
        if (!value) error = 'Bio is required';
        break;
      case 'gender':
        if (!value) error = 'Please select gender';
        break;
      case 'hobbies':
        if (!value || value.length === 0) error = 'Select at least one hobby';
        break;
      case 'terms':
        if (!value) error = 'You must accept terms';
        break;
      case 'dob':
        if (!value) error = 'Date of birth required';
        break;
      case 'resume':
        if (!value) error = 'Resume upload is required';
        break;
      case 'country':
        if (!value) error = 'Country selection is required';
        break;
      default:
        break;
    }
    return error;
  };

  const handleChange = (name, value) => {
    setFormData(prev => ({ ...prev, [name]: value }));
    const error = validateField(name, value);
    setErrors(prev => ({ ...prev, [name]: error }));
  };

  const handleSubmit = async () => {
    const newErrors = {};
    Object.keys(formData).forEach(key => {
      const error = validateField(key, formData[key]);
      if (error) {
        newErrors[key] = error;
      }
    });
    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setToast({ type: 'success', message: 'Task saved successfully' });
      setTimeout(() => setToast(null), 2000);
      console.log('Submitted Form Data:', JSON.stringify(formData, null, 2));
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.fullScreen}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      {/* Showing toast message */}
      {toast && (
        <Toast type={toast.type} message={toast.message} onDismiss={() => setToast(null)}/>
      )}

      <ScrollView contentContainerStyle={styles.scrollContainer}>
      {/* Reusable Components */}
        <ReusableInput type="text" name="name" label="Full Name" value={formData.name} onChange={handleChange} error={errors.name} placeholder="Enter name" />
        <ReusableInput type="email" name="email" label="Email" value={formData.email} onChange={handleChange} error={errors.email} placeholder="Enter email" />
        <ReusableInput type="password" name="password" label="Password" value={formData.password} onChange={handleChange} error={errors.password} placeholder="Enter password" />
        <ReusableInput type="text-multiline" name="bio" label="Bio" value={formData.bio} onChange={handleChange} error={errors.bio} placeholder="Write about yourself" />
        <ReusableInput type="dropdown" name="country" label="Country" value={formData.country} onChange={handleChange} options={['India', 'USA', 'UK']} error={errors.country} />
        <ReusableInput type="radio" name="gender" label="Gender" value={formData.gender} onChange={handleChange} options={['Male', 'Female', 'Other']} error={errors.gender} />
        <ReusableInput type="checkbox-group" name="hobbies" label="Hobbies" value={formData.hobbies} onChange={handleChange} options={['Reading', 'Gaming', 'Traveling']} error={errors.hobbies} />
        <ReusableInput type="checkbox" name="terms" label="Accept Terms and Conditions" value={formData.terms} onChange={handleChange} error={errors.terms} />
        <ReusableInput type="date" name="dob" label="Date of Birth" value={formData.dob} onChange={handleChange} error={errors.dob} />
        <ReusableInput type="file" name="resume" label="Upload Resume" value={formData.resume} onChange={handleChange} error={errors.resume} />
      </ScrollView>

      <View style={styles.btnContainer}>
        <TouchableOpacity onPress={handleSubmit} style={styles.btn}>
          <Text style={styles.btnText}>Submit</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

export default SignupForm;

const styles = StyleSheet.create({
  fullScreen: {
    flex: 1,
    backgroundColor: '#f9f9f9',
  },
  scrollContainer: {
    padding: 20,
    paddingBottom: 100,
  },
  btnContainer: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    backgroundColor: '#f9f9f9',
    padding: 16,
    borderTopWidth: 1,
    borderColor: '#ccc',
  },
  btn: {
    backgroundColor: '#007BFF',
    padding: 14,
    borderRadius: 8,
  },
  btnText: {
    color: 'white',
    fontSize: 16,
    textAlign: 'center',
    fontWeight: 'bold',
  },
});
