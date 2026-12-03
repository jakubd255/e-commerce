import { Crumb } from "@/lib/shop/categories/tree";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage } from "@/components/ui/breadcrumb";
import { Fragment } from "react/jsx-runtime";
import Link from "next/link";
import { cn } from "cn";

interface Props {
    crumbs: Crumb[];
    className?: string;
    enableLastHref?: boolean;
}

export default function ShopBreadcrumbs({crumbs, className = "text-4xl font-bold", enableLastHref=false}: Props) {
    return(
        <Breadcrumb>
            <BreadcrumbList className={cn(className, "gap-1!")}>
                {crumbs.map((crumb, i) => (
                    <Fragment key={crumb.href ?? crumb.label}>
                        {i > 0 && "/"}
                        <BreadcrumbItem>
                            {crumb.last && !enableLastHref ? (
                                <BreadcrumbPage className={className}>
                                    {crumb.label}
                                </BreadcrumbPage>
                            ) : crumb.last ? (
                                <BreadcrumbLink asChild>
                                    <Link href={crumb.href}>
                                    <BreadcrumbPage className={className}>
                                        {crumb.label}
                                    </BreadcrumbPage>
                                    </Link>
                                </BreadcrumbLink>
                            ) : (
                                <BreadcrumbLink asChild>
                                    <Link href={crumb.href}>
                                        {crumb.label}
                                    </Link>
                                </BreadcrumbLink>
                            )}
                        </BreadcrumbItem>
                    </Fragment>
                ))}
            </BreadcrumbList>
        </Breadcrumb>
    );
}