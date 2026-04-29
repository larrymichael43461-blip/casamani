// Simulated signup API
// This is a client-side API simulation using localStorage

export async function handleSignup(
  name: string,
  email: string,
  password: string
) {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500));

  // Validate input
  if (!name || !email || !password) {
    throw new Error("All fields are required");
  }

  // Validate email format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    throw new Error("Invalid email format");
  }

  // Validate password strength
  if (password.length < 6) {
    throw new Error("Password must be at least 6 characters");
  }

  // Check if user already exists (simulated)
  const existingUsers = JSON.parse(localStorage.getItem("users") || "[]");
  if (existingUsers.some((u: any) => u.email === email)) {
    throw new Error("Email already registered");
  }

  // Create new user
  const newUser = {
    id: `user_${Date.now()}`,
    name,
    email,
    password, // In real app, this would be hashed
  };

  // Save to localStorage
  existingUsers.push(newUser);
  localStorage.setItem("users", JSON.stringify(existingUsers));

  // Generate fake token
  const token = `token_${newUser.id}_${Date.now()}`;

  return {
    user: {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
    },
    token,
  };
}
