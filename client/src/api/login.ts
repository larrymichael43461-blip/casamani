// Simulated login API
// This is a client-side API simulation using localStorage

export async function handleLogin(email: string, password: string) {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500));

  // Validate input
  if (!email || !password) {
    throw new Error("Email and password are required");
  }

  // Simulate user database
  const users = [
    {
      id: "user-1",
      name: "John Trader",
      email: "john@example.com",
      password: "password123",
    },
    {
      id: "user-2",
      name: "Jane Investor",
      email: "jane@example.com",
      password: "password456",
    },
  ];

  // Find user
  const user = users.find((u) => u.email === email && u.password === password);

  if (!user) {
    throw new Error("Invalid email or password");
  }

  // Generate fake token
  const token = `token_${user.id}_${Date.now()}`;

  return {
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
    },
    token,
  };
}
