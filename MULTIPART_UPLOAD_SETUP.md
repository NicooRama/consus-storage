# Multipart File Upload Setup Guide

## Overview
This guide explains how to enable efficient multipart file uploads as an alternative to base64 uploads, which are inefficient for large files like videos.

## Why Multipart Uploads?
- **Efficiency**: No base64 encoding overhead (~33% size increase)
- **Memory Usage**: Streaming uploads instead of loading entire file in memory
- **Performance**: Direct binary transfer
- **File Size**: Better handling of large media files

## Installation Required

First, install the required dependencies:

```bash
npm install multer @types/multer
```

## Enable Multipart Routes

After installing multer, the multipart route is available in `src/storage/storage.router.ts`:

```typescript
import { uploadMedia, handleMulterError } from './multer.config';
router.post('/media/upload', uploadMedia, handleMulterError, [validateBody(uploadMultipartMediaSchema)], controller.uploadMediaMultipart)
```

## API Endpoint

### Upload Media (Multipart)
- **POST** `/storage/api/storage/media/upload`
- **Content-Type**: `multipart/form-data`
- **Accepted file types**: Images, audio, and video files
- **Fields**:
  - `file`: The media file to upload
  - `name`: File name
  - `path`: Destination path (optional)

## Usage Examples

### JavaScript/Fetch
```javascript
const formData = new FormData();
formData.append('file', mediaFile);
formData.append('name', 'my-file');
formData.append('path', 'uploads/');

fetch('/storage/api/storage/media/upload', {
  method: 'POST',
  body: formData
});
```

### cURL
```bash
curl -X POST \
  -F "file=@/path/to/media.mp4" \
  -F "name=my-file" \
  -F "path=uploads/" \
  http://localhost:3000/storage/api/storage/media/upload
```

### HTML Form
```html
<form action="/storage/api/storage/media/upload" method="post" enctype="multipart/form-data">
  <input type="file" name="file" accept="image/*,audio/*,video/*" required>
  <input type="text" name="name" placeholder="my-file">
  <input type="text" name="path" placeholder="uploads/">
  <button type="submit">Upload Media</button>
</form>
```

## Configuration

### File Size Limits
- Media files: 150MB

### Supported Formats
- **Images**: JPEG, PNG, GIF, WebP, SVG
- **Audio**: MP3, WAV, OGG
- **Video**: MP4, WebM, AVI, MOV, MPEG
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
- Invalid file type (only images, audio, and video accepted)
- Missing file
- Disk space issues

## Implementation Details

- Files are stored in memory temporarily using `multer.memoryStorage()`
- Automatic file extension detection
- Proper MIME type validation for images, audio, and video
- Comprehensive logging for debugging
