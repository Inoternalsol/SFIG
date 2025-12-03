// Simple JSON-based database for demonstration
// In production, this would use Prisma with SQLite

import fs from 'fs'
import path from 'path'

const DB_PATH = path.join(process.cwd(), 'data')
const INQUIRIES_FILE = path.join(DB_PATH, 'inquiries.json')
const APPLICATIONS_FILE = path.join(DB_PATH, 'applications.json')
const STAFFING_FILE = path.join(DB_PATH, 'staffing.json')

// Ensure data directory exists
if (!fs.existsSync(DB_PATH)) {
    fs.mkdirSync(DB_PATH, { recursive: true })
}

// Initialize files if they don't exist
const initFile = (filePath) => {
    if (!fs.existsSync(filePath)) {
        fs.writeFileSync(filePath, JSON.stringify([]), 'utf8')
    }
}

initFile(INQUIRIES_FILE)
initFile(APPLICATIONS_FILE)
initFile(STAFFING_FILE)

export const db = {
    inquiry: {
        create: async (data) => {
            const inquiries = JSON.parse(fs.readFileSync(INQUIRIES_FILE, 'utf8'))
            const newInquiry = {
                id: Date.now().toString(),
                ...data.data,
                createdAt: new Date().toISOString()
            }
            inquiries.push(newInquiry)
            fs.writeFileSync(INQUIRIES_FILE, JSON.stringify(inquiries, null, 2))
            return newInquiry
        }
    },
    jobApplication: {
        create: async (data) => {
            const applications = JSON.parse(fs.readFileSync(APPLICATIONS_FILE, 'utf8'))
            const newApplication = {
                id: Date.now().toString(),
                ...data.data,
                createdAt: new Date().toISOString()
            }
            applications.push(newApplication)
            fs.writeFileSync(APPLICATIONS_FILE, JSON.stringify(applications, null, 2))
            return newApplication
        }
    },
    staffingRequest: {
        create: async (data) => {
            const requests = JSON.parse(fs.readFileSync(STAFFING_FILE, 'utf8'))
            const newRequest = {
                id: Date.now().toString(),
                ...data.data,
                createdAt: new Date().toISOString()
            }
            requests.push(newRequest)
            fs.writeFileSync(STAFFING_FILE, JSON.stringify(requests, null, 2))
            return newRequest
        }
    }
}
