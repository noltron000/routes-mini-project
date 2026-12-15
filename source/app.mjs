import bodyParser from 'body-parser'
import express from 'express'
import {router} from './router.mjs'
import './controllers/venue-controller.mjs'
import './controllers/event-controller.mjs'

const app = express()

app.use(
	bodyParser.urlencoded({
		extended: false,
	}),
)

app.use(bodyParser.json())

app.use(router)

app.listen(3000, () => {
	console.log('http://localhost:3000/venues')
})
