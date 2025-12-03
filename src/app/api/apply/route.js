import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(request) {
    try {
        const body = await request.json()

        const application = await prisma.jobApplication.create({
            data: {
                name: body.name,
                email: body.email,
                phone: body.phone,
                position: body.position,
                experience: body.experience,
                resumeUrl: body.resumeUrl || null,
                coverLetter: body.coverLetter || null,
            },
        })

        return NextResponse.json({
            success: true,
            message: 'Application submitted successfully',
            id: application.id
        }, { status: 201 })

    } catch (error) {
        console.error('Error creating application:', error)
        return NextResponse.json({
            success: false,
            message: 'Failed to submit application'
        }, { status: 500 })
    }
}
