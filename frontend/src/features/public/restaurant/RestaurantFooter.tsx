import {
  Container,
  List,
  ListItem,
  ListItemText,
  Stack,
  Typography,
  useMediaQuery,
} from "@mui/material";
import { grey } from "@mui/material/colors";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

import { useMultiCart } from "@/contexts/MultiCartProvider";
import { useRestaurant } from "@/contexts/RestaurantProvider";
import { footerLinks } from "@/lib/data/navigation.data";

export default function RestaurantFooter() {
  const { t } = useTranslation();
  const { restaurantData } = useRestaurant();
  const { isEmpty } = useMultiCart();

  const isMobile = useMediaQuery((theme) => theme.breakpoints.down("md"));

  return (
    <Stack
      id="footer"
      component="footer"
      sx={{
        mt: "auto",
        bgcolor: grey[200],
        pb: isMobile && !isEmpty(restaurantData.data.id) ? 10 : "",
      }}
    >
      <Container>
        <List
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            justifyContent: "space-between",
          }}
        >
          {footerLinks.map((link) => (
            <ListItem
              disableGutters
              key={link.href}
              component={Link}
              to={link.href}
              sx={{
                width: "fit-content",
                textDecoration: "none",
                color: "inherit",
                "&:hover": { textDecoration: "underline" },
              }}
            >
              <ListItemText
                primary={
                  <Typography variant="body2">{t(link.label)}</Typography>
                }
              />
            </ListItem>
          ))}
        </List>

        <Typography
          variant="body2"
          sx={{ textAlign: { md: "center" } }}
          gutterBottom
        >
          {t("footer.copyright", { year: new Date().getFullYear() })}
        </Typography>
      </Container>
    </Stack>
  );
}
