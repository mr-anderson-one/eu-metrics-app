import crypto from 'crypto';
export function makeEtag(obj: unknown) {
  const json = JSON.stringify(obj);
  return `"W/${crypto.createHash('sha1').update(json).digest('hex')}"`;
}
