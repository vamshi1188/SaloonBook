import { db } from "./db";
import {
  users,
  services,
  styles,
  bookings,
  bookingItems,
  verificationCodes,
  type User,
  type InsertUser,
  type Service,
  type Style,
  type Booking,
  type InsertBooking,
  type InsertBookingItem,
  type VerificationCode,
  type InsertVerificationCode,
} from "@shared/schema";
import { eq, and, gt } from "drizzle-orm";

export interface IStorage {
  // User methods
  getUserById(id: string): Promise<User | undefined>;
  getUserByPhone(phoneNumber: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Service methods
  getAllServices(): Promise<Service[]>;
  getServiceById(id: string): Promise<Service | undefined>;
  
  // Style methods
  getStylesByServiceId(serviceId: string): Promise<Style[]>;
  getAllStyles(): Promise<Style[]>;
  getStyleById(id: string): Promise<Style | undefined>;
  
  // Booking methods
  createBooking(booking: InsertBooking, items: InsertBookingItem[]): Promise<Booking>;
  getBookingById(id: string): Promise<Booking | undefined>;
  getBookingByBookingId(bookingId: string): Promise<Booking | undefined>;
  getUserBookings(userId: string): Promise<Booking[]>;
  updateBookingPaymentStatus(id: string, status: string, method?: string): Promise<void>;
  
  // Verification code methods
  createVerificationCode(code: InsertVerificationCode): Promise<VerificationCode>;
  getValidVerificationCode(phoneNumber: string, code: string): Promise<VerificationCode | undefined>;
  markCodeAsVerified(id: string): Promise<void>;
}

export class DbStorage implements IStorage {
  async getUserById(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByPhone(phoneNumber: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.phoneNumber, phoneNumber));
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async getAllServices(): Promise<Service[]> {
    return await db.select().from(services);
  }

  async getServiceById(id: string): Promise<Service | undefined> {
    const [service] = await db.select().from(services).where(eq(services.id, id));
    return service;
  }

  async getStylesByServiceId(serviceId: string): Promise<Style[]> {
    return await db.select().from(styles).where(eq(styles.serviceId, serviceId));
  }

  async getAllStyles(): Promise<Style[]> {
    return await db.select().from(styles);
  }

  async getStyleById(id: string): Promise<Style | undefined> {
    const [style] = await db.select().from(styles).where(eq(styles.id, id));
    return style;
  }

  async createBooking(insertBooking: InsertBooking, items: InsertBookingItem[]): Promise<Booking> {
    const [booking] = await db.insert(bookings).values(insertBooking).returning();
    
    if (items.length > 0) {
      await db.insert(bookingItems).values(items);
    }
    
    return booking;
  }

  async getBookingById(id: string): Promise<Booking | undefined> {
    const [booking] = await db.select().from(bookings).where(eq(bookings.id, id));
    return booking;
  }

  async getBookingByBookingId(bookingId: string): Promise<Booking | undefined> {
    const [booking] = await db.select().from(bookings).where(eq(bookings.bookingId, bookingId));
    return booking;
  }

  async getUserBookings(userId: string): Promise<Booking[]> {
    return await db.select().from(bookings).where(eq(bookings.userId, userId));
  }

  async updateBookingPaymentStatus(id: string, status: string, method?: string): Promise<void> {
    await db
      .update(bookings)
      .set({ paymentStatus: status, paymentMethod: method })
      .where(eq(bookings.id, id));
  }

  async createVerificationCode(insertCode: InsertVerificationCode): Promise<VerificationCode> {
    const [code] = await db.insert(verificationCodes).values(insertCode).returning();
    return code;
  }

  async getValidVerificationCode(phoneNumber: string, code: string): Promise<VerificationCode | undefined> {
    const now = new Date();
    const [verificationCode] = await db
      .select()
      .from(verificationCodes)
      .where(
        and(
          eq(verificationCodes.phoneNumber, phoneNumber),
          eq(verificationCodes.code, code),
          eq(verificationCodes.verified, false),
          gt(verificationCodes.expiresAt, now)
        )
      );
    return verificationCode;
  }

  async markCodeAsVerified(id: string): Promise<void> {
    await db
      .update(verificationCodes)
      .set({ verified: true })
      .where(eq(verificationCodes.id, id));
  }
}

export const storage = new DbStorage();
