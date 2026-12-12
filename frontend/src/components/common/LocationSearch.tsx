import { useCallback, useMemo, useState } from "react";

import {
  Autocomplete,
  AutocompleteValue,
  Box,
  Button,
  TextField,
  debounce,
} from "@mui/material";
import { useNotifications } from "@toolpad/core/useNotifications";
import axios from "axios";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

import EditLocationDialog from "@/components/common/EditLocationDialog";
import { useAddress } from "@/contexts/AddressProvider";
import env from "@/lib/env";
import { generateSlug } from "@/lib/utils/formatting.utils";
import { Address } from "@/types/address.types";

export default function LocationSearch() {
  const { t } = useTranslation();
  const { setCurrentAddress } = useAddress();

  const [addresses, setAddresses] = useState<Address[]>([]);
  const [openEditLocationDialog, setOpenEditLocationDialog] = useState(false);

  const notifications = useNotifications();
  const navigate = useNavigate();

  const fetchAddresses = useCallback(
    async (value: string) => {
      if (!value) {
        setAddresses([]);
        return;
      }

      try {
        const { data } = await axios.get<Address[]>(
          `https://eu1.locationiq.com/v1/autocomplete?key=${env.VITE_LOCATIONIQ_API_KEY}&q=${value}&limit=5&dedupe=1&normalizecity=1&countrycodes=IT`,
        );

        setAddresses(data);
      } catch {
        notifications.show(t("common.errorFetchingAddresses"), {
          key: "address-search-error",
          severity: "error",
        });
      }
    },
    [notifications, t],
  );

  const debouncedFetch = useMemo(
    () => debounce(fetchAddresses, 500),
    [fetchAddresses],
  );

  function handleAddressChange(
    _e: React.SyntheticEvent,
    value: AutocompleteValue<string, false, false, true>,
  ) {
    const selectedAddress = addresses.find((a) => a.display_name === value);

    if (selectedAddress) {
      setCurrentAddress(selectedAddress);

      if (!selectedAddress.address.house_number) {
        setOpenEditLocationDialog(true);
        return;
      }

      navigate(
        `/area/${generateSlug(selectedAddress.display_name)}?lat=${selectedAddress.lat}&lon=${selectedAddress.lon}`,
      );
    }
  }

  function handleGeolocation() {
    navigator.geolocation.getCurrentPosition(async (position) => {
      const { latitude, longitude } = position.coords;

      try {
        const { data } = await axios.get<Address>(
          `https://api.locationiq.com/v1/reverse?key=${env.VITE_LOCATIONIQ_API_KEY}&lat=${latitude}&lon=${longitude}&format=json&countrycodes=IT&normalizecity=1`,
        );

        setCurrentAddress(data);

        if (!data.address.house_number) {
          setOpenEditLocationDialog(true);
          return;
        }

        navigate(
          `/area/${generateSlug(data.display_name)}?lat=${data.lat}&lon=${data.lon}`,
        );
      } catch {
        notifications.show(t("common.errorFetchingLocation"), {
          key: "geolocation-error",
          severity: "error",
        });
      }
    });
  }

  return (
    <Box>
      {openEditLocationDialog && (
        <EditLocationDialog
          openEditLocationDialog={openEditLocationDialog}
          onCloseDialogs={() => setOpenEditLocationDialog(false)}
        />
      )}

      <Autocomplete
        id="address"
        freeSolo
        options={addresses.map((a) => a.display_name)}
        filterOptions={(x) => x}
        onChange={handleAddressChange}
        onInputChange={(_, value) => debouncedFetch(value)}
        renderInput={(params) => (
          <TextField
            {...params}
            placeholder={t("common.completeAddress")}
            margin="normal"
            autoComplete="off"
          />
        )}
      />

      <Button variant="contained" onClick={handleGeolocation}>
        {t("common.currentPosition")}
      </Button>
    </Box>
  );
}
