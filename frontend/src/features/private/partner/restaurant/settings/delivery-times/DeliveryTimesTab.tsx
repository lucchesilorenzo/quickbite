import { Fragment } from "react";

import EditIcon from "@mui/icons-material/Edit";
import { Button, Grid, Typography } from "@mui/material";
import { useRestaurant } from "@partner/contexts/RestaurantProvider";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

export default function DeliveryTimesTab() {
  const { t } = useTranslation();
  const { restaurantData } = useRestaurant();

  return (
    <>
      <Button
        component={Link}
        to={`/partner/restaurants/${restaurantData.data.id}/settings/delivery-times/edit`}
        variant="contained"
        startIcon={<EditIcon />}
        sx={{ alignSelf: "flex-start", mb: 4 }}
      >
        {t("common.edit")}
      </Button>

      <Grid container spacing={2}>
        {(restaurantData.data.delivery_days ?? []).map((d) => {
          function formatTime(time: string | null) {
            return time?.slice(0, 5) ?? null;
          }

          const formattedStart = formatTime(d.start_time);
          const formattedEnd = formatTime(d.end_time);

          return (
            <Fragment key={d.day}>
              <Grid size={4}>
                <Typography
                  variant="body1"
                  component="div"
                  sx={{ fontWeight: 500 }}
                >
                  {t(`common.days.${d.day}`)}
                </Typography>
              </Grid>

              <Grid size={8}>
                <Typography
                  variant="body1"
                  color="text"
                  component="div"
                  sx={{ fontWeight: 300, textAlign: "right" }}
                >
                  {formattedStart && formattedEnd
                    ? `${formattedStart} - ${formattedEnd}`
                    : t("partner.settings.closedLabel")}
                </Typography>
              </Grid>
            </Fragment>
          );
        })}
      </Grid>
    </>
  );
}
