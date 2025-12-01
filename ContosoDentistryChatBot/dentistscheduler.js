import fetch from 'node-fetch';

class DentistScheduler {
    constructor(configuration) {
        this.getAvailability = async () => {
            const response = await fetch(configuration.SchedulerEndpoint + 'availability');
            const times = await response.json();
            let responseText = 'Current time slots available: ';
            times.map(time => {
                responseText += `\n - ${ time }`;
            });
            return responseText;
        };

        this.scheduleAppointment = async (time) => {
            const response = await fetch(configuration.SchedulerEndpoint + 'schedule', { method: 'post', body: { time: time } });
            if (response.status === 200) {
                return `Your appointment has been scheduled for ${ time }`;
            }
            return `I'm sorry, but the time slot at ${ time } is no longer available. Please choose a different time.`;
        };
    }
}

export { DentistScheduler };
