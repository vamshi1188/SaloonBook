export type AuthStackParamList = {
  Splash: undefined;
  Login: undefined;
  OtpVerify: { phoneNumber: string };
};

export type MainTabParamList = {
  HomeStack: undefined;
  BookingsStack: undefined;
  ProfileStack: undefined;
};

export type HomeStackParamList = {
  Home: undefined;
  SalonDetails: { salonId: string };
  ServicesList: { salonId: string };
  Booking: {
    salonId: string;
    serviceId: string;
  };
  Payment: {
    bookingId: string;
    amount: number;
  };
  BookingSuccess: {
    bookingId: string;
  };
};

export type ProfileStackParamList = {
  Profile: undefined;
  EditProfile: undefined;
  BookingHistory: undefined;
};

export type BookingsStackParamList = {
  BookingHistory: undefined;
};
