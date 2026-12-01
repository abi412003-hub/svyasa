import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import Breadcrumb from "@/components/Breadcrumb";
import { navItems, utilityLinks } from "@/config/navigation";
import { useTx } from "@/i18n/LanguageProvider";

type Item = { label: string; href: string };

/** Collects every {label, href} pair inside a menu entry, whatever its shape. */
const collect = (node: unknown, out: Item[] = []): Item[] => {
  if (Array.isArray(node)) node.forEach((n) => collect(n, out));
  else if (node && typeof node === "object") {
    const o = node as Record<string, unknown>;
    if (typeof o.label === "string" && typeof o.href === "string" && o.href !== "#") out.push({ label: o.label, href: o.href });
    Object.entries(o).forEach(([k, v]) => k !== "label" && k !== "href" && collect(v, out));
  }
  return out;
};

const unique = (items: Item[]) => [...new Map(items.map((i) => [i.href, i])).values()];

const SitemapLink = ({ item }: { item: Item }) =>
  /^https?:/.test(item.href) ? (
    <a href={item.href} target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-primary">
      {item.label}
    </a>
  ) : (
    <Link to={item.href} className="text-sm text-muted-foreground hover:text-primary">
      {item.label}
    </Link>
  );

const Sitemap = () => {
  const tx = useTx();
  const groups = [
    {
      title: "Admission",
      items: [
        { label: "Admissions", href: "/admissions" },
        { label: "Intelligent Programme Finder", href: "/programme-finder" },
        { label: "Apply – Global City Campus", href: "/apply/global-city-campus" },
        { label: "Apply – Prashanti Kutiram", href: "/apply/prashanti-campus" },
      ],
    },
    ...navItems.map((n) => ({ title: n.label, items: unique(n.href ? [{ label: n.label, href: n.href }, ...collect(n)] : collect(n)) })),
    { title: "header.quickLinks", items: unique(utilityLinks) },
  ];

  return (
    <Layout>
      <section className="bg-navy py-12 text-white md:py-16">
        <div className="container mx-auto px-4">
          <h1 className="font-heading text-3xl font-bold md:text-5xl">Sitemap</h1>
          <p className="mt-2 text-white/75">Every page of the S-VYASA website in one place.</p>
        </div>
      </section>
      <Breadcrumb items={[{ label: "Sitemap" }]} />
      <section className="container mx-auto px-4 py-10">
        <div className="columns-1 gap-8 sm:columns-2 lg:columns-3 xl:columns-4">
          {groups
            .filter((g) => g.items.length)
            .map((g) => (
              <div key={g.title} className="mb-8 break-inside-avoid">
                <h2 className="mb-3 border-b border-border pb-2 font-heading text-lg font-semibold text-navy">{tx(g.title)}</h2>
                <ul className="space-y-1.5">
                  {g.items.map((i) => (
                    <li key={i.href}>
                      <SitemapLink item={i} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
        </div>
      </section>
    </Layout>
  );
};

export default Sitemap;
