// Mock server implementation for API routes
// This simulates API responses using localStorage and in-memory data

import { handleLogin } from "./login";
import { handleSignup } from "./signup";
import { getTrades, createTrade } from "./trades";

// Mock fetch for API routes
export async function mockFetch(url: string, options?: RequestInit): Promise<Response> {
  const method = options?.method || "GET";
  const body = options?.body ? JSON.parse(options.body as string) : null;

  try {
    if (url === "/api/login" && method === "POST") {
      const { email, password } = body;
      const result = await handleLogin(email, password);
      return new Response(JSON.stringify(result), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    }

    if (url === "/api/signup" && method === "POST") {
      const { name, email, password } = body;
      const result = await handleSignup(name, email, password);
      return new Response(JSON.stringify(result), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    }

    if (url === "/api/trades" && method === "GET") {
      const trades = await getTrades();
      return new Response(JSON.stringify({ trades }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    }

    if (url === "/api/trades" && method === "POST") {
      const { symbol, type, amount, price } = body;
      const trade = await createTrade(symbol, type, amount, price);
      return new Response(JSON.stringify({ trade }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    }

    if (url === "/api/user" && method === "GET") {
      const user = JSON.parse(localStorage.getItem("user") || "{}");
      return new Response(JSON.stringify({ user }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    }

    // Default 404
    return new Response(JSON.stringify({ error: "Not found" }), {
      status: 404,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error: any) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }
}

// Override fetch globally for API routes
const originalFetch = globalThis.fetch;

export function setupMockServer() {
  (globalThis.fetch as any) = async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === "string" ? input : input.toString();

    // Only intercept API routes
    if (url.startsWith("/api/")) {
      return mockFetch(url, init);
    }

    // Use original fetch for other requests
    return originalFetch(input, init);
  };
}
