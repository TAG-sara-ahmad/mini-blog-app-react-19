import { type User, type Blog, type Role } from "./../../types";

/* ---------------------- LocalStorage "backend" ---------------------- */

export const USERS_KEY = "blog_app_users";
export const BLOGS_KEY = "blog_app_blogs";
export const AUTH_KEY = "blog_app_auth"; // stores logged in user id

//generate unique id
export function uid(prefix = "id") {
  return prefix + "_" + Math.random().toString(36).slice(2, 9);
}
//get current time in iso formate
export function nowISO() {
  return new Date().toISOString();
}
//create delay in time to be used to mimic network requests
function delay<T>(value: T, ms = 100): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

/* ---------------------- Sync helpers ---------------------- */
export function readUsers(): User[] {
  const raw = localStorage.getItem(USERS_KEY);
  return raw ? (JSON.parse(raw) as User[]) : [];
}
export function addUsers(users: User[]) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function readBlogs(): Blog[] {
  const raw = localStorage.getItem(BLOGS_KEY);
  return raw ? (JSON.parse(raw) as Blog[]) : [];
}
export function addBlogs(blogs: Blog[]) {
  localStorage.setItem(BLOGS_KEY, JSON.stringify(blogs));
}

export function setAuth(userId: string | null) {
  if (userId) localStorage.setItem(AUTH_KEY, userId);
  else localStorage.removeItem(AUTH_KEY);
}
export function getAuth(): string | null {
  return localStorage.getItem(AUTH_KEY);
}

/* ---------------------- Async helpers ---------------------- */
export async function asyncReadUsers(): Promise<User[]> {
  const raw = localStorage.getItem(USERS_KEY) || "[]";
  return delay(JSON.parse(raw) as User[]);
}
export async function asyncReadUserById(userId: string): Promise<User | null> {
  const user = (await asyncReadUsers()).find((u) => u.id === userId);
  return delay(user || null);
}
export async function asyncDeleteUserById(
  userId: string
): Promise<User[] | null> {
  const users = (await asyncReadUsers()).filter((u) => u.id !== userId);
  addUsers(users);
  return delay(users || null);
}
export async function asyncUpdateUserRoleById(
  userId: string,
  newRole: Role
): Promise<any | null> {
  const users = (await asyncReadUsers()).map((u) =>
    u.id.toString() === userId.toString() ? { ...u, role: newRole } : u
  );
  addUsers(users);
  return users;
}
export async function asyncaddUsers(users: User[]): Promise<void> {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
  return delay(undefined, 80);
}

export async function asyncReadBlogs(): Promise<Blog[]> {
  const raw = localStorage.getItem(BLOGS_KEY) || "[]";
  return delay(JSON.parse(raw) as Blog[]);
}
export async function asyncaddBlogs(blogs: Blog[]): Promise<void> {
  localStorage.setItem(BLOGS_KEY, JSON.stringify(blogs));
  return delay(undefined, 80);
}

export async function asyncSetAuth(userId: string | null) {
  if (userId) localStorage.setItem(AUTH_KEY, userId);
  else localStorage.removeItem(AUTH_KEY);
  return delay(undefined, 20);
}
export async function asyncGetAuth(): Promise<string | null> {
  return delay(localStorage.getItem(AUTH_KEY));
}

/* ---------------------- Services---------------------- */
export const AuthAPI = {
  async signup(name: string, email: string, password: string) {
    if (!name || !email || !password) {
      throw new Error("invalid data");
    }
    const users = await asyncReadUsers();

    if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
      throw new Error("Email already used");
    }
    const user: User = {
      id: uid("user"),
      name,
      email,
      password,
      role: "user",
      createdAt: nowISO(),
    };
    users.push(user);
    await asyncaddUsers(users);
    await asyncSetAuth(user.id);
    return { user };
  },
  async login(email: string, password: string) {
    try {
      const users = await asyncReadUsers();

      const user = users?.find(
        (u) =>
          u.email.toLowerCase() === email.toLowerCase() &&
          u.password === password
      );
      if (!user) throw new Error("Invalid credentials");
      await asyncSetAuth(user.id);
      return { user };
    } catch (error) {
      console.log({ error });
      throw new Error("Something went wrong on trying to login");
    }
  },
  async logout() {
    await asyncSetAuth(null);
  },
  currentUserProfile(): User | null {
    const id = getAuth();
    if (!id) return null;
    const users = readUsers();
    return users.find((u) => u.id === id) ?? null;
  },

  async getAllUsers() {
    const isAuth = await asyncGetAuth();
    if (!isAuth) {
      throw new Error("user is not authorized");
    }
    const user = await asyncReadUserById(isAuth);
    if (user?.role !== "admin") {
      throw new Error("user is not authorized to get all users");
    }
    const users = await asyncReadUsers();
    return { users };
  },
};

export const BlogAPI = {
  async create(authorId: string, title: string, content: string) {
    if (!authorId || !title || !content) return;
    const blogs = await asyncReadBlogs();
    const b: Blog = {
      id: uid("blog"),
      authorId,
      title,
      content,
      createdAt: nowISO(),
    };
    blogs.unshift(b);
    await asyncaddBlogs(blogs);
    return { b };
  },
  async update(id: string, fields: Partial<Blog>) {
    const blogs = await asyncReadBlogs();
    const idx = blogs.findIndex((b) => b.id === id);
    if (idx === -1) throw new Error("Not found");
    blogs[idx] = { ...blogs[idx], ...fields, updatedAt: nowISO() };
    await asyncaddBlogs(blogs);
    return blogs[idx];
  },
  async delete(id: string) {
    const blogs = await asyncReadBlogs();
    const newB = blogs.filter((b) => b.id !== id);
    await asyncaddBlogs(newB);
    return true;
  },
  async findAll() {
    return asyncReadBlogs();
  },
  findByAuthor(authorId?: string) {
    if (!authorId) return;
    return readBlogs().filter((b) => b.authorId === authorId);
  },
  async findById(id: string) {
    return (await asyncReadBlogs()).find((b) => b.id === id) ?? null;
  },
};
