// My photo in a quiet frame: WebP where the browser takes it, JPEG otherwise.
import {
  PROFILE_PHOTO_HEIGHT,
  PROFILE_PHOTO_PATH,
  PROFILE_PHOTO_WEBP_PATH,
  PROFILE_PHOTO_WIDTH,
} from "@/content/constants";
import { profile } from "@/content/profile";

export function ProfilePhoto() {
  return (
    <figure className="mx-auto w-full max-w-60 rounded-lg border border-border border-s-4 border-s-primary bg-surface p-2 md:max-w-none">
      <picture>
        <source srcSet={PROFILE_PHOTO_WEBP_PATH} type="image/webp" />
        <img
          src={PROFILE_PHOTO_PATH}
          alt={profile.person.name}
          width={PROFILE_PHOTO_WIDTH}
          height={PROFILE_PHOTO_HEIGHT}
          fetchPriority="high"
          className="block h-auto w-full rounded-md bg-surface-sunken"
        />
      </picture>
    </figure>
  );
}
