const PLAYLIST_ID_PATTERN = /[a-f\d]{24}$/i;
const SLUG_MAX_LENGTH = 60;

const toSlug = (name: string) =>
  name
    .replace(/đ/gi, "d")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .slice(0, SLUG_MAX_LENGTH)
    .replace(/^-+|-+$/g, "");

export const getPlaylistPath = ({
  _id,
  name
}: {
  _id: string;
  name: string;
}) => {
  const slug = toSlug(name);

  return `/playlists/${slug ? `${slug}-${_id}` : _id}`;
};

export const getPlaylistIdFromParam = (param: string) =>
  param.match(PLAYLIST_ID_PATTERN)?.[0] ?? param;
