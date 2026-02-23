import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type BookingId = bigint;
export type Time = bigint;
export interface Booking {
    status: BookingStatus;
    vehicleType: VehicleType;
    bookingId: BookingId;
    dropoffLocation: string;
    userId: Principal;
    fare: number;
    timestamp: Time;
    pickupLocation: string;
}
export interface UserProfile {
    name: string;
}
export enum BookingStatus {
    cancelled = "cancelled",
    pending = "pending",
    completed = "completed",
    confirmed = "confirmed"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export enum VehicleType {
    suv = "suv",
    taxi = "taxi",
    sedan = "sedan"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    calculateFare(vehicleType: VehicleType, distanceKm: number): Promise<number>;
    createBooking(pickupLocation: string, dropoffLocation: string, vehicleType: VehicleType, distanceKm: number): Promise<BookingId>;
    getBooking(bookingId: BookingId): Promise<Booking>;
    getCallerBookings(): Promise<Array<Booking>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getUserBookings(userId: Principal): Promise<Array<Booking>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    updateBookingStatus(bookingId: BookingId, status: BookingStatus): Promise<void>;
}
