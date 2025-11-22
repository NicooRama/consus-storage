import axios from "axios";

export const getImageByUrl = async (url: string) => {
    let response;
    try {
        response = await axios.get(url, {responseType: 'arraybuffer'})
    } catch (e) {
        throw e;
    };
    return response.data;
}

export const getMediaByUrl = async (url: string) => {
    let response;
    try {
        response = await axios.get(url, {responseType: 'arraybuffer'})
    } catch (e) {
        throw e;
    };
    return response.data;
}

export const formUrlEncoded = obj => {
    return Object.keys(obj).map(key => `${key}=${encodeURIComponent(obj[key])}`).join('&');
}

export function getExtensionFromArrayBuffer(arrayBuffer) {
    const uint8arr = new Uint8Array(arrayBuffer)

    const len = 4
    if (uint8arr.length >= len) {
        let signatureArr = new Array(len)
        for (let i = 0; i < len; i++)
            signatureArr[i] = (new Uint8Array(arrayBuffer))[i].toString(16)
        const signature = signatureArr.join('').toUpperCase()

        switch (signature) {
            case '89504E47':
                // return 'image/png'
                return 'png'
            case '47494638':
                // return 'image/gif'
                return 'gif'
            case '25504446':
                // return 'application/pdf'
                return 'pdf'
            case 'FFD8FFDB':
                // return 'image/jpg'
                return 'jpg'
            case 'FFD8FFE0':
                // return 'image/jpeg'
                return 'jpeg'
            case '504B0304':
                // return 'application/zip'
                return 'zip'
            // Video formats
            case '00000018':
            case '00000020':
                // MP4 files (ftyp box)
                return 'mp4'
            case '1A45DFA3':
                // WebM/MKV files
                return 'webm'
            case '464C5601':
                // FLV files
                return 'flv'
            case '52494646':
                // AVI files (RIFF header)
                return 'avi'
            case '00000014':
                // QuickTime MOV files
                return 'mov'
            default:
                return null
        }
    }
    
    // Additional check for MP4 files with different signatures
    if (uint8arr.length >= 8) {
        const extendedSignature = Array.from(uint8arr.slice(4, 8))
            .map(byte => String.fromCharCode(byte))
            .join('')
        
        if (extendedSignature === 'ftyp') {
            return 'mp4'
        }
    }
    
    return null
}
