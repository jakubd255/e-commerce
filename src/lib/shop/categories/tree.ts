import { getCategories } from "@/db/queries/categories";
import { Category } from "@/db/schema/categories";
import { unstable_cache } from "next/cache";

export type CategoryNode = Category & {
    children: CategoryNode[];
};

export const buildCategoryTree = (flatCategories: Category[]): CategoryNode[] => {
    const roots: CategoryNode[] = [];
    const mapping: Record<string, CategoryNode> = {};

    flatCategories.forEach((category) => {
        mapping[category.id] = {...category, children: []};
    });

    flatCategories.forEach((category) => {
        const mappedCategory = mapping[category.id];
        
        if(category.parentId) {
            const parent = mapping[category.parentId];
            if(parent) {
                parent.children.push(mappedCategory);
            } 
            else {
                roots.push(mappedCategory);
            }
        } 
        else {
            roots.push(mappedCategory);
        }
    });

    return roots;
}

export const getCategoriesTree = unstable_cache(async () => {
    const categories = await getCategories();
    return buildCategoryTree(categories);
}, ["categories-tree"], {
    revalidate: 3600,
    tags: ["categories"]
});

export type Crumb = {
    label: string; 
    href: string;
    last?: boolean | null;
};

const flatten = (nodes: CategoryNode[]): CategoryNode[] =>
    nodes.flatMap(n => [n, ...flatten(n.children)]);

export const buildBreadcrumbs = (tree: CategoryNode[], categoryPath?: string): Crumb[] => {
    const root: Crumb = {label: "Shop", href: "/"};
    if (!categoryPath) return [{label: "Shop", href: "/", last: true}];

    const byPath = new Map(flatten(tree).map(c => [c.path, c]));
    const segments = categoryPath.split("/");

    const crumbs: Crumb[] = [root];
    segments.forEach((_, i) => {
        const path = segments.slice(0, i + 1).join("/");
        const category = byPath.get(path);
        if(!category) return;
        crumbs.push({label: category.name, href: `/category/${path}`});
    });

    const last = crumbs[crumbs.length - 1];
    crumbs[crumbs.length - 1] = {label: last.label, href: last.href, last: true};
    return crumbs;
}

export const getCategoryBreadcrumbs = async (categoryPath?: string) => {
  const tree = await getCategoriesTree();
  return buildBreadcrumbs(tree, categoryPath);
};