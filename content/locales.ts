// Each page's profile and words, picked by its locale.
import { Locale } from "./constants";
import { type Messages, messagesEn } from "./messages-en";
import { messagesSo } from "./messages-so";
import { profileEn } from "./profile-en";
import { profileSo } from "./profile-so";
import type { ProfileInput } from "./schema";

export const LOCALIZED_CONTENT: Record<
  Locale,
  { readonly profile: ProfileInput; readonly messages: Messages }
> = {
  [Locale.en]: { profile: profileEn, messages: messagesEn },
  [Locale.so]: { profile: profileSo, messages: messagesSo },
};
