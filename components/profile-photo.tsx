// My photo in a quiet frame: WebP where the browser takes it, JPEG otherwise.
import {
  PROFILE_PHOTO_HEIGHT,
  PROFILE_PHOTO_PATH,
  PROFILE_PHOTO_WEBP_PATH,
  PROFILE_PHOTO_WIDTH,
} from "@/content/constants";

export function ProfilePhoto({ alt }: { readonly alt: string }) {
  // On a laptop the photo fills its column's height, so it ends level with the text beside it.
  return (
    <figure className="mx-auto w-full max-w-60 rounded-lg border border-border border-s-4 border-s-primary bg-surface p-2 md:max-w-none lg:relative lg:min-h-80">
      <picture className="block lg:absolute lg:inset-2">
        <source srcSet={PROFILE_PHOTO_WEBP_PATH} type="image/webp" />
        <img
          src={PROFILE_PHOTO_PATH}
          alt={alt}
          width={PROFILE_PHOTO_WIDTH}
          height={PROFILE_PHOTO_HEIGHT}
          fetchPriority="high"
          className="block h-auto w-full rounded-md bg-surface-sunken object-cover object-[50%_30%] lg:h-full"
        />
      </picture>
    </figure>
  );
}
