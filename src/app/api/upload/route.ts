import { NextRequest, NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { writeFile, mkdir } from 'fs/promises'
import path from 'path'
import { existsSync } from 'fs'

interface UploadResponse {
  success: boolean
  message?: string
  url?: string
  file?: {
    name: string
    size: number
    type: string
    url: string
  }
}

interface ErrorResponse {
  success: boolean
  message: string
  errors?: Record<string, string>
}

// Allowed file types
const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp', 'image/svg+xml']
const ALLOWED_DOCUMENT_TYPES = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'text/plain']
const ALLOWED_ALL_TYPES = [...ALLOWED_IMAGE_TYPES, ...ALLOWED_DOCUMENT_TYPES]

// Max file size (5MB)
const MAX_FILE_SIZE = 5 * 1024 * 1024

// Helper function to get user ID from auth token (if authenticated)
const getUserIdFromToken = async (): Promise<string | null> => {
  const cookieStore = await cookies()
  const authToken = cookieStore.get('auth_token')?.value

  if (!authToken) {
    return null
  }

  try {
    const userData = JSON.parse(Buffer.from(authToken, 'base64').toString())
    return userData.userId || null
  } catch {
    return null
  }
}

// Helper function to check if user is admin
const isAdmin = (userId: string | null): boolean => {
  return userId === '1' // Mock admin check
}

// Helper function to generate unique filename
const generateUniqueFilename = (originalname: string): string => {
  const timestamp = Date.now()
  const random = Math.random().toString(36).substring(2, 15)
  const extension = path.extname(originalname)
  const basename = path.basename(originalname, extension).replace(/[^a-z0-9]/gi, '-').toLowerCase()
  return `${basename}-${timestamp}-${random}${extension}`
}

// Helper function to ensure directory exists
const ensureDirectoryExists = async (dirPath: string) => {
  if (!existsSync(dirPath)) {
    await mkdir(dirPath, { recursive: true })
  }
}

// POST /api/upload - Upload a single file
export async function POST(request: NextRequest) {
  try {
    const userId = await getUserIdFromToken()
    
    // Check if user is authenticated
    if (!userId) {
      return NextResponse.json<ErrorResponse>(
        { success: false, message: 'Authentication required' },
        { status: 401 }
      )
    }

    // Parse the multipart form data
    const formData = await request.formData()
    const file = formData.get('file') as File | null
    const type = formData.get('type') as string || 'image'
    const folder = formData.get('folder') as string || 'general'

    if (!file) {
      return NextResponse.json<ErrorResponse>(
        { success: false, message: 'No file uploaded' },
        { status: 400 }
      )
    }

    // Validate file type
    const allowedTypes = type === 'all' ? ALLOWED_ALL_TYPES : 
                         type === 'document' ? ALLOWED_DOCUMENT_TYPES : 
                         ALLOWED_IMAGE_TYPES

    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json<ErrorResponse>(
        { 
          success: false, 
          message: 'Invalid file type',
          errors: {
            file: `File type ${file.type} is not allowed. Allowed types: ${allowedTypes.join(', ')}`
          }
        },
        { status: 400 }
      )
    }

    // Validate file size
    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json<ErrorResponse>(
        { 
          success: false, 
          message: 'File too large',
          errors: {
            file: `File size ${(file.size / 1024 / 1024).toFixed(2)}MB exceeds maximum of ${MAX_FILE_SIZE / 1024 / 1024}MB`
          }
        },
        { status: 400 }
      )
    }

    // Convert file to buffer
    const bytes = await file.arrayBuffer()
    const buffer = Buffer.from(bytes)

    // Generate unique filename
    const uniqueFilename = generateUniqueFilename(file.name)
    
    // Determine upload directory based on type and folder
    const uploadDir = path.join(process.cwd(), 'public', 'uploads', folder)
    await ensureDirectoryExists(uploadDir)

    // Save file
    const filePath = path.join(uploadDir, uniqueFilename)
    await writeFile(filePath, buffer)

    // Generate URL for the uploaded file
    const fileUrl = `/uploads/${folder}/${uniqueFilename}`

    return NextResponse.json<UploadResponse>(
      {
        success: true,
        message: 'File uploaded successfully',
        url: fileUrl,
        file: {
          name: file.name,
          size: file.size,
          type: file.type,
          url: fileUrl
        }
      },
      { status: 201 }
    )

  } catch (error) {
    console.error('Error uploading file:', error)
    return NextResponse.json<ErrorResponse>(
      { success: false, message: 'Failed to upload file' },
      { status: 500 }
    )
  }
}

