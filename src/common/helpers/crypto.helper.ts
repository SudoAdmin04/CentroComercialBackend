import { createVerify } from 'crypto';
import { hash, compare } from '@node-rs/bcrypt';

/* =========================
   PASSWORDS
========================= */

/* =========================
   BIOMETRIC
========================= */

export const generateSecurePassword = async (
  password: string,
): Promise<string> => {
  return await hash(password, 12);
};

export const comparePassword = async (
  password: string,
  storedHash: string,
): Promise<boolean> => {
  return await compare(password, storedHash);
};

export const publicKeyBase64ToPem = (base64Key: string): string => {
  if (!base64Key) {
    throw new Error('La clave pública no puede estar vacía.');
  }

  const lines = base64Key.match(/.{1,64}/g)?.join('\n');

  return `-----BEGIN PUBLIC KEY-----\n${lines}\n-----END PUBLIC KEY-----`;
};

export const verifyBiometricSignature = (
  challenge: string,
  signature: string,
  publicKey: string,
): boolean => {
  if (!challenge || !signature || !publicKey) {
    throw new Error('Challenge, signature y publicKey son requeridos.');
  }

  const challengeBuffer = Buffer.from(challenge, 'base64');

  const signatureBuffer = Buffer.from(signature, 'base64');

  const verifier = createVerify('RSA-SHA256');

  verifier.update(challengeBuffer);
  verifier.end();

  return verifier.verify(publicKey, signatureBuffer);
};
