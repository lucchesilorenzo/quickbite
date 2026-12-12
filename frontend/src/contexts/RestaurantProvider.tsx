import { createContext, useContext, useEffect, useState } from "react";

import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";

import { GetRestaurant200 } from "@/api/backend/models";
import Spinner from "@/components/common/Spinner";
import { useGetRestaurant } from "@/hooks/restaurants/useGetRestaurant";
import ErrorPage from "@/pages/public/ErrorPage";
import { RestaurantTab } from "@/types/restaurants/restaurant.types";

type RestaurantProviderProps = {
  children: React.ReactNode;
};

type RestaurantContext = {
  restaurantData: GetRestaurant200;
  openRestaurantAboutDialog: boolean;
  searchTerm: string;
  tabToOpen: RestaurantTab;
  scrollToDeliveryFee: boolean;
  openRestaurantClosedDialog: boolean;
  setOpenRestaurantClosedDialog: React.Dispatch<React.SetStateAction<boolean>>;
  setScrollToDeliveryFee: React.Dispatch<React.SetStateAction<boolean>>;
  setTabToOpen: React.Dispatch<React.SetStateAction<RestaurantTab>>;
  setOpenRestaurantAboutDialog: React.Dispatch<React.SetStateAction<boolean>>;
  setSearchTerm: React.Dispatch<React.SetStateAction<string>>;
};

const RestaurantContext = createContext<RestaurantContext | null>(null);

export default function RestaurantProvider({
  children,
}: RestaurantProviderProps) {
  const { t, i18n } = useTranslation();
  const { restaurantSlug } = useParams();

  const {
    data: restaurantData,
    isLoading: isRestaurantLoading,
    error: restaurantError,
  } = useGetRestaurant({ restaurantSlug });

  const [openRestaurantClosedDialog, setOpenRestaurantClosedDialog] =
    useState(false);
  const [openRestaurantAboutDialog, setOpenRestaurantAboutDialog] =
    useState(false);
  const [scrollToDeliveryFee, setScrollToDeliveryFee] = useState(false);
  const [tabToOpen, setTabToOpen] = useState<RestaurantTab>("info");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    if (
      restaurantData &&
      restaurantData.data.name &&
      restaurantData.data.city
    ) {
      document.title = t("restaurant.documentTitle", {
        name: restaurantData.data.name,
        city: restaurantData.data.city,
      });
    }
  }, [restaurantData, t, i18n.resolvedLanguage]);

  if (isRestaurantLoading) {
    return <Spinner />;
  }

  if (!restaurantData?.data || restaurantError) {
    return <ErrorPage error={restaurantError} />;
  }

  return (
    <RestaurantContext.Provider
      value={{
        restaurantData,
        openRestaurantAboutDialog,
        searchTerm,
        tabToOpen,
        scrollToDeliveryFee,
        openRestaurantClosedDialog,
        setOpenRestaurantClosedDialog,
        setScrollToDeliveryFee,
        setTabToOpen,
        setOpenRestaurantAboutDialog,
        setSearchTerm,
      }}
    >
      {children}
    </RestaurantContext.Provider>
  );
}

export function useRestaurant() {
  const context = useContext(RestaurantContext);

  if (!context) {
    throw new Error("useRestaurant must be used within a RestaurantProvider.");
  }

  return context;
}
