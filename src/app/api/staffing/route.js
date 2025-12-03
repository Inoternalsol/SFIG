import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(request) {
    try {
        const body = await request.json()

        const staffingRequest = await prisma.staffingRequest.create({
            data: {
                facilityName: body.facilityName,
                contactName: body.contactName,
                email: body.email,
                phone: body.phone,
                roleNeeded: body.roleNeeded,
                shiftDate: body.shiftDate,
                shiftTime: body.shiftTime,
                urgent: body.urgent || false,
                notes: body.notes || null,
            },
        })

        return NextResponse.json({
            success: true,
            message: 'Staffing request submitted successfully',
            id: staffingRequest.id
        }, { status: 201 })

    } catch (error) {
        console.error('Error creating staffing request:', error)
        return NextResponse.json({
            success: false,
            message: 'Failed to submit staffing request'
        }, { status: 500 })
    }
}
