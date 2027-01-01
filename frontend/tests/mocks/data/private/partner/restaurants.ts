import { GetPartnerRestaurant200 } from "@/api/backend/models";
import { category } from "../../public/categories";
import { deliveryDays } from "../../public/delivery-days";

const restaurant = {
  id: "a0611650-d7f4-481f-ac39-de9c8d1073ed",
  name: "McLaughlin, Buckridge and Anderson",
  slug: "mclaughlin-buckridge-and-anderson-a0611650-d7f4-481f-ac39-de9c8d1073ed",
  description: "Adipisci nulla similique iure laudantium voluptatem ab.",
  description_translations: {
    en: "Adipisci nulla similique iure laudantium voluptatem ab.",
    it: null,
  },
  street_address: "Via Santa Maria",
  building_number: "2",
  postcode: "56126",
  city: "Pisa",
  state: "Tuscany",
  country: "Italy",
  latitude: 43.710476,
  longitude: 10.404822,
  phone_number: "+39 323 265 8437",
  email: "frederik.nader@example.com",
  min_amount: 20,
  delivery_fee: 0,
  service_fee: 0.75,
  min_delivery_time: 10,
  max_delivery_time: 30,
  logo: "restaurants/logos/default/logo1.jpg",
  logo_url: "/storage/restaurants/logos/default/logo1.jpg",
  cover: "restaurants/covers/default/cover1.jpg",
  cover_url: "/storage/restaurants/covers/default/cover1.jpg",
  is_approved: true,
  force_close: false,
  created_at: "2025-11-17T14:07:46.000000Z",
  updated_at: "2025-11-17T14:07:46.000000Z",
  full_address: "Via Santa Maria 2, 56126 Pisa, Tuscany",
  is_open: true,
  categories: [category],
  delivery_days: deliveryDays,
};

export const restaurantResponse: GetPartnerRestaurant200 = {
  success: true,
  message: "Restaurant retrieved successfully.",
  data: restaurant,
};
