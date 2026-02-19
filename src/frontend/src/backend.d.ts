import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Property {
    title: string;
    contactInfo: string;
    propertyType: string;
    carpetArea: number;
    description: string;
    amenities: Array<string>;
    price: bigint;
    location: string;
    images: Array<string>;
}
export interface backendInterface {
    /**
     * / Retrieves all property listings
     */
    getAllProperties(): Promise<Array<Property>>;
}
