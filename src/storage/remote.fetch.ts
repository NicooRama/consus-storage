import axios from "axios";
import dns from "dns";
import http from "http";
import https from "https";
import net from "net";
import {InvalidFileError} from "./file.safety";

/**
 * Descarga de un archivo por URL sin SSRF.
 *
 * El servicio corre en la red interna: sin esto, una URL como
 * `http://172.17.0.1:9640/...` o `http://169.254.169.254/` haría que el storage le
 * pegue a otros servicios (o a la metadata del host) y guarde la respuesta.
 * El chequeo está en el `lookup` del agente: vale para cada conexión, incluidas
 * las de los redirects, y para la IP que realmente se usa (no la de un DNS que
 * después cambia).
 */

const ipv4ToInt = (ip: string) => ip.split('.').reduce((acc, octet) => (acc << 8) + Number(octet), 0) >>> 0;
const inRange = (ip: string, cidr: string) => {
    const [range, bits] = cidr.split('/');
    const mask = bits === '0' ? 0 : (~0 << (32 - Number(bits))) >>> 0;
    return (ipv4ToInt(ip) & mask) === (ipv4ToInt(range) & mask);
};

const BLOCKED_V4 = [
    '0.0.0.0/8', '10.0.0.0/8', '100.64.0.0/10', '127.0.0.0/8', '169.254.0.0/16', '172.16.0.0/12',
    '192.0.0.0/24', '192.0.2.0/24', '192.168.0.0/16', '198.18.0.0/15', '198.51.100.0/24',
    '203.0.113.0/24', '224.0.0.0/4', '240.0.0.0/4',
];

/** Direcciones que no son de internet: loopback, privadas, link-local, reservadas. */
export const isBlockedAddress = (address: string): boolean => {
    if (net.isIPv4(address)) return BLOCKED_V4.some(cidr => inRange(address, cidr));
    if (net.isIPv6(address)) {
        const ip = address.toLowerCase();
        const mapped = ip.match(/^::ffff:(\d+\.\d+\.\d+\.\d+)$/);
        if (mapped) return isBlockedAddress(mapped[1]);
        return ip === '::' || ip === '::1' || /^f[cd]/.test(ip) || /^fe[89ab]/.test(ip) || /^ff/.test(ip)
            || ip.startsWith('64:ff9b:') || ip.startsWith('2001:db8:');
    }
    return true;
};

export const safeLookup = (hostname: string, options: any, callback: any) => {
    const opts = typeof options === 'function' ? {} : (options || {});
    const cb = typeof options === 'function' ? options : callback;
    dns.lookup(hostname, {...opts, all: true}, (error, addresses: dns.LookupAddress[]) => {
        if (error) return cb(error);
        const blocked = addresses.find(({address}) => isBlockedAddress(address));
        if (blocked || addresses.length === 0) {
            return cb(new InvalidFileError(`No se permiten descargas desde ${hostname} (${blocked?.address || 'sin IP'})`));
        }
        if (opts.all) return cb(null, addresses);
        cb(null, addresses[0].address, addresses[0].family);
    });
};

/* Con una IP literal (`http://127.0.0.1`, `http://[::1]`) Node conecta directo, sin
   pasar por el `lookup`: esas se chequean acá, en la URL y en cada redirect. */
const assertPublicHost = (hostname: string) => {
    const host = hostname.replace(/^\[|\]$/g, '');
    if (net.isIP(host) && isBlockedAddress(host)) {
        throw new InvalidFileError(`No se permiten descargas desde ${host}`);
    }
};

const httpAgent = new http.Agent({lookup: safeLookup} as any);
const httpsAgent = new https.Agent({lookup: safeLookup} as any);

const MAX_DOWNLOAD_BYTES = 150 * 1024 * 1024;

const headers = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/121.0.0.0 Safari/537.36",
    "Accept": "image/avif,image/webp,image/apng,image/*,video/*,audio/*,*/*;q=0.8",
    "Accept-Language": "es-AR,es;q=0.9,en;q=0.8",
};

export const fetchRemoteFile = async (url: string): Promise<Buffer> => {
    /* Los redirects se siguen acá y no dentro de axios: cada salto vuelve a pasar por
       los mismos chequeos (protocolo, IP literal y el `lookup` de los agentes). */
    let current = url;
    for (let hop = 0; hop <= MAX_REDIRECTS; hop++) {
        const parsed = parsePublicUrl(current);
        let response;
        try {
            response = await axios.get(parsed.toString(), {
                responseType: 'arraybuffer',
                headers,
                httpAgent,
                httpsAgent,
                proxy: false,
                timeout: 30000,
                maxRedirects: 0,
                maxContentLength: MAX_DOWNLOAD_BYTES,
                validateStatus: status => status >= 200 && status < 400,
            });
        } catch (error: any) {
            const blocked = error instanceof InvalidFileError ? error : error?.cause instanceof InvalidFileError ? error.cause : null;
            if (blocked) throw blocked;
            if (/maxContentLength/.test(error?.message || '')) {
                throw new InvalidFileError('El archivo de la URL es demasiado grande', 413);
            }
            throw error;
        }
        if (response.status < 300) {
            return Buffer.from(response.data);
        }
        const location = response.headers['location'];
        if (!location) throw new InvalidFileError(`La URL respondió ${response.status} sin destino`);
        current = new URL(location, parsed).toString();
    }
    throw new InvalidFileError('Demasiados redirects');
};

const MAX_REDIRECTS = 5;

const parsePublicUrl = (url: string): URL => {
    let parsed: URL;
    try {
        parsed = new URL(url);
    } catch {
        throw new InvalidFileError(`URL inválida: ${url}`);
    }
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
        throw new InvalidFileError('Solo se descargan URLs http o https');
    }
    assertPublicHost(parsed.hostname);
    return parsed;
};
