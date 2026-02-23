import Iter "mo:core/Iter";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import Text "mo:core/Text";
import Array "mo:core/Array";
import Order "mo:core/Order";
import Principal "mo:core/Principal";
import Int "mo:core/Int";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  type BookingId = Nat;

  type VehicleType = {
    #sedan;
    #suv;
    #taxi;
  };

  type BookingStatus = {
    #pending;
    #confirmed;
    #completed;
    #cancelled;
  };

  type Booking = {
    bookingId : BookingId;
    userId : Principal;
    pickupLocation : Text;
    dropoffLocation : Text;
    vehicleType : VehicleType;
    fare : Float;
    status : BookingStatus;
    timestamp : Time.Time;
  };

  public type UserProfile = {
    name : Text;
  };

  module Booking {
    public func compare(booking1 : Booking, booking2 : Booking) : Order.Order {
      Int.compare(booking1.timestamp, booking2.timestamp);
    };
  };

  var nextBookingId : BookingId = 1;
  let bookings = Map.empty<BookingId, Booking>();
  let userProfiles = Map.empty<Principal, UserProfile>();

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  public shared ({ caller }) func calculateFare(vehicleType : VehicleType, distanceKm : Float) : async Float {
    let rate : Float = switch (vehicleType) {
      case (#sedan) { 15.0 };
      case (#suv) { 20.0 };
      case (#taxi) { 12.0 };
    };
    rate * distanceKm;
  };

  public shared ({ caller }) func createBooking(
    pickupLocation : Text,
    dropoffLocation : Text,
    vehicleType : VehicleType,
    distanceKm : Float,
  ) : async BookingId {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can create bookings");
    };

    let fare = await calculateFare(vehicleType, distanceKm);
    let bookingId = nextBookingId;
    nextBookingId += 1;

    let booking : Booking = {
      bookingId;
      userId = caller;
      pickupLocation;
      dropoffLocation;
      vehicleType;
      fare;
      status = #pending;
      timestamp = Time.now();
    };

    bookings.add(bookingId, booking);
    bookingId;
  };

  public shared ({ caller }) func updateBookingStatus(bookingId : BookingId, status : BookingStatus) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can update bookings");
    };

    switch (bookings.get(bookingId)) {
      case (null) { Runtime.trap("Booking not found") };
      case (?booking) {
        if (booking.userId != caller and not AccessControl.isAdmin(accessControlState, caller)) {
          Runtime.trap("Unauthorized: Can only update your own bookings");
        };

        let updatedBooking = {
          booking with status
        };
        bookings.add(bookingId, updatedBooking);
      };
    };
  };

  public query ({ caller }) func getBooking(bookingId : BookingId) : async Booking {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view bookings");
    };

    switch (bookings.get(bookingId)) {
      case (null) { Runtime.trap("Booking not found") };
      case (?booking) {
        if (booking.userId != caller and not AccessControl.isAdmin(accessControlState, caller)) {
          Runtime.trap("Unauthorized: Can only view your own bookings");
        };
        booking;
      };
    };
  };

  public query ({ caller }) func getUserBookings(userId : Principal) : async [Booking] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view bookings");
    };

    if (caller != userId and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own bookings");
    };

    let userBookingsIter = bookings.values().filter(
      func(booking) {
        booking.userId == userId;
      }
    );

    userBookingsIter.toArray().sort();
  };

  public query ({ caller }) func getCallerBookings() : async [Booking] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view bookings");
    };

    let userBookingsIter = bookings.values().filter(
      func(booking) {
        booking.userId == caller;
      }
    );

    userBookingsIter.toArray().sort();
  };
};
