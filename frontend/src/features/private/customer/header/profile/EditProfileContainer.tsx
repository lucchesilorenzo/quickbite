import { Stack, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";

import EditAddressInfoForm from "./address-info/EditAddressInfoForm";
import EditPersonalInfoDateOfBirthForm from "./personal-info/EditPersonalInfoDateOfBirthForm";
import EditPersonalInfoEmailForm from "./personal-info/EditPersonalInfoEmailForm";
import EditPersonalInfoFullNameForm from "./personal-info/EditPersonalInfoFullNameForm";
import EditPersonalInfoPasswordForm from "./personal-info/EditPersonalInfoPasswordForm";
import EditPersonalInfoPhoneNumberForm from "./personal-info/EditPersonalInfoPhoneNumberForm";

import { useAuth } from "@/contexts/AuthProvider";

export default function EditProfileContainer() {
  const { t } = useTranslation();
  const { user } = useAuth();

  return (
    <Stack spacing={4}>
      <Typography variant="h6">{t("customer.profile.personalInfo")}</Typography>

      <EditPersonalInfoFullNameForm />
      <EditPersonalInfoEmailForm />
      {!user?.has_password && <EditPersonalInfoPasswordForm />}
      <EditPersonalInfoPhoneNumberForm />
      <EditPersonalInfoDateOfBirthForm />

      <Typography variant="h6">{t("customer.profile.addressInfo")}</Typography>

      <EditAddressInfoForm />
    </Stack>
  );
}
