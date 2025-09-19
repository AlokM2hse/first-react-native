import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity } from "react-native";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    console.warn("Email:", email);
    console.warn("Password:", password);
    // Add your login logic here
  };

  return (
    <View className="flex-1 bg-white items-center justify-center px-6">
      {/* Title */}
      <Text className="text-2xl font-bold text-gray-800 mb-8">
        Login
      </Text>

      {/* Email Input */}
      <TextInput
        placeholder="Email"
        placeholderTextColor="#9CA3AF"
        className="w-full border-2 border-gray-300 rounded-xl px-4 py-3 mb-4 text-xl text-gray-900"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      {/* Password Input */}
      <TextInput
        placeholder="Password"
        placeholderTextColor="#9CA3AF"
        className="w-full border border-gray-300 rounded-xl px-4 py-3 mb-6 text-xl text-gray-900"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      {/* Login Button */}
      <TouchableOpacity
        className="w-full bg-green-500 rounded-xl py-3"
        onPress={handleLogin}
      >
        <Text className="text-center text-white font-semibold text-lg">
          Login
        </Text>
      </TouchableOpacity>

      {/* Signup Link */}
      <TouchableOpacity className="mt-4">
        <Text className="text-gray-500 text-sm">
          Don’t have an account? <Text className="text-green-600 font-semibold">Sign Up</Text>
        </Text>
      </TouchableOpacity>
    </View>
  );
}
