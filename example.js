import { setTimeout } from 'node:timers/promises'
import axios from 'axios'

import { processQueue } from './queue.js'

const http = axios.create({ baseURL: 'http://example.com' })

processQueue(async (index) => {
    if (index) await setTimeout(200)

    const params = new URLSearchParams({ 
        index: index.toString().padStart(4, "0")
    })

    const { data } = await http.post('/api/posts', params, {
        headers: {
            'Cookie': ''
        }
    })

    console.log(index, data)
}, 5000, 50)