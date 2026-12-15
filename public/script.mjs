const status = document.querySelector('#status')
const list = document.querySelector('#venues')

try {
	const response = await fetch('/venues')
	if (!response.ok) throw new Error(`Request failed (${response.status}).`)
	const venues = await response.json()

	if (
		!Array.isArray(venues)
		|| !venues.every((venue) => (
			venue
			&& typeof venue.name === 'string'
			&& Array.isArray(venue.events)
		))
	) throw new Error('The server returned an invalid venue list.')

	for (const venue of venues) {
		const item = document.createElement('li')
		const events = document.createElement('ul')
		item.textContent = venue.name

		if (venue.events.length === 0) {
			const empty = document.createElement('li')
			empty.textContent = 'No events listed.'
			events.append(empty)
		}

		for (const event of venue.events) {
			const entry = document.createElement('li')
			if (typeof event === 'string') {
				entry.textContent = event
			}
			else {
				entry.textContent = event?.name ?? JSON.stringify(event)
			}
			events.append(entry)
		}

		item.append(events)
		list.append(item)
	}

	status.textContent =
		venues.length === 0
		? 'No venues available.'
		: ''

}
catch (error) {
	const message =
		error instanceof Error
		? error.message
		: String(error)

	status.textContent = `Unable to load venues: ${message}`
}
