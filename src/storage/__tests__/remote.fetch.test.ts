import axios from "axios";
import {fetchRemoteFile, isBlockedAddress} from "../remote.fetch";

describe('remote.fetch', () => {
    describe('isBlockedAddress', () => {
        it.each([
            '127.0.0.1', '10.1.2.3', '172.17.0.1', '172.31.255.255', '192.168.0.10', '169.254.169.254',
            '100.64.0.1', '0.0.0.0', '::1', '::', 'fd00::1', 'fe80::1', '::ffff:127.0.0.1', '::ffff:10.0.0.1',
        ])('bloquea %s', (ip) => expect(isBlockedAddress(ip)).toBe(true));

        it.each(['8.8.8.8', '172.32.0.1', '186.33.12.4', '2800:3f0:4002:80b::200e'])('permite %s', (ip) =>
            expect(isBlockedAddress(ip)).toBe(false));
    });

    describe('redirects', () => {
        afterEach(() => jest.restoreAllMocks());

        const reply = (status: number, location?: string, data = Buffer.from('x')) =>
            ({status, headers: location ? {location} : {}, data} as any);

        it('corta un redirect hacia una IP interna sin hacer el segundo pedido', async () => {
            const get = jest.spyOn(axios, 'get').mockResolvedValueOnce(reply(302, 'http://169.254.169.254/latest/meta-data/'));
            await expect(fetchRemoteFile('https://example.com/imagen')).rejects.toMatchObject({name: 'InvalidFileError'});
            expect(get).toHaveBeenCalledTimes(1);
        });

        it('corta un redirect a otro protocolo', async () => {
            jest.spyOn(axios, 'get').mockResolvedValueOnce(reply(301, 'file:///etc/passwd'));
            await expect(fetchRemoteFile('https://example.com/imagen')).rejects.toMatchObject({name: 'InvalidFileError'});
        });

        it('sigue un redirect relativo a un destino público', async () => {
            const get = jest.spyOn(axios, 'get')
                .mockResolvedValueOnce(reply(302, '/otra/imagen.png'))
                .mockResolvedValueOnce(reply(200, undefined, Buffer.from('png')));
            const buffer = await fetchRemoteFile('https://example.com/imagen');
            expect(buffer.toString()).toBe('png');
            expect(get.mock.calls[1][0]).toBe('https://example.com/otra/imagen.png');
        });

        it('no sigue redirects para siempre', async () => {
            jest.spyOn(axios, 'get').mockResolvedValue(reply(302, 'https://example.com/loop'));
            await expect(fetchRemoteFile('https://example.com/loop')).rejects.toThrow('Demasiados redirects');
        });
    });
});
