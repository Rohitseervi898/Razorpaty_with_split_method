import React from "react";
import { View, Button, Alert } from "react-native";
import RazorpayCheckout from "react-native-razorpay";
import axios from "axios";

const CheckoutScreen = () => {
  const startPayment = async (method = null, vpa = null) => {
    try {
      const { data } = await axios.post("http://10.0.2.2:5000/api/order/create", {
        amount: 5, // amount in INR (will be *100 in backend for paise)
        merchantId: "acc_RCfNaOpWyeDmVW", // from Razorpay Route

      });
      console.log("Order create response:", data);

      const options = {
        description: "Credits purchase",
        image: "https://imgs.search.brave.com/yjPBb8T60Jm23to_gBqKGuCfcrJr0j9oAqB2oixp0AU/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWcu/ZnJlZXBpay5jb20v/cHJlbWl1bS12ZWN0/b3IvcmVhbGlzdGlj/LWNsb3RoaW5nLWly/b24tdmVjdG9yLWls/bHVzdHJhdGlvbl8x/MjUzMjAyLTMxNzE0/LmpwZz9zZW10PWFp/c19oeWJyaWQmdz03/NDAmcT04MA",
        currency: "INR",
        key: "rzp_test_RCf9gDc0AzfVBL",
        amount: data.amount ,
        name: "MyApp",
        order_id: data.id,
        prefill: { email: "customer@example.com", contact: "9876543210", name: "Test User" },
        theme: { color: "#F68E1D" },
      };

      const payment = await RazorpayCheckout.open(options);
      console.log("Payment success:", payment);

      const verifyRes = await axios.post("http://10.0.2.2:5000/api/payment/verify", payment);
      console.log("Verify response:", verifyRes.data);

      if (verifyRes.data.status === "success") {
        Alert.alert("Success", "Payment verified successfully!");
      } else {
        Alert.alert("Failed", "Payment verification failed.");
      }
    } 
    
    
    catch (err) {
      console.error("Payment error:", err);
      if (err.response) {
        // server responded with non-2xx
        console.error("Server response:", err.response.status, err.response.data);
        Alert.alert("Server error", `${err.response.status}: ${JSON.stringify(err.response.data)}`);
      } else if (err.request) {
        // request made but no response
        console.error("No response:", err.request);
        Alert.alert("Network error", "No response from server. Is backend running?");
      } else {
        console.error("Error message:", err.message);
        Alert.alert("Error", err.message);
      }
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Button title="Pay ₹500 (All methods)" onPress={() => startPayment()} />
    </View>
  );
};

export default CheckoutScreen;
