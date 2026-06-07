export const AllowAnonymous = () => () => undefined;
export const OptionalAuth = () => () => undefined;
export const Session = () => () => undefined;
export const AuthGuard = class {};
export const AuthModule = { forRoot: () => ({ module: class {} }) };
