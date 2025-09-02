import React from "react";
import { View, Button, Alert } from "react-native";
import RazorpayCheckout from "react-native-razorpay";
import axios from "axios";

const CheckoutScreen = () => {
  const startPayment = async () => {
    try {
      // 1️⃣ Create order on backend
      const { data } = await axios.post("http://10.0.2.2:5000/api/order/create", {
        amount: 100, // Rs.100
      });

      // 2️⃣ Open Razorpay Checkout
      const options = {
        description: "Credits purchase",
        image: "https://your-logo-url.png",
        currency: "INR",
        key: "YOUR_KEY_ID", // from Razorpay Dashboard
        amount: data.amount,
        name: "MyApp",
        order_id: data.id, // order id from backend
        prefill: {
          email: "customer@example.com",
          contact: "9876543210",
          name: "Test User",
        },
        theme: { color: "#F37254" },
      };

      const payment = await RazorpayCheckout.open(options);

      // 3️⃣ Verify payment on backend
      const verifyRes = await axios.post("http://10.0.2.2:5000/api/payment/verify", payment);

      if (verifyRes.data.status === "success") {
        Alert.alert("Success", "Payment verified successfully!");
      } else {
        Alert.alert("Failed", "Payment verification failed.");
      }
    } catch (err) {
      Alert.alert("Error", err?.description || "Payment failed");
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Button title="Pay ₹100" onPress={startPayment} />
    </View>
  );
};

export default CheckoutScreen;
