import { barongJwtMiddleware } from './barongJwt.middleware';
import { fakeBarongJwtMiddleware } from './fakeBarongJwt.middleware';

const isDev = process.env.NODE_ENV === 'production';
const authMiddleware = isDev ? barongJwtMiddleware : fakeBarongJwtMiddleware;

export default authMiddleware;
