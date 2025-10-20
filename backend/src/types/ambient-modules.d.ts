declare module 'bcrypt' {
  export function hash(s: string, saltOrRounds: any): Promise<string>;
  export function compare(s: string, hash: string): Promise<boolean>;
  const bcrypt: any;
  export default bcrypt;
}

declare module 'jsonwebtoken' {
  export function sign(payload: any, secret: string, options?: any): string;
  export function verify(token: string, secret: string): any;
  const jwt: any;
  export default jwt;
}

declare module 'cors';
declare module 'body-parser';
declare module 'nodemailer';
