function processPayment(user, amount) {
    if (!user || !user.id) {
        throw new Error("Invalid user: cannot process payment without a valid user");
      }
    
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