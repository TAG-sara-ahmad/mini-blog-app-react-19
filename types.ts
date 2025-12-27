/* ---------------------- Types ---------------------- */

export type Role = "user" | "admin";

export type User = {
  id: string;
  name: string;
  email: string;
  password: string; // plain text for demo only (do NOT do this in production)
  role: Role;
  createdAt: string;
};

export type Blog = {
  id: string;
  authorId: string;
  title: string;
  content: string;
  createdAt: string;
  updatedAt?: string;
};
