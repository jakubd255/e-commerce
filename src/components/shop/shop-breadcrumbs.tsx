import { Crumb } from "@/lib/shop/categories/tree";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage } from "../ui/breadcrumb";
import { Fragment } from "react/jsx-runtime";
import Link from "next/link";
import { cn } from "cn";

interface Props {
    crumbs: Crumb[];
    className?: string
}

export default function ShopBreadcrumbs({crumbs, className = "text-4xl font-bold"}: Props) {
    return(
        <Breadcrumb>
            <BreadcrumbList className={cn(className, "gap-1!")}>
                {crumbs.map((crumb, i) => (
                    <Fragment key={crumb.href ?? crumb.label}>
                        {i > 0 && "/"}
                        <BreadcrumbItem>
                            {crumb.href ? (
                                <BreadcrumbLink asChild>
                                    <Link href={crumb.href}>
                                        {crumb.label}
                                    </Link>
                                </BreadcrumbLink>
                            ) : (
                                <>
                                    <BreadcrumbPage className={className}>
                                        {crumb.label}
                                    </BreadcrumbPage>
                                </>
                            )}
                        </BreadcrumbItem>
                    </Fragment>
                ))}
            </BreadcrumbList>
        </Breadcrumb>
    );
}