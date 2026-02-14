import { RpcInterceptor } from "@protobuf-ts/runtime-rpc";

export const authInterceptor: RpcInterceptor = {
    interceptUnary(next, method, input, options) {
        const accesToken = localStorage.getItem('access_token');
        options.meta = {
            ...options.meta,
            authorization : accesToken ? `Bearer ${accesToken}` : ''
        };

        return next(method, input, options);
    },
}