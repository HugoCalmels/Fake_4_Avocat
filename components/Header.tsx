import { cabinet, liensAvant, liensNav, menus } from "@/data/cabinet";
import { CATEGORIES } from "@/data/fiches";
import HeaderNav, { type Menu } from "./HeaderNav";

// Côté serveur : on ne passe au navigateur que les titres et les liens du menu,
// pas tout le contenu des fiches.
export default function Header({ surImage = false }: { surImage?: boolean }) {
  const menusPrets: Menu[] = menus.map((m) => ({
    label: m.label,
    categories: m.categories.flatMap((slug) => {
      const c = CATEGORIES.find((x) => x.slug === slug);
      if (!c) return [];
      return [
        {
          titre: c.titre,
          court: c.court,
          href: `/${c.slug}/`,
          situations: c.situations.map((x) => ({ titre: x.menu, href: `/${c.slug}/${x.slug}/` })),
        },
      ];
    }),
  }));

  return <HeaderNav surImage={surImage} menus={menusPrets} avant={liensAvant} liens={liensNav} cabinet={cabinet} />;
}
