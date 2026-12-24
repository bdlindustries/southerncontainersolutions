/** Official social profiles. Used by the footer icons and the `sameAs` array in the JSON-LD schema. */
export const SOCIAL_LINKS = [
  {
    id: "youtube",
    label: "Southern Container Solutions on YouTube",
    url: "https://www.youtube.com/@SouthernContainerSolutions",
  },
  {
    id: "instagram",
    label: "Southern Container Solutions on Instagram",
    url: "https://www.instagram.com/southerncontainersolutions/",
  },
  {
    id: "facebook",
    label: "Southern Container Solutions on Facebook",
    url: "https://www.facebook.com/profile.php?id=61597594123706",
  },
];

export const SOCIAL_PROFILE_URLS = SOCIAL_LINKS.map((link) => link.url);