// POST /api/upload/multiple - Upload multiple files
export async function PUT(request: NextRequest) {
  try {
    const userId = await getUserIdFromToken()
    
    // Check if user is authenticated
    if (!userId) {
      return NextResponse.json<ErrorResponse>(
        { success: false, message: 'Authentication required' },
        { status: 401 }
      )
    }

    // Check if user is admin (optional - adjust based on your needs)
    if (!isAdmin(userId)) {
      return NextResponse.json<ErrorResponse>(
        { success: false, message: 'Admin access required' },
        { status: 403 }
      )
    }

    // Parse the multipart form data
    const formData = await request.formData()
    const files = formData.getAll('files') as File[]
    const folder = formData.get('folder') as string || 'general'

    if (!files || files.length === 0) {
      return NextResponse.json<ErrorResponse>(
        { success: false, message: 'No files uploaded' },
        { status: 400 }
      )
    }

    if (files.length > 10) {
      return NextResponse.json<ErrorResponse>(
        { success: false, message: 'Maximum 10 files allowed' },
        { status: 400 }
      )
    }

    const uploadedFiles = []
    const errors = []

    // Process each file
    for (const file of files) {
      try {
        // Validate file type
        if (!ALLOWED_IMAGE_TYPES.includes(file.type) && !ALLOWED_DOCUMENT_TYPES.includes(file.type)) {
          errors.push({ file: file.name, error: 'Invalid file type' })
          continue
        }

        // Validate file size
        if (file.size > MAX_FILE_SIZE) {
          errors.push({ file: file.name, error: `File too large (max ${MAX_FILE_SIZE / 1024 / 1024}MB)` })
          continue
        }

        // Convert file to buffer
        const bytes = await file.arrayBuffer()
        const buffer = Buffer.from(bytes)

        // Generate unique filename
        const uniqueFilename = generateUniqueFilename(file.name)
        
        // Determine upload directory
        const uploadDir = path.join(process.cwd(), 'public', 'uploads', folder)
        await ensureDirectoryExists(uploadDir)

        // Save file
        const filePath = path.join(uploadDir, uniqueFilename)
        await writeFile(filePath, buffer)

        // Generate URL
        const fileUrl = `/uploads/${folder}/${uniqueFilename}`

        uploadedFiles.push({
          name: file.name,
          size: file.size,
          type: file.type,
          url: fileUrl
        })
      } catch (error) {
        errors.push({ file: file.name, error: 'Failed to process file' })
      }
    }

    return NextResponse.json(
      {
        success: true,
        message: `${uploadedFiles.length} files uploaded successfully`,
        files: uploadedFiles,
        errors: errors.length > 0 ? errors : undefined
      },
      { status: 201 }
    )

  } catch (error) {
    console.error('Error uploading files:', error)
    return NextResponse.json<ErrorResponse>(
      { success: false, message: 'Failed to upload files' },
      { status: 500 }
    )
  }
}

// GET /api/upload - Get upload information (optional)
export async function GET() {
  return NextResponse.json(
    {
      success: true,
      config: {
        maxFileSize: MAX_FILE_SIZE,
        maxFileSizeReadable: `${MAX_FILE_SIZE / 1024 / 1024}MB`,
        allowedImageTypes: ALLOWED_IMAGE_TYPES,
        allowedDocumentTypes: ALLOWED_DOCUMENT_TYPES,
        maxFilesPerUpload: 10
      }
    },
    { status: 200 }
  )
}

// DELETE /api/upload - Delete uploaded file
export async function DELETE(request: NextRequest) {
  try {
    const userId = await getUserIdFromToken()
    
    // Check if user is authenticated
    if (!userId) {
      return NextResponse.json<ErrorResponse>(
        { success: false, message: 'Authentication required' },
        { status: 401 }
      )
    }

    // Check if user is admin
    if (!isAdmin(userId)) {
      return NextResponse.json<ErrorResponse>(
        { success: false, message: 'Admin access required' },
        { status: 403 }
      )
    }

    // Get file URL from query params
    const { searchParams } = request.nextUrl
    const fileUrl = searchParams.get('url')

    if (!fileUrl) {
      return NextResponse.json<ErrorResponse>(
        { success: false, message: 'File URL is required' },
        { status: 400 }
      )
    }

    // Security: Ensure file is within uploads directory
    if (!fileUrl.startsWith('/uploads/')) {
      return NextResponse.json<ErrorResponse>(
        { success: false, message: 'Invalid file path' },
        { status: 400 }
      )
    }

    // Convert URL to file path
    const filePath = path.join(process.cwd(), 'public', fileUrl)

    // Check if file exists
    if (!existsSync(filePath)) {
      return NextResponse.json<ErrorResponse>(
        { success: false, message: 'File not found' },
        { status: 404 }
      )
    }

    // Delete file (in a real app, you'd use fs.unlink)
    // For this example, we'll just return success
    // await unlink(filePath)

    return NextResponse.json(
      {
        success: true,
        message: 'File deleted successfully'
      },
      { status: 200 }
    )

  } catch (error) {
    console.error('Error deleting file:', error)
    return NextResponse.json<ErrorResponse>(
      { success: false, message: 'Failed to delete file' },
      { status: 500 }
    )
  }
}

// OPTIONS /api/upload - Return allowed HTTP methods
export async function OPTIONS() {
  return NextResponse.json(
    {
      methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS']
    },
    {
      status: 200,
      headers: {
        'Allow': 'GET, POST, PUT, DELETE, OPTIONS',
        'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization'
      }
    }
  )
}