const NO_PARENT_VALUES = ["null", "__none__", ""];

export const normalizeParentId = (value?: string | null) =>
    !value || NO_PARENT_VALUES.includes(value) ? null : value;

export const buildCategoryPath = (slug: string, parentPath?: string | null) => 
    parentPath ? `${parentPath}/${slug}` : slug;