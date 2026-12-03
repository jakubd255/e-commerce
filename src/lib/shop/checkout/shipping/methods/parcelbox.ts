import { FREE_SHIPPING_FROM } from "@/lib/shop/config";
import { createPickupMethod } from "../pickup/factory";
import { createStaticPickupProvider } from "../pickup/static";
import { PickupPoint } from "../pickup/types";

const POINTS: PickupPoint[] = [
    {
        id: "PBX-WAW01", 
        name: "ParcelBox Warszawa Centrum", 
        street: "ul. Przykładowa 1", 
        city: "Warszawa", 
        postalCode: "00-001", 
        country: "PL", 
        hours: "24/7"
    },
    {
        id: "PBX-WAW02", 
        name: "ParcelBox Warszawa Ursynów", 
        street: "ul. Testowa 5", 
        city: "Warszawa", 
        postalCode: "02-700", 
        country: "PL", 
        hours: "24/7"
    },
    {
        id: "PBX-KRK01", 
        name: "ParcelBox Kraków", 
        street: "ul. Fikcyjna 3", 
        city: "Kraków", 
        postalCode: "30-001", 
        country: "PL", 
        hours: "24/7"
    },
    {
        id: "PBX-GDA01", 
        name: "ParcelBox Gdańsk", 
        street: "ul. Demo 7", 
        city: "Gdańsk", 
        postalCode: "80-001", 
        country: "PL", 
        hours: "24/7"
    }
];

export const parcelBox = createPickupMethod({
    id: "parcelbox-locker",
    label: "Parcel Box",
    pickup: createStaticPickupProvider(POINTS),
    rates: [
        {
            countries: ["PL"],
            price: 1500,
            freeFrom: FREE_SHIPPING_FROM
        }
    ],
    tracking: {
        required: true,
        url: n => null
    }
});