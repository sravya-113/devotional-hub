import { db } from "./db";
import { contactMessages, type InsertContactMessage, type ContactMessage } from "@shared/schema";
import { desc } from "drizzle-orm";

export interface IStorage {
  createContactMessage(message: InsertContactMessage): Promise<ContactMessage>;
  getContactMessages(): Promise<ContactMessage[]>;
}

export class DatabaseStorage implements IStorage {
  async createContactMessage(message: InsertContactMessage): Promise<ContactMessage> {
    if (!db) throw new Error("Database not configured");
    const [newMessage] = await db.insert(contactMessages).values(message).returning();
    return newMessage;
  }

  async getContactMessages(): Promise<ContactMessage[]> {
    if (!db) throw new Error("Database not configured");
    return await db.select().from(contactMessages).orderBy(desc(contactMessages.createdAt));
  }
}

export class MemStorage implements IStorage {
  private messages: ContactMessage[] = [];
  private nextId = 1;

  async createContactMessage(message: InsertContactMessage): Promise<ContactMessage> {
    const newMessage: ContactMessage = {
      id: this.nextId++,
      name: message.name,
      eventDate: message.eventDate,
      guests: message.guests,
      message: message.message,
      createdAt: new Date(),
    };
    this.messages.push(newMessage);
    return newMessage;
  }

  async getContactMessages(): Promise<ContactMessage[]> {
    return [...this.messages].reverse();
  }
}

export const storage: IStorage = db ? new DatabaseStorage() : new MemStorage();
