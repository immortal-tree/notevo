function processPayment(user, amount) {
    if (amount <= 0) {
      throw new Error("Amount must be positive");
    }
  
    return {
      userId: user.id,
      amount,
      status: "success",
      transactionId: `txn_${Date.now()}`,
    };
  }
  
  module.exports = { processPayment };