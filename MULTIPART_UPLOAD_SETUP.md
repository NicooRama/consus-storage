# Multipart File Upload Setup Guide

## Overview
This guide explains how to enable efficient multipart file uploads as an alternative to base64 uploads, which are inefficient for large files like videos.

## Why Multipart Uploads?
- **Efficiency**: No base64 encoding overhead (~33% size increase)
- **Memory Usage**: Streaming uploads instead of loading entire file in memory
- **Performance**: Direct binary transfer
- **File Size**: Better handling of large video files

## Installation Required

First, install the required dependencies:

```bash
npm install multer @types/multer
```

## Enable Multipart Routes

After installing multer, uncomment the multipart routes in `src/storage/storage.router.ts`:

```typescript
// Uncomment these lines:
import { uploadFile, uploadVideo, handleMulterError } from './multer.config';
router.post('/files/upload', uploadFile, handleMulterError, [validateBody(uploadMultipartFileSchema)], controller.uploadFileMultipart)
router.post('/videos/upload', uploadVideo, handleMulterError, [validateBody(uploadMultipartVideoSchema)], controller.uploadVideoMultipart)
```

## New API Endpoints

### Upload File (Multipart)
- **POST** `/storage/api/storage/files/upload`
- **Content-Type**: `multipart/form-data`
- **Fields**:
  - `file`: The file to upload
  - `path`: Destination path (optional)

### Upload Video (Multipart)
- **POST** `/storage/api/storage/videos/upload`
- **Content-Type**: `multipart/form-data`
- **Fields**:
  - `video`: The video file to upload
  - `path`: Destination path (optional)

## Usage Examples

### JavaScript/Fetch
```javascript
const formData = new FormData();
formData.append('video', videoFile);
formData.append('path', 'videos/');

fetch('/storage/api/storage/videos/upload', {
  method: 'POST',
  body: formData
});
```

### cURL
```bash
curl -X POST \
  -F "video=@/path/to/video.mp4" \
  -F "path=videos/" \
  http://localhost:3000/storage/api/storage/videos/upload
```

### HTML Form
```html
<form action="/storage/api/storage/videos/upload" method="post" enctype="multipart/form-data">
  <input type="file" name="video" accept="video/*" required>
  <input type="text" name="path" placeholder="videos/">
  <button type="submit">Upload Video</button>
</form>
```

## Configuration

### File Size Limits
- General files: 100MB
- Video files: 500MB

### Supported Video Formats
- MP4, WebM, AVI, MOV, FLV, MKV
- Auto-detection based on file signature

## Benefits Over Base64

| Aspect | Base64 | Multipart |
|--------|--------|-----------|
| File Size | +33% overhead | No overhead |
| Memory Usage | Full file in memory | Streaming |
| Upload Speed | Slower | Faster |
| Server Load | Higher | Lower |
| Max File Size | Limited by JSON | Limited by disk |

## Error Handling

The system handles various upload errors:
- File too large
- Invalid file type (for video endpoint)
- Missing file
- Disk space issues

## Implementation Details

- Files are stored in memory temporarily using `multer.memoryStorage()`
- Automatic file extension detection
- Proper MIME type validation for videos
- Comprehensive logging for debugging
