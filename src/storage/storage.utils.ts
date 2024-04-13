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

export const formUrlEncoded = obj => {
    return Object.keys(obj).map(key => `${key}=${encodeURIComponent(obj[key])}`).join('&');
}
