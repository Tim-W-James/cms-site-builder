import { HomeIcon } from "@sanity/icons/Home";
import Image from "next/image";
import { useEffect, useState } from "react";
import { client } from "@/lib/sanity/client";

const iconQuery = `*[_id == "settings"][0]{"url": coalesce(favicon, logo).asset->url}.url`;

/**
 * The client's favicon or logo as the Studio's icon, so editors recognise
 * their own site. Falls back to a generic icon while loading or if unset.
 */
const StudioIcon = () => {
  const [iconUrl, setIconUrl] = useState<string | null>(null);

  useEffect(() => {
    let isCurrent = true;
    client
      .fetch<string | null>(iconQuery)
      .then((url) => {
        if (isCurrent) {
          setIconUrl(url);
        }
      })
      .catch(() => undefined);
    return () => {
      isCurrent = false;
    };
  }, []);

  return iconUrl ? (
    <Image
      alt=""
      height={64}
      src={`${iconUrl}?w=64&h=64&fit=fill`}
      style={{ height: "100%", width: "100%", objectFit: "contain" }}
      unoptimized
      width={64}
    />
  ) : (
    <HomeIcon />
  );
};
export default StudioIcon;
