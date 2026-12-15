import {router} from '../router.mjs'

const venues = [
	{
		id: '0',
		name: 'AT&T Park',
		events: [],
	},
	{
		id: '1',
		name: 'Dolores Park',
		events: [],
	},
]

router.get('/venues', (req, res) => {
	res.json(venues)
})

router.get('/venues/:id', (req, res) => {
	res.send(venues[req.params.id])
})

export {venues}
