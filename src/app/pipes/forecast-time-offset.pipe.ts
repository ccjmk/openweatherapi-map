import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
    name: 'forecastTimeOffset',
    standalone: true,
})
export class ForecastTimeOffsetPipe implements PipeTransform {
    transform(dt: number | null | undefined): string {
        if (dt === null || dt === undefined) {
            return '';
        }

        // Convert unix timestamp (seconds) to Date
        const forecastDate = new Date(dt * 1000);

        const now = new Date();
        const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);

        const dateOnly = new Date(
            forecastDate.getFullYear(),
            forecastDate.getMonth(),
            forecastDate.getDate()
        );

        let dateLabel = '';
        if (dateOnly.getTime() === today.getTime()) {
            dateLabel = 'Today';
        } else if (dateOnly.getTime() === tomorrow.getTime()) {
            dateLabel = 'Tomorrow';
        } else {
            // For dates beyond tomorrow, show the day of the week
            const dayOfWeek = forecastDate.toLocaleDateString('en-US', {
                weekday: 'short',
            });
            dateLabel = dayOfWeek;
        }

        // Format time as HH:MM
        const timeString = forecastDate.toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: false,
        });

        return `${dateLabel} ${timeString}`;
    }
}
