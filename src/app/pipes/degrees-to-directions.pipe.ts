import { Pipe, PipeTransform } from '@angular/core';

// Cardinal directions mapped to degree ranges
const directions = [
    { name: 'N', min: 337.5, max: 360 },
    { name: 'N', min: 0, max: 22.5 },
    { name: 'NE', min: 22.5, max: 67.5 },
    { name: 'E', min: 67.5, max: 112.5 },
    { name: 'SE', min: 112.5, max: 157.5 },
    { name: 'S', min: 157.5, max: 202.5 },
    { name: 'SW', min: 202.5, max: 247.5 },
    { name: 'W', min: 247.5, max: 292.5 },
    { name: 'NW', min: 292.5, max: 337.5 },
];

@Pipe({
    name: 'degreesToDirections',
    standalone: true,
})
export class DegreesToDirectionsPipe implements PipeTransform {
    transform(degrees: number | null | undefined): string {
        if (degrees === null || degrees === undefined) {
            return '';
        }

        // Normalize degrees to 0-360 range
        const normalized = ((degrees % 360) + 360) % 360;

        for (const direction of directions) {
            if (normalized >= direction.min && normalized < direction.max) {
                return direction.name;
            }
        }

        return 'N';
    }
}
