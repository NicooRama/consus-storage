import axios from "axios";

const headers = {
    "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/121.0.0.0 Safari/537.36",

    "Accept":
        "image/avif,image/webp,image/apng,image/*,*/*;q=0.8",

    "Accept-Language":
        "es-AR,es;q=0.9,en;q=0.8",

    "Accept-Encoding":
        "gzip, deflate, br",

    "Connection":
        "keep-alive",

    "Cache-Control":
        "no-cache"
};

export const getImageByUrl = async (url: string) => {
    let response;
    try {
        response = await axios.get(url, {responseType: 'arraybuffer', headers})
    } catch (e) {
        throw e;
    };
    const contentType = response.headers["content-type"];
    let extension = "png"; // fallback
    if (contentType.includes("webp")) extension = "webp";
    else if (contentType.includes("png")) extension = "png";
    else if (contentType.includes("jpeg")) extension = "jpg";
    else if (contentType.includes("svg")) extension = "svg";

    return {
        data: response.data,
        extension
    };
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
