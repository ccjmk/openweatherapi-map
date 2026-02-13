import { ResourceRef } from "@angular/core";

export function getResourceValue<T>(res: ResourceRef<T>): T | undefined {
    if (res.status() === 'resolved') {
        return res.value();
    }
    return undefined;
}