import { NextResponse } from 'next/server'
import { getSectionConfig } from '@/config/site'
import { fetchAirtableRecords } from '@/lib/airtable'

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ section: string }> }
) {
  try {
    const { section } = await params
    const config = getSectionConfig(section)
    const records = await fetchAirtableRecords(config)
    return NextResponse.json({ records, count: records.length })
  } catch (error) {
    if (error instanceof Error && error.message.startsWith('Unknown section')) {
      return NextResponse.json({ error: error.message }, { status: 404 })
    }
    console.error('Error in directory API route:', error)
    return NextResponse.json(
      { error: 'Failed to fetch directory data' },
      { status: 500 }
    )
  }
}
