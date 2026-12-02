export interface RoomDatePricing {
  startDate: string;
  endDate: string;
  price: number;
  label?: string;
}

export interface RoomGuestPrices {
  weekday: {
    [guests: number]: number;
  };

  holiday: {
    [guests: number]: number;
  };
}

export interface RoomPricing {
  weekday: number;

  holiday: number;

  originalWeekday?: number;

  originalHoliday?: number;

  discountLabel?: string;

  datePricing?: RoomDatePricing[];

  // ราคาตามจำนวนผู้เข้าพักเฉพาะบ้านที่กำหนด
  guestPrices?: RoomGuestPrices;
}

export interface Room {
  id: string;

  title: string;

  subtitle?: string;

  description: string;

  cover: string;

  images: string[];

  pricing: RoomPricing;

  defaultGuests: number;

  maxGuests: number;

  extraAdultPrice: number;

  extraChildBedPrice: number;

  extraBed: string;

  freeChildAge: number;

    // ส่วนลดต่อคืน ตั้งแต่คืนที่ 2 เป็นต้นไป
  secondNightDiscount?: number;
}

export interface PriceBreakdownItem {
  date: string;
  type: "weekday" | "holiday";
  price: number;
}

export interface BookingResult {
  nights: number;

  weekdayNights: number;
  holidayNights: number;

  roomTotal: number;

  extraAdultTotal: number;

  extraChildBedTotal: number;

  extraChildTotal: number;

  extraBreakfastTotal: number;

  secondNightDiscountTotal: number;

  grandTotal: number;

  effectiveAdults: number;

  freeChildren: number;

  paidChildren: number;

  adultChildren: number;

  extraBedRequired: boolean;

  breakdown: PriceBreakdownItem[];
}

export interface BookingRequest {
  roomId: string;

  checkIn: Date;

  checkOut: Date;

  adults: number;

  children: number;

  childAges: number[];
}