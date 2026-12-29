import { lazy, Suspense, useEffect, useState } from "react";

const GlobalSearchDialog = lazy(() => import("@components/GlobalSearchDialog"));

export default function GlobalSearchLauncher() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (loaded) return;

    const onOpen = () => setLoaded(true);
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setLoaded(true);
      }
    };

    window.addEventListener("open-global-search", onOpen);
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("open-global-search", onOpen);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [loaded]);

  if (!loaded) return <></>;

  return (
    <Suspense fallback={null}>
      <GlobalSearchDialog initialOpen />
    </Suspense>
  );
}
