import {router} from '../router.mjs'
import {venues} from './venue-controller.mjs'

router.post('/venues/events', (req, res) => {
	venues.push(req.body.events)
	console.log(venues)
})
