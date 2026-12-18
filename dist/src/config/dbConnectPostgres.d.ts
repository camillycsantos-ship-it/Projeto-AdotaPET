import "dotenv/config";
import { AsyncLocalStorage } from "node:async_hooks";
export declare const rlsStorage: AsyncLocalStorage<string>;
declare const prisma: import("@prisma/client/runtime/client").DynamicClientExtensionThis<import("../generated/prisma/internal/prismaNamespace.js").TypeMap<import("@prisma/client/runtime/client").InternalArgs & {
    result: {};
    model: {};
    query: {};
    client: {};
}, import("../generated/prisma/internal/prismaNamespace.js").GlobalOmitConfig | undefined>, import("../generated/prisma/internal/prismaNamespace.js").TypeMapCb<import("../generated/prisma/internal/prismaNamespace.js").GlobalOmitConfig | undefined>, {
    result: {};
    model: {};
    query: {};
    client: {};
}>;
export default prisma;
//# sourceMappingURL=dbConnectPostgres.d.ts.map