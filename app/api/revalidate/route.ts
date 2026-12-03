import { revalidatePath } from 'next/cache'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest, res: NextResponse) {
  const path = request.nextUrl.searchParams.get('path')
  const revalidationSecret = request?.nextUrl?.searchParams?.get('secret')

  if (revalidationSecret !== process.env.REVALIDATION_SECRET) {
    return NextResponse.json({
      revalidated: false,
      message: 'Secret Key is Invalid'
    })
  }
  if (path) {
    revalidatePath(path)
    return NextResponse.json({ revalidated: true, now: Date.now() })
  }

  return NextResponse.json({
    revalidated: false,
    now: Date.now(),
    message: 'Missing path to revalidate'
  })
}
