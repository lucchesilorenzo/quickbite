import {
  Box,
  Card,
  CardActionArea,
  CardContent,
  Stack,
  Typography,
} from "@mui/material";
import { grey } from "@mui/material/colors";
import { TRegisterFormSchema } from "@rider/schemas/auth.schema";
import { Controller, useFormContext } from "react-hook-form";
import { useTranslation } from "react-i18next";

import FormHelperTextError from "@/components/common/FormHelperTextError";
import { vehicles } from "@/features/private/shared/lib/data/vehicles.data";

export default function VehicleStep() {
  const { t } = useTranslation();
  const {
    control,
    formState: { errors },
  } = useFormContext<TRegisterFormSchema>();

  return (
    <Box>
      <Typography
        variant="h5"
        sx={{ textAlign: "center", fontWeight: 600, mb: 3 }}
      >
        {t("rider.register.chooseVehicle")}
      </Typography>

      <Controller
        name="vehicle_type"
        control={control}
        render={({ field }) => (
          <Box>
            <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
              {vehicles.map((vehicle) => {
                const selected = field.value === vehicle.value;

                return (
                  <Card
                    key={vehicle.value}
                    variant="outlined"
                    sx={{
                      flex: 1,
                      borderColor: selected ? "primary.main" : grey[400],
                      bgcolor: selected ? grey[100] : "",
                    }}
                  >
                    <CardActionArea
                      aria-pressed={selected}
                      onClick={() => field.onChange(vehicle.value)}
                    >
                      <CardContent>
                        <Stack
                          direction="row"
                          sx={{
                            alignItems: "center",
                            justifyContent: "space-between",
                          }}
                        >
                          <Typography variant="h6">
                            {t("rider.vehicles.ownVehicle", {
                              vehicle: t(vehicle.label),
                            })}
                          </Typography>

                          <vehicle.icon
                            fontSize="large"
                            color={selected ? "primary" : "action"}
                          />
                        </Stack>
                      </CardContent>
                    </CardActionArea>
                  </Card>
                );
              })}
            </Stack>

            {errors.vehicle_type?.message && (
              <Stack sx={{ alignItems: "center", mt: 1 }}>
                <FormHelperTextError message={errors.vehicle_type.message} />
              </Stack>
            )}
          </Box>
        )}
      />

      <Stack spacing={3} sx={{ textAlign: "center", mt: 3 }}>
        <Typography variant="body2" sx={{ fontWeight: 600 }}>
          {t("rider.vehicles.vehicleInfoTitle")}
        </Typography>

        <Typography variant="body2" sx={{ textDecoration: "underline" }}>
          {t("rider.vehicles.vehicleInfo")}
        </Typography>

        <Typography variant="body2">
          {t("rider.vehicles.myVehicleInfo")}
        </Typography>
      </Stack>
    </Box>
  );
}
