export type Translations = { id?: string; de?: string; en?: string };

export type MenuItem = {
  id: string;
  name: string;
  nameTranslations: Translations | null;
  description: string | null;
  descriptionTranslations: Translations | null;
  price: string; // numeric comes back as string from pg
  imageUrl: string | null;
  isAvailable: boolean;
  isFeatured: boolean;
  category: "rice" | "noodle" | "side" | "drink" | string;
  createdAt: string;
};

export type OrderItem = {
  id: string;
  orderId: string;
  menuId: string;
  menuNameSnapshot: string;
  unitPriceSnapshot: string;
  quantity: number;
};

export type Order = {
  id: string;
  code: string;
  customerName: string;
  serviceMode: "DINE_IN" | "TAKEAWAY";
  tableNumber: string | null;
  phoneNumber: string | null;
  totalPrice: string;
  status: "PENDING" | "PREPARING" | "READY" | "COMPLETED" | "CANCELLED";
  createdAt: string;
  items?: OrderItem[];
};

export type Reservation = {
  id: string;
  code: string;
  customerName: string;
  phoneNumber: string;
  reservationDate: string;
  reservationTime: string;
  numberOfPeople: number;
  status: "PENDING" | "CONFIRMED" | "COMPLETED" | "CANCELLED";
  createdAt: string;
};

export function pickName(m: { name: string; nameTranslations: Translations | null }, locale: "id" | "de" | "en") {
  return m.nameTranslations?.[locale] ?? m.name;
}

export function pickDescription(
  m: { description: string | null; descriptionTranslations: Translations | null },
  locale: "id" | "de" | "en"
) {
  return m.descriptionTranslations?.[locale] ?? m.description ?? "";
}
