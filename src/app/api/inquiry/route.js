import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(request) {
    try {
        const body = await request.json()

        const inquiry = await prisma.inquiry.create({
            data: {
                type: body.type || 'general',
                name: body.name,
                email: body.email,
                phone: body.phone || '',
                message: body.message || '',
                serviceType: body.serviceType || null,
                hoursPerWeek: body.hoursPerWeek ? parseInt(body.hoursPerWeek) : null,
                estimatedCost: body.estimatedCost ? parseFloat(body.estimatedCost) : null,
            },
        })

        return NextResponse.json({
            success: true,
            message: 'Inquiry submitted successfully',
            id: inquiry.id
        }, { status: 201 })

    } catch (error) {
        console.error('Error creating inquiry:', error)
        return NextResponse.json({
            success: false,
            message: 'Failed to submit inquiry'
        }, { status: 500 })
    }
}
