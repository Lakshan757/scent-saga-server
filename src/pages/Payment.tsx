import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { CreditCard, Smartphone, Wallet, Shield } from "lucide-react";

const Payment = () => {
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [loading, setLoading] = useState(false);

  const handlePayment = async () => {
    setLoading(true);
    // Simulate payment processing
    setTimeout(() => {
      setLoading(false);
      alert("Payment processed successfully! (Demo)");
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="pt-20 pb-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Secure Payment
            </h1>
            <p className="text-muted-foreground">Complete your order securely</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* Payment Form */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Shield className="mr-2 h-5 w-5 text-green-500" />
                  Payment Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Payment Method Selection */}
                <div>
                  <Label className="text-base font-semibold mb-4 block">Choose Payment Method</Label>
                  <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod} className="space-y-3">
                    <div className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-accent/50">
                      <RadioGroupItem value="card" id="card" />
                      <Label htmlFor="card" className="flex items-center cursor-pointer">
                        <CreditCard className="mr-2 h-4 w-4" />
                        Credit/Debit Card
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-accent/50">
                      <RadioGroupItem value="upi" id="upi" />
                      <Label htmlFor="upi" className="flex items-center cursor-pointer">
                        <Smartphone className="mr-2 h-4 w-4" />
                        UPI Payment
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-accent/50">
                      <RadioGroupItem value="razorpay" id="razorpay" />
                      <Label htmlFor="razorpay" className="flex items-center cursor-pointer">
                        <Wallet className="mr-2 h-4 w-4" />
                        Razorpay
                      </Label>
                    </div>
                  </RadioGroup>
                </div>

                {/* Card Payment Form */}
                {paymentMethod === "card" && (
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="cardNumber">Card Number</Label>
                      <Input id="cardNumber" placeholder="1234 5678 9012 3456" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="expiry">Expiry Date</Label>
                        <Input id="expiry" placeholder="MM/YY" />
                      </div>
                      <div>
                        <Label htmlFor="cvv">CVV</Label>
                        <Input id="cvv" placeholder="123" />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="cardName">Cardholder Name</Label>
                      <Input id="cardName" placeholder="John Doe" />
                    </div>
                  </div>
                )}

                {/* UPI Payment */}
                {paymentMethod === "upi" && (
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="upiId">UPI ID</Label>
                      <Input id="upiId" placeholder="yourname@paytm" />
                    </div>
                    <div className="text-center p-6 border-2 border-dashed border-muted-foreground/30 rounded-lg">
                      <div className="text-6xl mb-4">📱</div>
                      <p className="text-muted-foreground">Scan QR code with your UPI app</p>
                    </div>
                  </div>
                )}

                {/* Razorpay Payment */}
                {paymentMethod === "razorpay" && (
                  <div className="text-center p-8 border rounded-lg bg-accent/20">
                    <Wallet className="mx-auto h-12 w-12 text-primary mb-4" />
                    <h3 className="text-lg font-semibold mb-2">Razorpay Secure Payment</h3>
                    <p className="text-muted-foreground mb-4">
                      You will be redirected to Razorpay's secure payment gateway
                    </p>
                    <div className="flex justify-center space-x-4 text-sm text-muted-foreground">
                      <span>• Net Banking</span>
                      <span>• Wallets</span>
                      <span>• EMI</span>
                      <span>• UPI</span>
                    </div>
                  </div>
                )}

                {/* Payment Button */}
                <Button 
                  variant="luxury" 
                  className="w-full" 
                  size="lg"
                  onClick={handlePayment}
                  disabled={loading}
                >
                  {loading ? "Processing..." : "Pay Now ₹15,135"}
                </Button>

                <div className="text-xs text-muted-foreground text-center">
                  🔒 Your payment information is encrypted and secure
                </div>
              </CardContent>
            </Card>

            {/* Order Summary */}
            <Card>
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-4 p-4 border rounded-lg">
                  <img 
                    src="/src/assets/perfume-midnight.jpg" 
                    alt="Midnight Elegance"
                    className="w-16 h-16 object-cover rounded"
                  />
                  <div className="flex-1">
                    <h4 className="font-semibold">Midnight Elegance</h4>
                    <p className="text-muted-foreground">50ml</p>
                  </div>
                  <span className="font-semibold">₹15,135</span>
                </div>

                <div className="space-y-2 pt-4 border-t">
                  <div className="flex justify-between">
                    <span>Subtotal:</span>
                    <span>₹15,135</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shipping:</span>
                    <span className="text-green-600">Free</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Tax (GST):</span>
                    <span>₹2,270</span>
                  </div>
                  <div className="border-t pt-2">
                    <div className="flex justify-between font-semibold text-lg">
                      <span>Total:</span>
                      <span className="text-primary">₹17,405</span>
                    </div>
                  </div>
                </div>

                <div className="bg-accent/20 p-4 rounded-lg">
                  <h4 className="font-semibold mb-2">Delivery Information</h4>
                  <p className="text-sm text-muted-foreground">
                    123 Main Street<br />
                    Mumbai, Maharashtra 400001<br />
                    India
                  </p>
                  <p className="text-sm text-green-600 mt-2">Expected delivery: 3-5 business days</p>
                </div>

                <div className="text-xs text-muted-foreground">
                  * Prices include all applicable taxes<br />
                  * Free shipping on orders above ₹10,000
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Payment;