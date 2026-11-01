"use client";

import { StoredFile } from "@/lib/upload/manifest";
import { useEffect, useState } from "react";
import { Carousel, CarouselApi, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import { cn } from "@/lib/utils/cn";

interface Props {
    images: StoredFile[];
}

export default function ProductImagesGallery({images}: Props) {
    const [api, setApi] = useState<CarouselApi>();
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        if(!api) return;

        setCurrent(api.selectedScrollSnap());
        api.on("select", () => setCurrent(api.selectedScrollSnap()));
    }, [api]);

    return(
        <div className="w-full max-w-xl space-y-4">
            <Carousel setApi={setApi} opts={{loop: false}}>
                <CarouselContent>
                    {images.map((img, i) => (
                        <CarouselItem key={img.url}>
                            <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-black">
                                <img src={img.url} className="w-full object-cover aspect-square"/>
                            </div>
                        </CarouselItem>
                    ))}
                </CarouselContent>
            </Carousel>
            <div className="flex gap-3">
                {images.map((img, i) => (
                    <button
                        key={img.url}
                        type="button"
                        onClick={() => api?.scrollTo(i)}
                        aria-current={i === current}
                        className={cn(
                            "relative h-20 w-20 overflow-hidden rounded-md border-2 transition",
                            i === current
                                ? "border-primary opacity-100"
                                : "border-transparent opacity-60 hover:opacity-100"
                        )}
                    >
                        <img src={img.url} className="w-full object-cover aspect-square"/>
                    </button>
                ))}
            </div>
        </div>
    );
}