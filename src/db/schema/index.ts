import * as users from "./users";
import * as sessions from "./sessions";
import * as tokens from "./tokens";
import * as accounts from "./accounts";
import * as auditLogs from "./audit-logs";
import * as categories from "./categories";
import * as products from "./products";
import * as productVariants from "./variants";
import * as carts from "./carts";
import * as cartItems from "./cart-items";
import * as priceHistory from "./price-history";
import * as addresses from "./addresses";
import * as orders from "./orders";
import * as orderItems from "./order-items";

export {users} from "./users";
export {sessions} from "./sessions";
export {tokens} from "./tokens";
export {accounts} from "./accounts";
export {auditLogs} from "./audit-logs";
export {categories} from "./categories";
export {products} from "./products";
export {productVariants} from "./variants";
export {carts} from "./carts";
export {cartItems} from "./cart-items";
export {priceHistory} from "./price-history";
export {addresses} from "./addresses";
export {orders} from "./orders";
export {orderItems} from "./order-items";

const schema = {
    ...users, 
    ...sessions, 
    ...tokens, 
    ...accounts, 
    ...auditLogs,
    ...categories,
    ...products,
    ...productVariants,
    ...carts,
    ...cartItems,
    ...priceHistory,
    ...addresses,
    ...orders,
    ...orderItems
}

export default schema;