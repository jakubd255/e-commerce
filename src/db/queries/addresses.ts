import { and, eq, getTableColumns, sql } from "drizzle-orm";
import db from "..";
import { AddressCreate, addresses, AddressUpdate } from "../schema/addresses";
import { Executor, first, newId, one } from "../utils/helpers";
import { AddressInput } from "@/lib/validation/address";
import { updateUser } from "./users";
import { User } from "lucia";
import { users, UserUpdate } from "../schema/users";

export const createAddress = async (data: AddressCreate, exec: Executor = db) => {
    const id = newId();

    return one(await exec
            .insert(addresses)
            .values({id, ...data})
            .returning());
}

export const createUserAddressAggregate = async (input: AddressInput, userId: string) => {
    const {isDefaultBilling, isDefaultShipping, ...data} = input;
    
    return await db.transaction(async tx => {
        const address = await createAddress({...data, userId}, tx);

        if(isDefaultBilling || isDefaultShipping) {
            await updateUser(userId, {
                ...(isDefaultBilling ? {defaultBillingAddressId: address.id} : {}),
                ...(isDefaultShipping ? {defaultShippingAddressId: address.id} : {})
            }, tx);
        }

        return address;
    });
}

const addressWithDefaults = {
    ...getTableColumns(addresses),
    isDefaultBilling: sql<boolean>`${addresses.id} = ${users.defaultBillingAddressId}`.mapWith(Boolean),
    isDefaultShipping: sql<boolean>`${addresses.id} = ${users.defaultShippingAddressId}`.mapWith(Boolean)
};

export const getAddressById = async (id: string, exec: Executor = db) => {
    return first(await exec
        .select(addressWithDefaults)
        .from(addresses)
        .leftJoin(users, eq(users.id, addresses.userId))
        .where(eq(addresses.id, id)));
}

export const getAddressesByUserId = async (userId: string, exec: Executor = db) => {
    return await exec
        .select(addressWithDefaults)
        .from(addresses)
        .leftJoin(users, eq(users.id, addresses.userId))
        .where(eq(addresses.userId, userId));
}

export const updateUserAddress = async (id: string, data: AddressUpdate, userId: string, exec: Executor = db) => {
    return first(await exec
        .update(addresses)
        .set(data)
        .where(and(
            eq(addresses.id, id),
            eq(addresses.userId, userId)
        ))
        .returning());
}

export const updateUserAddressAggregate = async (id: string, input: AddressInput, user: User) => {
    const {isDefaultBilling, isDefaultShipping, ...data} = input;
    
    return await db.transaction(async tx => {
        const address = await updateUserAddress(id, {...data}, user.id, tx);
        if(!address) return null;

        const patch: UserUpdate = {};

        if(isDefaultBilling) {
            patch.defaultBillingAddressId = address.id;
        } 
        else if(user.defaultBillingAddressId === address.id) {
            patch.defaultBillingAddressId = null;
        }

        if(isDefaultShipping) {
            patch.defaultShippingAddressId = address.id;
        } 
        else if(user.defaultShippingAddressId === address.id) {
            patch.defaultShippingAddressId = null;
        }
        if(Object.keys(patch).length > 0) {
            await updateUser(user.id, patch, tx);
        }

        return address;
    });
}

export const deleteAddressById = async (id: string, userId: string, exec: Executor = db) => {
    return first(await exec
        .delete(addresses)
        .where(and(
            eq(addresses.id, id),
            eq(addresses.userId, userId)
        ))
        .returning());
}