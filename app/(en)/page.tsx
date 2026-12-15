// The English page at /.
import { ProfilePage } from "@/components/profile-page";
import { Locale } from "@/content/constants";

export default function EnglishPage() {
  return <ProfilePage locale={Locale.en} />;
}
